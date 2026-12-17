import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import worker, { type Env } from './worker';

type Sent = Parameters<Env['EMAIL']['send']>[0];

const fakeEnv = (fail = false) => {
  const sent: Sent[] = [];
  const env: Env = {
    ASSETS: { fetch: async (request) => new Response('asset ' + new URL(request.url).pathname) },
    EMAIL: {
      send: async (message) => {
        if (fail) throw new Error('boom');
        sent.push(message);
        return { messageId: 'm1' };
      },
    },
  };
  return { env, sent };
};

const valid = { problem: 'Our app is slow', email: 'jan@firma.sk', name: 'Firma', lang: 'sk', website: '' };

type Fields = Record<string, string | undefined>;

const post = (
  fields: Fields,
  origin: string | null = 'https://kurogan.com',
  url = 'https://kurogan.com/api/contact',
) => {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) if (v !== undefined) body.append(k, v);
  const headers = new Headers();
  if (origin) headers.set('Origin', origin);
  return new Request(url, { method: 'POST', body, headers });
};

const submit = async (fields: Fields, origin?: string | null) => {
  const { env, sent } = fakeEnv();
  const res = await worker.fetch(post(fields, origin), env);
  return { res, sent };
};

describe('contact form', () => {
  it('emails a valid submission to info@kurogan.com', async () => {
    const { res, sent } = await submit(valid);
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(1);
    const [m] = sent;
    expect(m.from).toEqual({ email: 'form@kurogan.com', name: 'Kurogan web' });
    expect(m.to).toBe('info@kurogan.com');
    expect(m.replyTo).toBe('jan@firma.sk');
    expect(m.subject).toBe('Kurogan form: Our app is slow');
    expect(m.text).toMatch(
      /^Our app is slow\n\nEmail: jan@firma\.sk\nName \/ company: Firma\nLang: sk\nTime: \d{4}-\d\d-\d\dT[\d:.]+Z$/,
    );
  });

  it('writes - for an empty name and cuts a long subject to 60 chars', async () => {
    const { sent } = await submit({ ...valid, name: '', problem: 'x'.repeat(100) });
    expect(sent[0].text).toContain('Name / company: -\n');
    expect(sent[0].subject).toBe('Kurogan form: ' + 'x'.repeat(60) + '…');
  });

  it('rejects other methods with 405', async () => {
    const { env, sent } = fakeEnv();
    const res = await worker.fetch(new Request('https://kurogan.com/api/contact'), env);
    expect(res.status).toBe(405);
    expect(res.headers.get('Allow')).toBe('POST');
    expect(sent).toHaveLength(0);
  });

  it('rejects a foreign or missing Origin with 403', async () => {
    for (const origin of ['https://evil.example', 'https://www.kurogan.com', null]) {
      const { res, sent } = await submit(valid, origin);
      expect(res.status).toBe(403);
      expect(sent).toHaveLength(0);
    }
  });

  it('accepts a same-origin post on the preview host', async () => {
    const preview = 'https://preview-kurogan-web.example.workers.dev';
    const { env, sent } = fakeEnv();
    const res = await worker.fetch(post(valid, preview, preview + '/api/contact'), env);
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(1);
  });

  it('pretends success for a filled honeypot without sending', async () => {
    const { res, sent } = await submit({ ...valid, website: 'spam.com' });
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(0);
  });

  it.each([
    ['email a@b', { email: 'a@b' }],
    ['email with a space', { email: 'x y@z.com' }],
    ['missing problem', { problem: undefined }],
    ['blank problem', { problem: ' \r\n ' }],
    ['2001-char problem', { problem: 'x'.repeat(2001) }],
    ['201-char name', { name: 'x'.repeat(201) }],
    ['lang de', { lang: 'de' }],
  ])('rejects %s with 400 without sending', async (_, patch) => {
    const { res, sent } = await submit({ ...valid, ...patch });
    expect(res.status).toBe(400);
    expect(sent).toHaveLength(0);
  });

  it('counts CRLF textarea newlines as one char, so a 2000-char problem passes', async () => {
    const { res, sent } = await submit({ ...valid, problem: ('x'.repeat(99) + '\r\n').repeat(19) + 'x'.repeat(100) });
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(1);
  });

  it('keeps CR and LF out of the subject', async () => {
    const { sent } = await submit({ ...valid, problem: 'line one\r\nline two\rthree\nfour' });
    expect(sent[0].subject).toBe('Kurogan form: line one line two three four');
  });

  it('rejects a body over 16 KiB with 413 without sending', async () => {
    const req = post(valid);
    const big = new Request(req, { headers: { Origin: 'https://kurogan.com', 'Content-Length': '16385' } });
    const { env, sent } = fakeEnv();
    const res = await worker.fetch(big, env);
    expect(res.status).toBe(413);
    expect(sent).toHaveLength(0);
  });

  it('answers 502 when the email service rejects', async () => {
    const { env } = fakeEnv(true);
    const res = await worker.fetch(post(valid), env);
    expect(res.status).toBe(502);
  });
});

