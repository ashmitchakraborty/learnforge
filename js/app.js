document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(l => {
    if (l.href === location.href || location.pathname.includes(l.getAttribute('href'))) {
      l.classList.add('active');
    }
  });
});

function showToast(message, icon = '✅') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span>${icon}</span> ${message}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function getEnrolled() {
  try { return JSON.parse(localStorage.getItem('enrolled') || '[]'); } catch { return []; }
}
function enroll(courseId) {
  const list = getEnrolled();
  if (!list.includes(courseId)) {
    list.push(courseId);
    localStorage.setItem('enrolled', JSON.stringify(list));
    return true;
  }
  return false;
}
function isEnrolled(courseId) { return getEnrolled().includes(courseId); }

function getProgress() {
  try { return JSON.parse(localStorage.getItem('progress') || '{}'); } catch { return {}; }
}
function setProgress(courseId, pct) {
  const p = getProgress();
  p[courseId] = pct;
  localStorage.setItem('progress', JSON.stringify(p));
}

function countUp(el, target, suffix = '') {
  let start = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start) + suffix;
  }, 16);
}