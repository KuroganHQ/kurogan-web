import { describe, expect, it } from 'vite-plus/test';
import worker from './index';

const go = (url: string) => worker.fetch(new Request(url));

describe('redirect', () => {
  it('sends kurogan.sk to the Slovak site, keeping path and query', async () => {
    const res = await go('https://kurogan.sk/blog/x/?a=1');
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe('https://kurogan.com/sk/blog/x/?a=1');
  });

  it('sends www.kurogan.sk root to /sk/', async () => {
    const res = await go('https://www.kurogan.sk/');
    expect(res.headers.get('Location')).toBe('https://kurogan.com/sk/');
  });

  it('sends www.kurogan.com to the apex without a language prefix', async () => {
    const res = await go('https://www.kurogan.com/case-studies/?a=1');
    expect(res.status).toBe(301);
    expect(res.headers.get('Location')).toBe('https://kurogan.com/case-studies/?a=1');
  });
});
