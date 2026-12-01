// Toggle 3D / Sound Effect
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.getElementById('tab-3d').hidden = tab !== '3d';
    document.getElementById('tab-sound').hidden = tab !== 'sound';
  });
});

// Filter
const q = document.getElementById('q');
q.addEventListener('input', () => {
  const v = q.value.toLowerCase().trim();
  document.querySelectorAll('#tab-3d .item').forEach(c => {
    const show = !v || (c.dataset.name + ' ' + c.textContent.toLowerCase()).includes(v);
    c.style.display = show ? '' : 'none';
  });
});

// Boing sintetis via WebAudio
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
