const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let W, H;

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

let t = 0;

function windAt(x, time) {

  const base = Math.sin(time * 0.4 + x * 0.001) * 0.6;
  const gust = Math.sin(time * 1.3) * Math.sin(time * 0.7 + 1.2) * 1.1;
  return base + gust;
}

const stars = Array.from({length:120}, () => ({
  x: Math.random(),
  y: Math.random() * 0.75,
  r: Math.random() * 1.6 + 0.3,
  phase: Math.random() * Math.PI * 2,
  speed: Math.random() * 0.8 + 0.4,
}));

function drawStars() {
  stars.forEach(s => {
    const alpha = 0.25 + 0.6 * Math.abs(Math.sin(t * s.speed * 0.5 + s.phase));
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
    ctx.fill();
  });
}

const flies = Array.from({length:22}, () => ({
  x: Math.random() * W,
  y: Math.random() * H * 0.8,
  vx: (Math.random()-0.5)*0.4,
  vy: (Math.random()-0.5)*0.3 - 0.1,
  r: Math.random() * 2.5 + 1,
  phase: Math.random()*Math.PI*2,
  life: Math.random(),
}));

function updateFlies() {
  flies.forEach(f => {
    f.x += f.vx + windAt(f.x, t)*0.3;
    f.y += f.vy;
    f.life += 0.005;
    if (f.life > 1 || f.y < 0) {
      f.x = Math.random() * W;
      f.y = H * 0.5 + Math.random() * H * 0.4;
      f.life = 0;
    }
    const alpha = Math.sin(f.life * Math.PI) * (0.5 + 0.5*Math.sin(t*2+f.phase));
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,220,160,${Math.max(0,alpha).toFixed(2)})`;
    ctx.shadowColor = 'rgba(255,200,100,0.9)';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}


function drawPetal(cx, cy, angle, len, wid, colors) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  const grad = ctx.createRadialGradient(0, -len*0.35, wid*0.1, 0, -len*0.5, len*0.55);
  grad.addColorStop(0,   colors[0]);
  grad.addColorStop(0.5, colors[1]);
  grad.addColorStop(1,   colors[2]);

  ctx.beginPath();

  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-wid,      -len*0.25,  -wid*0.9, -len*0.75,  0, -len);
  ctx.bezierCurveTo( wid*0.9,  -len*0.75,   wid,     -len*0.25,  0, 0);
  ctx.fillStyle = grad;
  ctx.shadowColor = 'rgba(255,80,40,0.5)';
  ctx.shadowBlur = 10;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.quadraticCurveTo(wid*0.1, -len*0.5, 0, -len*0.92);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();
}

function drawFlowerHead(cx, cy, radius, petalCount, colors, sway) {

  for (let i = 0; i < petalCount; i++) {
    const angle = (Math.PI * 2 / petalCount) * i + sway * 0.06;
    drawPetal(cx, cy, angle, radius * 1.0, radius * 0.42, colors);
  }

  for (let i = 0; i < petalCount; i++) {
    const angle = (Math.PI * 2 / petalCount) * i + Math.PI/petalCount + sway * 0.04;
    drawPetal(cx, cy, angle, radius * 0.75, radius * 0.3, [
      colors[0], colors[1], 'rgba(180,40,10,0.6)'
    ]);
  }

  const cGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius*0.28);
  cGrad.addColorStop(0,   '#ffdd44');
  cGrad.addColorStop(0.4, '#e89010');
  cGrad.addColorStop(1,   '#8B4513');
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.28, 0, Math.PI*2);
  ctx.fillStyle = cGrad;
  ctx.shadowColor = 'rgba(255,180,50,0.7)';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  for (let i = 0; i < 8; i++) {
    const a = (Math.PI*2/8)*i;
    const dr = radius*0.14;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a)*dr, cy + Math.sin(a)*dr, 1.5, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(80,30,0,0.7)';
    ctx.fill();
  }
}

function drawLeaf(x, y, angle, len, wid) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, wid, -len);
  g.addColorStop(0, '#2db88a');
  g.addColorStop(0.5,'#45d4a0');
  g.addColorStop(1,  '#1a8060');
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.bezierCurveTo(-wid*0.5, -len*0.3, -wid*0.3, -len*0.7, 0, -len);
  ctx.bezierCurveTo( wid*0.3,  -len*0.7,  wid*0.5, -len*0.3, 0, 0);
  ctx.fillStyle = g;
  ctx.shadowColor = 'rgba(40,200,140,0.4)';
  ctx.shadowBlur = 6;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,0); ctx.lineTo(0,-len*0.9);
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 0.7;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();
}

function drawGrassBlade(x, groundY, height, sw, sway, color, alpha=1) {
  const tip = sway * 0.3;
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.bezierCurveTo(
    x + tip*0.3, groundY - height*0.5,
    x + tip*0.7, groundY - height*0.8,
    x + tip,     groundY - height
  );
  ctx.lineWidth = sw;
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = 4;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}

const plants = [
  { xr:0.10, blooms:[ {h:0.52,sz:34,d:0.15}, {h:0.44,sz:28,d:0.25} ] },
  { xr:0.20, blooms:[ {h:0.40,sz:38,d:0.10}, {h:0.55,sz:30,d:0.30} ] },
  { xr:0.30, blooms:[ {h:0.33,sz:44,d:0.05}, {h:0.47,sz:32,d:0.20}, {h:0.42,sz:26,d:0.35} ] },
  { xr:0.40, blooms:[ {h:0.28,sz:50,d:0.0 }, {h:0.38,sz:36,d:0.12}, {h:0.50,sz:28,d:0.28} ] },
  { xr:0.50, blooms:[ {h:0.24,sz:54,d:0.0 }, {h:0.35,sz:42,d:0.08}, {h:0.45,sz:32,d:0.22}, {h:0.55,sz:24,d:0.40} ] },
  { xr:0.60, blooms:[ {h:0.30,sz:48,d:0.03}, {h:0.40,sz:36,d:0.15}, {h:0.52,sz:28,d:0.32} ] },
  { xr:0.70, blooms:[ {h:0.36,sz:42,d:0.08}, {h:0.48,sz:32,d:0.22} ] },
  { xr:0.80, blooms:[ {h:0.42,sz:38,d:0.12}, {h:0.56,sz:26,d:0.35} ] },
  { xr:0.90, blooms:[ {h:0.48,sz:32,d:0.18}, {h:0.35,sz:40,d:0.05} ] },
  { xr:0.15, blooms:[ {h:0.58,sz:26,d:0.40} ] },
  { xr:0.25, blooms:[ {h:0.60,sz:22,d:0.45} ] },
  { xr:0.55, blooms:[ {h:0.62,sz:24,d:0.48} ] },
  { xr:0.75, blooms:[ {h:0.58,sz:28,d:0.38} ] },
  { xr:0.85, blooms:[ {h:0.55,sz:30,d:0.42} ] },
];

const growStart = performance.now();
const growDuration = 2200; 

function getGrow(delay) {
  const elapsed = (performance.now() - growStart) / growDuration;
  const p = Math.max(0, Math.min(1, (elapsed - delay) / (1 - delay)));

  return p < 1 ? (1 - Math.pow(1-p, 3)) : 1;
}

const petalColors = [
  ['rgba(255,120,70,1)',  'rgba(230,60,30,0.95)', 'rgba(180,20,10,0.7)'],
  ['rgba(255,140,90,1)',  'rgba(220,70,40,0.95)', 'rgba(160,30,10,0.7)'],
  ['rgba(255,100,60,1)',  'rgba(240,50,20,0.95)', 'rgba(190,15,5,0.7)'],
  ['rgba(255,160,80,1)',  'rgba(235,90,30,0.95)', 'rgba(170,40,10,0.7)'],
];

const grassBlades = [];
function initGrass() {
  grassBlades.length = 0;
  const count = Math.floor(W / 6);
  for (let i = 0; i < count; i++) {
    const xr = Math.random();
    grassBlades.push({
      xr,
      h: (Math.random()*0.18+0.08)*H,
      sw: Math.random()*2.5+0.8,
      phase: Math.random()*Math.PI*2,
      color: `hsl(${130+Math.random()*30},${50+Math.random()*30}%,${25+Math.random()*20}%)`,
      alpha: Math.random()*0.5+0.5,
      layer: Math.random() < 0.5 ? 0 : 1,
    });
  }
  grassBlades.sort((a,b)=>a.h-b.h);
}
initGrass();
window.addEventListener('resize', initGrass);

// ─── Main draw ─────────────────────────────────────────────────
function draw() {
  t += 0.016;
  ctx.clearRect(0,0,W,H);

  const bg = ctx.createRadialGradient(W*0.5, 0, 0, W*0.5, H*0.5, H*1.0);
  bg.addColorStop(0,   '#3a0808');
  bg.addColorStop(0.35,'#1c0404');
  bg.addColorStop(0.7, '#080010');
  bg.addColorStop(1,   '#02000a');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,W,H);

  const hor = ctx.createLinearGradient(0, H*0.6, 0, H);
  hor.addColorStop(0, 'rgba(100,10,10,0)');
  hor.addColorStop(1, 'rgba(20,0,5,0.6)');
  ctx.fillStyle = hor;
  ctx.fillRect(0,0,W,H);

  drawStars();

  const groundY = H * 0.82;
  const wind = windAt(W*0.5, t);

  grassBlades.filter(g=>g.layer===0).forEach(g => {
    const sway = (wind + Math.sin(t*1.1+g.phase)*0.5) * (g.h/H) * 60;
    drawGrassBlade(g.xr*W, groundY, g.h, g.sw, sway, g.color, g.alpha*0.6);
  });

  plants.forEach((pl, pi) => {
    const px = pl.xr * W;
    pl.blooms.forEach((bl, bi) => {
      const grow = getGrow(bl.d);
      if (grow <= 0) return;

      const tipY = groundY - bl.h * H * grow;
      const colorSet = petalColors[(pi + bi) % petalColors.length];

      const phase = (pi * 1.7 + bi * 0.9);
      const sway = (wind + Math.sin(t*0.9 + phase)*0.4) * (1 - bl.h*0.5) * 28;
      const swayMid = sway * 0.5;

      const cpx = px + swayMid;
      const cpy = groundY - (groundY - tipY)*0.5;

      // draw stem
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.quadraticCurveTo(cpx, cpy, px + sway, tipY);
      const stemGrad = ctx.createLinearGradient(px, groundY, px+sway, tipY);
      stemGrad.addColorStop(0, '#1a7050');
      stemGrad.addColorStop(1, '#45d4a0');
      ctx.strokeStyle = stemGrad;
      ctx.lineWidth = 4 + (bl.sz / 20);
      ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(60,200,140,0.5)';
      ctx.shadowBlur = 6;
      ctx.stroke();
      ctx.shadowBlur = 0;

      const lCount = 2 + (bl.sz > 40 ? 1 : 0);
      for (let li = 0; li < lCount; li++) {
        const lt = 0.3 + li * 0.28;
        const lx = px + (px + sway - px)*lt + swayMid*(1-lt);

        const u = lt;
        const lxQ = (1-u)*(1-u)*px + 2*(1-u)*u*cpx + u*u*(px+sway);
        const lyQ = (1-u)*(1-u)*groundY + 2*(1-u)*u*cpy + u*u*tipY;
        const side = li % 2 === 0 ? 1 : -1;
        const leafLen = bl.sz * 0.55 * grow;
        const windAngle = sway * 0.012;
        drawLeaf(lxQ, lyQ, side * (Math.PI/4 + windAngle), leafLen, leafLen*0.45);
      }

      if (grow > 0.15) {
        const headX = px + sway;
        const headY = tipY;
        const scale = Math.min(1, (grow - 0.15) / 0.85);
        const petalCount = bl.sz > 40 ? 7 : 6;
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(sway * 0.018);
        ctx.scale(scale, scale);
        ctx.translate(-headX, -headY);
        drawFlowerHead(headX, headY, bl.sz * grow, petalCount, colorSet, sway);
        ctx.restore();
      }
    });
  });

  grassBlades.filter(g=>g.layer===1).forEach(g => {
    const sway = (wind + Math.sin(t*1.3+g.phase)*0.6) * (g.h/H) * 70;
    drawGrassBlade(g.xr*W, groundY+2, g.h*0.85, g.sw, sway, g.color, g.alpha);
  });

  const gf = ctx.createLinearGradient(0, groundY+2, 0, H);
  gf.addColorStop(0,'rgba(10,5,2,0)');
  gf.addColorStop(1,'rgba(5,2,1,1)');
  ctx.fillStyle = gf;
  ctx.fillRect(0, groundY, W, H - groundY + 2);

  updateFlies();

  requestAnimationFrame(draw);
}

draw();