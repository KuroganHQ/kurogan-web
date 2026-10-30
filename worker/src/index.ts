export type Env = {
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

const ORIGINS = ['https://kurogan.com', 'https://preview.kurogan-web.pages.dev'];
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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    const origin = request.headers.get('Origin') ?? '';
    if (!ORIGINS.includes(origin)) return new Response(null, { status: 403 });
    const reply = (status: number) =>
      new Response(null, { status, headers: { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } });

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
  },
};
