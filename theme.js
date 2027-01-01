// Day and night switch. The choice is shared with the main Clarisage site.
{
const root = document.documentElement;
const btn = document.createElement('button');
btn.id = 'theme'; btn.type = 'button'; btn.setAttribute('role', 'switch'); btn.setAttribute('aria-label', 'Night theme');
btn.innerHTML = '<span aria-hidden="true"></span><i aria-hidden="true"></i>';
const show = t => {
  root.dataset.theme = t;
  btn.setAttribute('aria-checked', t === 'night');
  btn.firstChild.textContent = t === 'night' ? 'Night' : 'Day';
  document.querySelector('meta[name=theme-color]').content = t === 'night' ? '#181A1D' : '#FFFFFF';
};
const follow = () => { const { t } = themeNow(); if (t !== root.dataset.theme || !btn.hasAttribute('aria-checked')) show(t); };
follow();
// Keep an open page in step with the clock, including after a phone or laptop wakes up.
setInterval(follow, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) follow(); });
addEventListener('pageshow', follow);
btn.addEventListener('click', () => {
  const t = root.dataset.theme === 'night' ? 'day' : 'night';
  show(t);
  try { localStorage.setItem('clarisage-pick', t + '|' + themeNow().next); } catch {}
  dispatchEvent(new Event('themechange')); // charts redraw in the new colours
});
const bar = document.querySelector('header.site .nav-wrap') || document.querySelector('body > nav');
const menu = bar.querySelector('.hamburger, .nav-toggle');
menu ? menu.before(btn) : bar.append(btn);
}