describe('hosts', () => {
  const go = (url: string) => worker.fetch(new Request(url), fakeEnv().env);

  it('sends kurogan.sk to the Slovak site, keeping path and query', async () => {
    const res = await go('http://kurogan.sk/blog/x/?a=1');
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe('https://kurogan.com/sk/blog/x/?a=1');
  });

  it('sends www.kurogan.sk root to /sk/', async () => {
    const res = await go('https://www.kurogan.sk/');
    expect(res.headers.get('Location')).toBe('https://kurogan.com/sk/');
  });

  it('sends www.kurogan.com to the apex without a language prefix, even for the API path', async () => {
    for (const path of ['/case-studies/?a=1', '/api/contact']) {
      const res = await go('https://www.kurogan.com' + path);
      expect(res.status).toBe(301);
      expect(res.headers.get('Location')).toBe('https://kurogan.com' + path);
    }
  });

  it('upgrades plain http on kurogan.com to https', async () => {
    const res = await go('http://kurogan.com/sk/?a=1');
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe('https://kurogan.com/sk/?a=1');
  });

  it('serves static assets on kurogan.com', async () => {
    const res = await go('https://kurogan.com/sk/');
    expect(await res.text()).toBe('asset /sk/');
  });

  it('makes the trailing-slash redirect from the assets permanent, keeping its headers', async () => {
    const { env } = fakeEnv();
    env.ASSETS.fetch = async () =>
      new Response(null, { status: 307, headers: { Location: '/sk/blog/', 'X-Content-Type-Options': 'nosniff' } });
    const res = await worker.fetch(new Request('https://kurogan.com/sk/blog'), env);
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe('/sk/blog/');
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
  });
});

describe('markdown for AI agents', () => {
  const edge = (reply: () => Response | Promise<Response>) => {
    const calls: Request[] = [];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push(new Request(input, init));
      return reply();
    });
    return calls;
  };
  const markdown = () => new Response('# Kurogan', { headers: { 'Content-Type': 'text/markdown' } });
  const go = (url: string, headers: Record<string, string> = {}, method = 'GET') =>
    worker.fetch(new Request(url, { method, headers }), fakeEnv().env);

  afterEach(() => vi.unstubAllGlobals());

  it('serves .md mirrors, llms.txt and the markdown sitemap from the crawlprint edge', async () => {
    const calls = edge(markdown);
    for (const path of ['/sk/blog/x.md?a=1', '/llms.txt', '/sitemap-md.xml']) {
      const res = await go('https://kurogan.com' + path);
      expect(await res.text()).toBe('# Kurogan');
    }
    expect(calls.map((c) => c.url)).toEqual([
      'https://crawlprint.opulon.org/sk/blog/x.md?a=1',
      'https://crawlprint.opulon.org/llms.txt',
      'https://crawlprint.opulon.org/sitemap-md.xml',
    ]);
  });

  it('names kurogan.com as the site and drops host headers the client sent', async () => {
    const calls = edge(markdown);
    await go('https://kurogan.com/llms.txt', { 'X-Crawlprint-Host': 'opulon.org', 'X-Forwarded-Host': 'opulon.org' });
    expect(calls[0].headers.get('X-Crawlprint-Host')).toBe('kurogan.com');
    expect(calls[0].headers.get('X-Forwarded-Host')).toBeNull();
  });

  it('serves a page as markdown to an AI assistant or a client that asks for markdown', async () => {
    const calls = edge(markdown);
    const asking: Record<string, string>[] = [
      { 'User-Agent': 'Mozilla/5.0 (compatible; ChatGPT-User/1.0)' },
      { Accept: 'text/markdown' },
    ];
    for (const headers of asking) {
      const res = await go('https://kurogan.com/sk/', headers);
      expect(await res.text()).toBe('# Kurogan');
    }
    expect(calls).toHaveLength(2);
    expect(calls[0].headers.get('User-Agent')).toContain('ChatGPT-User');
  });

  it('serves browsers, classic crawlers and non-page files from the assets without calling the edge', async () => {
    const calls = edge(markdown);
    const cases: [string, Record<string, string>, string?][] = [
      ['/sk/', { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/140.0' }],
      ['/sk/', { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' }],
      ['/og/sk.jpg', { 'User-Agent': 'ChatGPT-User/1.0' }],
      ['/sk/', { Accept: 'text/markdown' }, 'POST'],
    ];
    for (const [path, headers, method] of cases) {
      const res = await go('https://kurogan.com' + path, headers, method);
      expect(await res.text()).toBe('asset ' + path);
    }
    expect(calls).toHaveLength(0);
  });

  it('answers the edge fetching the page for conversion with HTML instead of looping back', async () => {
    const calls = edge(markdown);
    const res = await go('https://kurogan.com/sk/', { 'User-Agent': 'ChatGPT-User/1.0', 'CF-Worker': 'opulon.org' });
    expect(await res.text()).toBe('asset /sk/');
    expect(calls).toHaveLength(0);
  });

  it('falls back to the assets when the edge fails or does not know the site', async () => {
    const replies = [
      () => new Response('crawlprint: hostname not configured', { status: 404 }),
      () => new Response(null, { status: 502 }),
      () => Promise.reject(new Error('down')),
    ];
    for (const reply of replies) {
      edge(reply);
      const res = await go('https://kurogan.com/sk/', { 'User-Agent': 'ChatGPT-User/1.0' });
      expect(await res.text()).toBe('asset /sk/');
    }
  });
});
