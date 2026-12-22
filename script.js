// Two cases where the download button alone would leave someone stuck.
const agent = navigator.userAgent;
const notice = document.querySelector('[data-notice]');
const iOS = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);

if (iOS) {
  notice.textContent = 'This is an iPhone or iPad. Direct only runs on Android.';
  notice.hidden = false;
} else if (/Instagram|FBAN|FBAV/.test(agent)) {
  notice.textContent = 'Nothing downloading? Open this page in your browser, from the menu at the top right.';
  notice.hidden = false;
}

// The opening plays once, when the phone comes into view.
const phone = document.querySelector('[data-play]');
new IntersectionObserver((entries, observer) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  phone.classList.add('play');
  observer.disconnect();
}, { threshold: 0.35 }).observe(phone);

// The phone people can try: the list beside it and the bar inside it show the same five screens.
const switches = document.querySelectorAll('[data-show]');
for (const button of switches) {
  button.addEventListener('click', () => {
    const name = button.dataset.show;
    for (const panel of document.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== name;
    for (const other of switches) {
      const on = other.dataset.show === name;
      other.setAttribute('aria-pressed', on);
      other.closest('li')?.classList.toggle('on', on);
    }
  });
}

// A download button stays within reach whenever none of the page's own is on screen.
const dock = document.querySelector('[data-dock]');
const inView = new Set();
const watcher = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) inView[isIntersecting ? 'add' : 'delete'](target);
  dock.inert = inView.size > 0;
});
for (const button of document.querySelectorAll('.button')) if (!dock.contains(button)) watcher.observe(button);
