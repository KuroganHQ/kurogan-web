import { describe, expect, it } from 'vite-plus/test';
import worker, { type Env } from './index';

type Sent = Parameters<Env['EMAIL']['send']>[0];

const fakeEnv = (fail = false) => {
  const sent: Sent[] = [];
  const env: Env = {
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

const post = (fields: Fields, origin: string | null = 'https://kurogan.com') => {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) if (v !== undefined) body.append(k, v);
  const headers = new Headers();
  if (origin) headers.set('Origin', origin);
  return new Request('https://kurogan-contact.workers.dev/', { method: 'POST', body, headers });
};

const submit = async (fields: Fields, origin?: string | null) => {
  const { env, sent } = fakeEnv();
  const res = await worker.fetch(post(fields, origin), env);
  return { res, sent };
};

describe('contact worker', () => {
  it('emails a valid submission to info@kurogan.com', async () => {
    const { res, sent } = await submit(valid);
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://kurogan.com');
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
    const res = await worker.fetch(new Request('https://kurogan-contact.workers.dev/'), env);
    expect(res.status).toBe(405);
    expect(res.headers.get('Allow')).toBe('POST');
    expect(sent).toHaveLength(0);
  });

  it('rejects a foreign or missing Origin with 403', async () => {
    for (const origin of ['https://evil.example', null]) {
      const { res, sent } = await submit(valid, origin);
      expect(res.status).toBe(403);
      expect(sent).toHaveLength(0);
    }
  });

  it('accepts the preview origin', async () => {
    const { res } = await submit(valid, 'https://preview.kurogan-web.pages.dev');
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://preview.kurogan-web.pages.dev');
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
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://kurogan.com');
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
