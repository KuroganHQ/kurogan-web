export const boot = [
  "document.documentElement.classList.add('js');",
  "document.documentElement.dataset.theme = localStorage.getItem('theme') ?? 'light';",
  "if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');",
].join('\n');
