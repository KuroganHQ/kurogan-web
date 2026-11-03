import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';
import { boot } from './boot';

const rules = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8');
const site = Object.fromEntries(
  rules
    .split(/^\/\*$/m)[1]
    .split('\n')
    .map((line) => line.trim().match(/^([\w-]+):\s*(.+)$/))
    .filter((m) => m !== null)
    .map((m) => [m[1].toLowerCase(), m[2]]),
);
const csp = Object.fromEntries(
  site['content-security-policy'].split(';').map((d: string) => {
    const [name, ...values] = d.trim().split(/\s+/);
    return [name, values];
  }),
);

describe('public/_headers for every page', () => {
  it('forces HTTPS and forbids framing', () => {
    expect(site['strict-transport-security']).toMatch(/^max-age=31536000/);
    expect(site['x-frame-options']).toBe('DENY');
    expect(csp['frame-ancestors']).toEqual(["'none'"]);
  });

  it('allows the inline boot script by hash and nothing inline else', () => {
    const hash = `'sha256-${createHash('sha256').update(boot).digest('base64')}'`;
    expect(csp['script-src']).toContain(hash);
    expect(csp['script-src']).not.toContain("'unsafe-inline'");
  });

  it('lets the Cal.com popup, the contact form and Cloudflare Web Analytics through', () => {
    expect(csp['script-src']).toEqual(expect.arrayContaining(['https://app.cal.com', 'https://static.cloudflareinsights.com']));
    expect(csp['frame-src']).toContain('https://app.cal.com');
    expect(csp['font-src']).toContain('https://cal.com');
    expect(csp['connect-src']).toEqual(expect.arrayContaining(["'self'", 'https://cloudflareinsights.com']));
    expect(csp['form-action']).toEqual(["'self'"]);
  });
});
