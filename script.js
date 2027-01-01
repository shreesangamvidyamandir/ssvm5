const intro = document.getElementById('intro');
document.getElementById('enterBtn').addEventListener('click', () => {
  const enterButton = document.getElementById('enterBtn');
  if (enterButton.dataset.opened === 'true') return;
  enterButton.dataset.opened = 'true';
  enterButton.innerHTML = 'Welcome <span>✦</span>';
  intro.classList.add('closed');
  document.body.classList.add('invitation-open', 'opening-sequence');
  window.setTimeout(() => {
    document.body.classList.remove('opening-sequence');
  }, 2000);
  document.getElementById('home').setAttribute('tabindex', '-1');
  window.setTimeout(() => {
    document.getElementById('home').focus({ preventScroll: true });
  }, 2000);
});

// Annual Day starts at 11:00 AM India Standard Time on 13 January 2027.
const eventDate = new Date('2027-01-13T17:00:00+05:30');
function updateCountdown() {
  const diff = eventDate.getTime() - Date.now();
  if (diff <= 0) {
    document.querySelector('.countdown').innerHTML = '<p class="countdown-finished">The celebration is here!</p>';
    return;
  }
  const units = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
  Object.entries(units).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, '0');
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
