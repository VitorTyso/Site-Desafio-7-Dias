(()=>{
const wrap=document.querySelector('.escultura'),canvas=wrap.querySelector('canvas'),ctx=canvas.getContext('2d'),button=wrap.querySelector('button'),banner=wrap.classList.contains('faixa'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motion.matches,visible=true,frame=0,last=0,t=.2;
const {cos,sin,PI}=Math, tau=2*PI;
const circle=Array.from({length:80},(_,i)=>[cos(tau*i/80),sin(tau*i/80)]);
function draw(){
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);ctx.save();ctx.strokeStyle='#111';
 if(banner){
 ctx.scale(w/1440,h/300);ctx.lineWidth=1.3;
 for(let i=0;i<64;i++){
 const a=i/63,d=95*sin(t+a*3);
 ctx.beginPath();ctx.moveTo(-5,65+190*a);
 ctx.bezierCurveTo(480,440-435*a+d,880,-110+430*a-d,1450,65+190*a);ctx.stroke()
 }
 }else{
 ctx.translate(w/2,h/2);ctx.scale(w/655,h/655);
 ctx.rotate(-.5+.16*sin(t*.7));ctx.lineWidth=1.15;
 const count=w<950?122:156;
 for(let i=0;i<count;i++){
 const a=tau*i/count,twist=1.5*a+t*.48,rad=175+17*cos(3*a+t);
 const rx=122,ry=48+12*sin(2*a+t*.6);
 const ca=cos(a),sa=sin(a),ct=cos(twist),st=sin(twist);
 ctx.beginPath();
 for(let k=0;k<circle.length;k++){
 const x=circle[k][0],y=circle[k][1],r=rad+rx*ct*x-ry*st*y,z=rx*st*x+ry*ct*y;
 ctx.lineTo(r*ca+z*.16,r*sa*.82+z*.53)
 }
 ctx.closePath();ctx.stroke()
 }
 }
 ctx.restore()
}
function size(){const d=Math.min(2,devicePixelRatio);canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d);draw()}
function tick(now){if(!last)last=now;if(now-last>=32){t+=Math.min(now-last,80)*.00048;last=now;draw()}frame=requestAnimationFrame(tick)}
function sync(){cancelAnimationFrame(frame);last=0;button.classList.toggle('quieta',paused);button.setAttribute('aria-label',paused?'Reproduzir animação':'Pausar animação');if(visible&&!document.hidden&&!paused)frame=requestAnimationFrame(tick)}
button.hidden=false;button.onclick=()=>{paused=!paused;sync()};motion.addEventListener('change',()=>{paused=motion.matches;sync()});document.addEventListener('visibilitychange',sync);
new ResizeObserver(size).observe(wrap);new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);size();sync()
})();
