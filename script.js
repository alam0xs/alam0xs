// Filter karakter
const q = document.getElementById('q');
const cards = Array.from(document.querySelectorAll('#grid .card'));
const count = document.getElementById('count');
function update() {
  const v = (q.value || '').toLowerCase().trim();
  let n = 0;
  cards.forEach(c => {
    const show = !v || (c.dataset.name + ' ' + c.textContent.toLowerCase()).includes(v);
    c.style.display = show ? '' : 'none';
    if (show) n++;
  });
  count.textContent = n + ' karakter';
}
q.addEventListener('input', update);
update();

// Boing sintetis via WebAudio — tanpa file MP3, supaya bisa diputar langsung di situs
document.getElementById('playBoing').addEventListener('click', () => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(180, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.12);
  o.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.35);
  g.gain.setValueAtTime(0.25, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.4);
});
