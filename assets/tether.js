// Two linked nodes joined by a verlet rope. Node A follows the pointer, node B drifts.
(function(){
  const c=document.getElementById('tether'); if(!c) return;
  const ctx=c.getContext('2d'); const N=18, LEN=12;
  let W,H,dpr, pts=[], target={x:0,y:0}, t=0;
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){dpr=window.devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  function init(){size();pts=[];for(let i=0;i<N;i++){const x=W*.3+i*LEN,y=H*.5;pts.push({x,y,px:x,py:y});}target={x:W*.3,y:H*.5};}
  function step(){
    t+=0.012;
    const a=pts[0], b=pts[N-1];
    a.x+=(target.x-a.x)*0.12; a.y+=(target.y-a.y)*0.12;
    const bx=W*.5+Math.cos(t)*W*.25, by=H*.5+Math.sin(t*1.3)*H*.25;
    b.x+=(bx-b.x)*0.05; b.y+=(by-b.y)*0.05;
    for(let i=1;i<N-1;i++){const p=pts[i],vx=(p.x-p.px)*0.96,vy=(p.y-p.py)*0.96;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+0.25;}
    for(let k=0;k<6;k++)for(let i=0;i<N-1;i++){
      const p=pts[i],q=pts[i+1],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,diff=(d-LEN)/d/2;
      if(i!==0){p.x+=dx*diff;p.y+=dy*diff;} if(i+1!==N-1){q.x-=dx*diff;q.y-=dy*diff;}
    }
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='rgba(98,214,234,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<N;i++)ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke();
    [[pts[0],'#ffb547'],[pts[N-1],'#62d6ea']].forEach(([p,col])=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(p.x,p.y,9,0,Math.PI*2);ctx.fill();});
  }
  function loop(){step();draw();requestAnimationFrame(loop);}
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();target={x:e.clientX-r.left,y:e.clientY-r.top};});
  window.addEventListener('resize',init);
  init();
  if(still){for(let i=0;i<200;i++)step();draw();} else loop();
})();
