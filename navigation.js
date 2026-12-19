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

// Minimalist flippable scrap notes on the homepage.
const scrapNote = document.getElementById('scrap-note');
const noteText = document.getElementById('note-text');
const noteIndex = document.getElementById('note-index');

if (scrapNote && noteText && noteIndex) {
  const fragments = [
    '窗外有光，桌上有猫，慢慢逛。',
    '今天也在收集一些发光的小碎片。',
    '点点屋顶的猫，或者摸摸桌上的东西试试。',
    '有些想法还没想好怎么命名，先养在这里。',
    '咖啡还是温的，不急。',
    '每一只猫后面，都藏着一扇门（或者一场午睡）。',
  ];
  let current = 0;
  let flipTimer = 0;

  scrapNote.addEventListener('click', () => {
    current = (current + 1) % fragments.length;
    scrapNote.classList.add('is-flipping');
    clearTimeout(flipTimer);
    flipTimer = window.setTimeout(() => {
      noteText.textContent = fragments[current];
      noteIndex.textContent = `${String(current + 1).padStart(2, '0')} / ${String(fragments.length).padStart(2, '0')}`;
      scrapNote.classList.remove('is-flipping');
    }, 130);
  });
}

// Interactive cat desk easter eggs.
const whisperEl = document.getElementById('desk-whisper');
if (whisperEl) {
  let whisperTimer = 0;
  const counters = { cat: 0, paw: 0, coffee: 0, stars: 0, tail: 0 };

  const messages = {
    cat: ['呼噜呼噜 ~', '很受用，再摸一下', '喵呜 ♡', '今天毛也很顺'],
    paw: ['击掌！', '你好呀 🐾', '啪！合作愉快'],
    coffee: ['温热的拿铁 ☕', '续半杯灵感', '猫不喝咖啡，但喜欢闻', '慢慢来，不赶时间'],
    stars: ['✨ 抓到一颗星星', '✨ 许个愿吧', '✨ 收集到一点星屑'],
    tail: ['尾巴晃了一下 ~', '别乱抓尾巴呀', '轻轻甩尾巴表示开心'],
  };

  function showWhisper(text, duration = 1700) {
    whisperEl.textContent = text;
    whisperEl.classList.add('is-visible');
    clearTimeout(whisperTimer);
    whisperTimer = window.setTimeout(() => {
      whisperEl.classList.remove('is-visible');
    }, duration);
  }

  function triggerClass(el, className, ms) {
    el.classList.remove(className);
    void el.getBoundingClientRect();
    el.classList.add(className);
    window.setTimeout(() => el.classList.remove(className), ms);
  }

  function handleDeskAction(el) {
    const action = el.dataset.action;
    if (!action || !messages[action]) return;

    const pool = messages[action];
    const text = pool[counters[action] % pool.length];
    counters[action] += 1;
    showWhisper(text);

    if (action === 'cat') triggerClass(el, 'is-petted', 1000);
    if (action === 'paw') triggerClass(el, 'is-waving', 1200);
    if (action === 'coffee') triggerClass(el, 'is-sipping', 650);
    if (action === 'tail') triggerClass(el, 'is-swishing', 960);
    if (action === 'stars') triggerClass(el, 'is-twinkling', 750);
  }

  for (const item of document.querySelectorAll('.desk-item[data-action]')) {
    item.addEventListener('click', () => handleDeskAction(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleDeskAction(item);
      }
    });
  }

  const laptop = document.querySelector('.desk-laptop');
  if (laptop && laptop.dataset.hint) {
    laptop.addEventListener('mouseenter', () => showWhisper(laptop.dataset.hint, 1400));
    laptop.addEventListener('focus', () => showWhisper(laptop.dataset.hint, 1800));
  }
}
