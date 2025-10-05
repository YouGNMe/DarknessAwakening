// Плавное появление блоков при скролле
document.addEventListener("DOMContentLoaded", () => {
  const blocks = document.querySelectorAll(".block");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  blocks.forEach(block => observer.observe(block));
});

const buttons = document.querySelectorAll('.playlist button');
const nameEl = document.getElementById('track-name');
const vizEl = document.querySelector('.visualizer p');
const audio = document.getElementById('audio-player');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.src;
    const title = btn.dataset.title || btn.textContent.trim();
    if (!src) return;

    audio.pause();
    audio.src = src;
    audio.load();
    audio.play().catch(()=>{});

    if (nameEl) nameEl.textContent = title;
    if (vizEl) vizEl.textContent = `🎵 ${title} is playing`;

    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

function playSrc(src, title){
  audio.pause();
audio.src = src;
audio.load();
audio.play();

  audio.addEventListener('loadedmetadata', function onMeta(){
    audio.removeEventListener('loadedmetadata', onMeta);
    // теперь длительность известна, UI обновится
    audio.play().catch(()=>{});
  });

  if (nameEl) nameEl.textContent = title;
  if (vizEl) vizEl.textContent = `🎵 ${title} is playing`;
}




/*gallery script*/

const dlg = document.getElementById('lightbox');
document.querySelectorAll('.gallery a').forEach(a=>{
  a.onclick = e => { e.preventDefault(); dlg.querySelector('img').src = a.href;
                     dlg.querySelector('.cap').textContent = a.parentElement.querySelector('figcaption')?.textContent||''; 
                     dlg.showModal(); };
});
dlg.onclick = e => (e.target===dlg) && dlg.close();
