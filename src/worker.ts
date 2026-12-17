export type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: {
    send(message: {
      from: string | { email: string; name?: string };
      to: string;
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
};

type Submission = { problem: string; email: string; name: string; lang: 'sk' | 'en' };

const REDIRECTS: Record<string, string> = {
  'kurogan.sk': 'https://kurogan.com/sk',
  'www.kurogan.sk': 'https://kurogan.com/sk',
  'www.kurogan.com': 'https://kurogan.com',
};
const EDGE = 'https://crawlprint.opulon.org';
const EDGE_PATHS = new Set(['/llms.txt', '/sitemap-md.xml']);
const EDGE_HEADERS = ['user-agent', 'accept', 'accept-language', 'x-crawlprint-probe'];
const AI_AGENT_RE =
  /oai-searchbot|chatgpt-user|claude-searchbot|claude-user|perplexity-user|perplexitybot|meta-externalfetcher|duckassistbot/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Browsers submit textarea newlines as CRLF while maxlength counts them as one char.
const field = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim() : '';
};

const parse = (form: FormData): Submission | null => {
  const [problem, email, name, lang] = ['problem', 'email', 'name', 'lang'].map((k) => field(form, k));
  if (problem.length < 1 || problem.length > 2000) return null;
  if (email.length > 200 || !EMAIL_RE.test(email)) return null;
  if (name.length > 200) return null;
  if (lang !== 'sk' && lang !== 'en') return null;
  return { problem, email, name, lang };
};

const subject = (problem: string) => {
  const line = problem.replace(/\s+/g, ' ');
  return 'Kurogan form: ' + (line.length > 60 ? line.slice(0, 60) + '…' : line);
};

const text = (s: Submission) =>
  `${s.problem}\n\nEmail: ${s.email}\nName / company: ${s.name || '-'}\nLang: ${s.lang}\nTime: ${new Date().toISOString()}`;

const reply = (status: number, headers?: HeadersInit) => new Response(null, { status, headers });

const contact = async (request: Request, env: Env, origin: string): Promise<Response> => {
  if (request.method !== 'POST') return reply(405, { Allow: 'POST' });
  if (request.headers.get('Origin') !== origin) return reply(403);
  if (Number(request.headers.get('Content-Length')) > 16384) return reply(413);
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400);
  }
  if (field(form, 'website')) return reply(200);
  const submission = parse(form);
  if (!submission) return reply(400);

  try {
    const { messageId } = await env.EMAIL.send({
      from: { email: 'form@kurogan.com', name: 'Kurogan web' },
      to: 'info@kurogan.com',
      replyTo: submission.email,
      subject: subject(submission.problem),
      text: text(submission),
    });
    console.log('sent', messageId);
    return reply(200);
  } catch (err) {
    console.error('send failed', err instanceof Error && 'code' in err ? err.code : String(err));
    return reply(502);
  }
};

const wantsMarkdown = (request: Request, pathname: string) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  // Cloudflare sets CF-Worker on Worker subrequests: this is the edge fetching our HTML to convert.
  if (request.headers.has('CF-Worker')) return false;
  if (pathname.endsWith('.md') || EDGE_PATHS.has(pathname)) return true;
  if (pathname.slice(pathname.lastIndexOf('/')).includes('.')) return false;
  return (
    /text\/markdown/i.test(request.headers.get('Accept') ?? '') ||
    AI_AGENT_RE.test(request.headers.get('User-Agent') ?? '')
  );
};

const markdown = async (request: Request, url: URL): Promise<Response | null> => {
  const headers = new Headers({ 'X-Crawlprint-Host': url.hostname });
  for (const name of EDGE_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    const res = await fetch(EDGE + url.pathname + url.search, {
      method: request.method,
      headers,
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? res : null;
  } catch (err) {
    console.error('crawlprint edge failed', String(err));
    return null;
  }
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const target = url.origin === 'http://kurogan.com' ? 'https://kurogan.com' : REDIRECTS[url.hostname];
    if (target) return Response.redirect(target + url.pathname + url.search, 301);
    if (url.pathname === '/api/contact') return contact(request, env, url.origin);
    if (wantsMarkdown(request, url.pathname)) {
      const md = await markdown(request, url);
      if (md) return md;
    }
    const res = await env.ASSETS.fetch(request);
    // Workers assets answer trailing-slash redirects with 307 and offer no setting for 301.
    return res.status === 307 ? new Response(null, { status: 301, headers: res.headers }) : res;
  },
};
