// main.js — orchestrates title, audio, UI interactions and modal behavior
document.addEventListener('DOMContentLoaded', ()=>{
  // inject title letters
  const titleText = 'N O U S E Y';
  const titleEl = document.getElementById('title');
  titleText.split('').forEach(ch=>{
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    titleEl.appendChild(span);
  });

  // GSAP intro for chars
  function playTitleIntro(){
    const chars = gsap.utils.toArray('.char');
    gsap.set(chars, {y:30, opacity:0, filter:'blur(6px)'});
    gsap.to(chars, {y:0, opacity:1, filter:'blur(0px)', stagger:0.06, duration:0.9, ease:'power3.out'});
    chars.forEach(c=>{ c.addEventListener('mouseenter', ()=>{ gsap.to(c, {scale:1.08, duration:0.25, ease:'power2.out'}); }); c.addEventListener('mouseleave', ()=>{ gsap.to(c, {scale:1, duration:0.25}); }); });
  }

  playTitleIntro();

  // init three scene
  if(typeof threeScene !== 'undefined') threeScene.init();

  
// audio replaced with MP3 file
let audio = new Audio('assets/audio/ambient-loop.mp3');
audio.loop = true;
audio.volume = 0.06;
audio.play().catch(()=>{});

document.getElementById('soundToggle').addEventListener('click', ()=>{
    if(audio.paused){ audio.play(); document.getElementById('soundToggle').textContent='Sound: On'; }
    else { audio.pause(); document.getElementById('soundToggle').textContent='Sound: Off'; }
});


  // bind glitch (from glitchText.js)
  if(typeof bindGlitch !== 'undefined') bindGlitch('#title', titleText);

  // Enter button behavior
  document.getElementById('enterBtn').addEventListener('click', ()=>{
    if(audioCtx && audioCtx.state !== 'running') audioCtx.resume();
    gsap.to(document.getElementById('three-canvas'), {scale:1.02, duration:1.2, ease:'power2.out'});
    document.getElementById('enterBtn').style.display = 'none';
  });

  // sound toggle
  document.getElementById('soundToggle').addEventListener('click', ()=>{
    if(!masterGain) return;
    if(masterGain.gain.value > 0.02){ gsap.to(masterGain.gain, {value:0, duration:1.2}); document.getElementById('soundToggle').textContent='Sound: Off'; }
    else { if(audioCtx.state !== 'running') audioCtx.resume(); gsap.to(masterGain.gain, {value:0.06, duration:1.6}); document.getElementById('soundToggle').textContent='Sound: On'; }
  });

  // cards open modal
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('click', ()=>{ openCase(card.dataset.title, card.dataset.video, card.querySelector('img').src); });
    card.setAttribute('tabindex','0');
    card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') card.click(); });
  });

  document.getElementById('playReel').addEventListener('click', ()=>{ openCase('Showreel','assets/showreel/showreel.mp4','assets/showreel/showreel-poster.jpg'); });
  document.getElementById('closeCase').addEventListener('click', closeCase);

  function openCase(title, videoUrl, thumb){
    const modal = document.getElementById('caseModal');
    const media = document.getElementById('caseMedia');
    const tEl = document.getElementById('caseTitle');
    const dEl = document.getElementById('caseDesc');
    tEl.textContent = title; dEl.textContent = 'Cinematic edit — click play to view.';
    media.innerHTML = `<video controls style="width:100%;height:100%;object-fit:cover;background:#000" src="${videoUrl}" poster="${thumb}"></video>`;
    gsap.to('.grid', {opacity:0, scale:0.98, duration:0.6, ease:'power2.in'});
    modal.classList.add('open');
    gsap.fromTo('.case-sheet', {y:30, opacity:0}, {y:0, opacity:1, duration:0.7, ease:'power3.out'});
    gsap.to(masterGain.gain, {value:0.02, duration:0.8});
  }
  function closeCase(){
    const modal = document.getElementById('caseModal');
    modal.classList.remove('open');
    document.getElementById('caseMedia').innerHTML = '';
    gsap.to('.grid', {opacity:1, scale:1, duration:0.6, delay:0.08, ease:'power2.out'});
    gsap.to(masterGain.gain, {value:0.06, duration:0.8});
  }

  // accessibility: duck audio on visibility change
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden && masterGain) gsap.to(masterGain.gain, {value:0, duration:0.8}); if(!document.hidden && masterGain) gsap.to(masterGain.gain, {value:0.06, duration:0.8}); });
});
