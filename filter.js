// Project filter tabs: show only items whose data-c matches the chosen tab.
document.querySelectorAll('.tabs').forEach(tabs => {
  const section = tabs.closest('section');
  tabs.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    tabs.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === tab));
    const f = tab.dataset.f;
    section.querySelectorAll('[data-c]').forEach(item =>
      item.classList.toggle('hide', f !== 'all' && item.dataset.c !== f));
  }));
});
