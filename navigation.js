// Keep explicit filenames on disk. Web servers serve index.html at the directory URL.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  for (const link of document.querySelectorAll('a[href$="/index.html"]')) {
    link.href = new URL('.', link.href).href;
  }
}
