(async () => {
  const blocks = document.querySelectorAll('pre[data-language="mermaid"], pre.language-mermaid');
  if (!blocks.length) return;
  const { default: mermaid } = await import('mermaid');
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' });
  const nodes = [];
  blocks.forEach((pre) => {
    const div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = pre.textContent;
    pre.replaceWith(div);
    nodes.push(div);
  });
  await mermaid.run({ nodes });
})();
