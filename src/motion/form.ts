import { onPage } from '../engine';

export const startForm = () =>
  onPage(() => {
    const form = document.querySelector<HTMLFormElement>('[data-contact]');
    if (!form) return;
    const status = form.querySelector<HTMLElement>('[data-status]');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const say = (key: string) => {
      if (status) status.textContent = form.dataset[key] ?? '';
    };
    const submit = async (e: SubmitEvent) => {
      e.preventDefault();
      if (!form.action || form.dataset.connected !== 'true') return say('msgNotConnected');
      button?.setAttribute('disabled', '');
      say('msgSending');
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('msgSent');
      } catch {
        say('msgFailed');
      } finally {
        button?.removeAttribute('disabled');
      }
    };
    form.addEventListener('submit', submit);
    return () => form.removeEventListener('submit', submit);
  });
