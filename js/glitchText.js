// glitchText.js — a small util to scramble text on click (matrix-style)
function bindGlitch(targetSelector, originalText, opts={}){
  const el = document.querySelector(targetSelector);
  if(!el) return;
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';
  let running = false;

  el.addEventListener('click', ()=>{
    if(running) return;
    running = true;
    const chars = el.querySelectorAll('.char');
    const total = chars.length;
    let iterations = 0;
    const maxIter = 16;
    const interval = setInterval(()=>{
      iterations++;
      chars.forEach((c,i)=>{
        if(Math.random() < (iterations/maxIter)){
          c.textContent = originalText[i] === ' ' ? '\u00A0' : originalText[i];
        } else {
          c.textContent = letters[Math.floor(Math.random()*letters.length)];
        }
      });
      if(iterations >= maxIter){ clearInterval(interval); running = false; }
    }, 40);
  });
}