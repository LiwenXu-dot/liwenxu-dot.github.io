// Draw in a fixed coordinate system, keeping the sun circular on narrow screens.
const root = document.documentElement;
const toggle = document.querySelector('#theme');
const scene = document.querySelector('canvas');
const ctx = scene.getContext('2d');
function draw() {
  const night = root.hasAttribute('data-night');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  scene.width = Math.round(scene.clientWidth * dpr);
  scene.height = Math.round(scene.clientHeight * dpr);
  const scale = scene.height / 540;
  const ratio = scene.width / scale / 1100;
  ctx.setTransform(scale * ratio, 0, 0, scale, 0, 0);
  let seed = 327;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function path(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    ctx.closePath();
    ctx.fill();
  }
  const sky = ctx.createRadialGradient(724,205,5,724,205,430);
  sky.addColorStop(0,night ? '#53668c' : '#ffdbad');
  sky.addColorStop(1,night ? '#33456000' : '#ffe5ce00');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,1100,540);
  if (night) {
    for (let i=0; i<85; i++) {
      const s=rand()*1.8;
      ctx.fillStyle='#ffefdac0';
      ctx.fillRect(150+rand()*950,rand()*290,s,s);
    }
  }
  ctx.beginPath();
  ctx.ellipse(724,174,67/ratio,67,0,0,Math.PI*2);
  ctx.fillStyle = night ? '#fff1ca' : '#f47b49';
  ctx.fill();
  // Slender clouds and swifts
  for (const [x,y,w] of [[850,115,180],[565,199,160],[474,206,220],[840,121,92]]) {
    path([[x,y],[x+w*.62,y-6],[x+w,y],[x+w*.38,y+1]],night?'#acc6e527':'#fffdf0b0');
  }
  const ink = night ? '#0d1929' : '#17384f';
  for (const [x,y,s] of [[522,132,1],[556,116,.69],[579,142,.52],[498,153,.46],[873,184,.48]]) {
    ctx.save();
    ctx.translate(x,y); ctx.scale(s,s); ctx.rotate(-.22);
    ctx.fillStyle=ink; ctx.beginPath();
    ctx.moveTo(-17,-6); ctx.quadraticCurveTo(-7,-6,0,0);
    ctx.quadraticCurveTo(6,-6,16,-5); ctx.quadraticCurveTo(6,-4,0,4);
    ctx.quadraticCurveTo(-7,-4,-17,-6); ctx.fill(); ctx.restore();
  }
  // Subdivide the ridgeline into increasingly fine rocky contours.
  function ridge(anchors, bottom, color, forest=0) {
    const line=[];
    function split(a,b) {
      const span=b[0]-a[0];
      if(span<2) {line.push(a); return}
      const mid=[a[0]+span/2,(a[1]+b[1])/2+(rand()-.5)*Math.pow(span,.76)*.8];
      split(a,mid); split(mid,b);
    }
    for(let i=1;i<anchors.length;i++) split(anchors[i-1],anchors[i]);
    const end=anchors[anchors.length-1];
    path([...line,end,[end[0],bottom],[anchors[0][0],bottom]],color);
    if(forest) for(const [x,y] of line) {
      if(rand()>.52) continue;
      const h=forest*(.1+rand()**3)*Math.min(1,Math.abs(y-bottom)/27);
      for(let j=0;j<4;j++) {
        const k=y-h+j*h*.19, w=h*(.07+j*.028);
        path([[x,k],[x-w,k+h*.49],[x+w,k+h*.49]],color);
      }
    }
  }
  const c=night ? ['#536888','#40597a','#304964','#243b58','#182d48','#0c1f35'] :
    ['#d8ddda','#b8ccd1','#91b2c1','#608ca7','#396784','#1c405c'];
  ridge([[0,390],[255,328],[405,293],[492,243],[540,271],[635,227],[697,256],[785,216],[832,246],[995,183],[1100,215]],390,c[0]);
  ridge([[100,387],[375,325],[450,302],[545,318],[658,274],[705,289],[826,234],[904,264],[1050,207],[1100,212]],390,c[1]);
  ridge([[0,384],[160,320],[248,298],[322,322],[368,311],[514,352],[670,385]],392,c[2],5);
  ridge([[396,390],[585,360],[713,316],[798,303],[873,271],[912,275],[1024,208],[1100,178]],390,c[2],6);
  ridge([[575,390],[748,349],[841,344],[965,264],[1021,280],[1100,240]],393,c[3],13);
  const water=ctx.createLinearGradient(0,388,0,540);
  water.addColorStop(0,night?'#455d78':'#f6e4ce');
  water.addColorStop(1,night?'#182a41':'#adcbd6');
  ctx.fillStyle=water; ctx.fillRect(0,388,1100,152);
  for(let i=0;i<600;i++){
    const x=rand()*1100,y=389+rand()*151;
    ctx.fillStyle=Math.abs(x-710)<rand()*95?'#fff0c8a0':(rand()<.5?'#ffffff40':'#365b7224');
    ctx.fillRect(x,y,rand()*59+2,rand()*1.7);
  }
  ridge([[0,310],[95,289],[235,347],[338,355],[432,395],[536,408]],409,c[3],12);
  ridge([[0,334],[160,369],[300,421],[374,430]],431,c[4],25);
  ridge([[754,424],[884,386],[963,365],[1100,293]],425,c[4],27);
  ridge([[671,541],[807,506],[906,468],[1002,440],[1100,367]],541,c[5],68);
  ridge([[0,418],[135,454],[220,497],[412,541]],541,c[5],36);
  // A single sail on the lake.
  path([[589,444],[635,444],[627,450],[599,450]],ink);
  path([[612,438],[612,386],[586,438]],night?'#ffe6c9':'#fffdf2');
  path([[615,438],[615,397],[633,438]],'#e96b39');
  ctx.fillStyle=ink; ctx.fillRect(613,385,1.4,60);
  ctx.fillStyle='#33485866'; ctx.fillRect(597,454,32,1.4); ctx.fillRect(603,458,18,1);
}
function setTheme(night) {
  root.toggleAttribute('data-night',night);
  toggle.setAttribute('aria-label',night?'切换到日间模式':'切换到夜间模式');
  draw();
}
let dark=false;
try { dark=localStorage.getItem('theme')==='night' } catch {}
setTheme(dark);
toggle.hidden=false;
toggle.addEventListener('click',()=>{
  dark=!dark;
  setTheme(dark);
  try { localStorage.setItem('theme',dark?'night':'day') } catch {}
});
new ResizeObserver(draw).observe(scene);
