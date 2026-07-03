// ---------------------------------------------
// Footer year
// ---------------------------------------------
document.querySelectorAll('.js-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ---------------------------------------------
// Live local time — change 'Africa/Tunis' to your
// own time zone if you're not in Tunis.
// ---------------------------------------------
function updateClock() {
  const el = document.querySelector('.js-time');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Tunis'
  });
}
updateClock();
setInterval(updateClock, 30000);

// ---------------------------------------------
// Cursor glow — follows the mouse across the page.
// Skips itself on touch devices since there's no cursor.
// ---------------------------------------------
const glow = document.querySelector('.glow');
const isTouchDevice = window.matchMedia('(hover: none)').matches;

if (glow && !isTouchDevice) {
  document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}
// ---------------------------------------------
// Marquee — clones the group until it overflows
// the screen, then scrolls it seamlessly forever
// ---------------------------------------------
const track = document.querySelector('.marquee__track');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (track && !prefersReducedMotion) {
  const originalGroup = track.querySelector('.marquee__group').cloneNode(true);
  let groupWidth = 0;

  function fillTrack() {
    track.innerHTML = '';
    track.appendChild(originalGroup.cloneNode(true));
    let totalWidth = track.getBoundingClientRect().width;
    while (totalWidth < window.innerWidth * 2.5) {
      track.appendChild(originalGroup.cloneNode(true));
      totalWidth = track.getBoundingClientRect().width;
    }
    // Measure width from a group that's actually in the page now
    groupWidth = track.querySelector('.marquee__group').getBoundingClientRect().width;
  }

  fillTrack();
  document.fonts.ready.then(fillTrack);
  window.addEventListener('resize', fillTrack);

  let pos = 0;
  const speed = 40;
  let lastTime = null;

  function stepMarquee(timestamp) {
    if (lastTime !== null && groupWidth > 0) {
      const delta = (timestamp - lastTime) / 1000;
      pos -= speed * delta;
      if (Math.abs(pos) >= groupWidth) pos += groupWidth;
      track.style.transform = `translateX(${pos}px)`;
    }
    lastTime = timestamp;
    requestAnimationFrame(stepMarquee);
  }
  requestAnimationFrame(stepMarquee);
}