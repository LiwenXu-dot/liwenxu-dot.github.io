// Keep explicit filenames on disk. Web servers serve index.html at the directory URL.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  for (const link of document.querySelectorAll('a[href$="/index.html"]')) {
    link.href = new URL('.', link.href).href;
  }
}

// Playful click feedback for placeholder cat buttons that do not navigate yet.
for (const btn of document.querySelectorAll('.cat-soon')) {
  let timer = 0;
  btn.addEventListener('click', () => {
    btn.classList.remove('is-booped');
    void btn.offsetWidth;
    btn.classList.add('is-booped');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.classList.remove('is-booped');
    }, 1400);
  });
}
