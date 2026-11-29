// Side-view hallway: walk with arrows or A/D, press E (or W / Up / Enter) at a door.
(function(){
  const hall=document.querySelector('.hall'), world=document.querySelector('.world'), ch=document.querySelector('.char');
  const doors=[...document.querySelectorAll('.door')];
  const flat=window.matchMedia('(max-width:760px),(pointer:coarse)');
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keys={}, SPEED=5, RANGE=70;
  let x=0, near=null, leaving=false;
  const cx=d=>parseFloat(d.style.left);
  const W=()=>world.offsetWidth;

  const start=doors.find(d=>'#'+d.id===location.hash);
  x=start?cx(start):cx(doors[0])-180;
  if(start)window.addEventListener("load",()=>setTimeout(()=>{start.blur();window.scrollTo(0,0);},0));

  document.addEventListener('keydown',e=>{
    if(flat.matches||leaving||e.ctrlKey||e.metaKey||e.altKey)return;
    const k=e.key.toLowerCase();
    if(['arrowleft','arrowright','a','d'].includes(k)){keys[k]=true;e.preventDefault();}
    if(['e','w','arrowup','enter'].includes(k)&&near&&!(k==='enter'&&doors.includes(document.activeElement))){e.preventDefault();enter(near);}
  });
  document.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
  window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});

  function enter(d){
    leaving=true; d.classList.add('open');
    setTimeout(()=>{location.href=d.href;leaving=false;d.classList.remove('open');},still?0:420);
  }

  function frame(){
    if(!flat.matches){
      const dir=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0);
      x=Math.max(30,Math.min(W()-30,x+dir*SPEED));
      ch.classList.toggle('walk',dir!==0);
      if(dir)ch.classList.toggle('left',dir<0);
      ch.style.left=x+'px';
      const cam=Math.max(0,Math.min(W()-hall.clientWidth,x-hall.clientWidth/2));
      world.style.transform=`translateX(${-cam}px)`;
      near=doors.find(d=>Math.abs(cx(d)-x)<RANGE)||null;
      doors.forEach(d=>d.classList.toggle('near',d===near));
    }
    requestAnimationFrame(frame);
  }
  // Coming back via the browser's back button: reset any open door.
  window.addEventListener('pageshow',()=>doors.forEach(d=>d.classList.remove('open')));
  frame();
})();
