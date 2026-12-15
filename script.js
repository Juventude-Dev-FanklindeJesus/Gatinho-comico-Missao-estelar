'use strict';

// GATINHO CÓSMICO — MISSÃO ESTELAR
// Jogo 2D feito em Canvas, sem bibliotecas externas.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const screens = ['menu-screen', 'customize-screen', 'levels-screen', 'howto-screen', 'files-screen', 'game-screen'];
const canvas = $('#game-canvas');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const GROUND = 430;

const CAT_OPTIONS = {
  astro: { name: 'Astro', role: 'Explorador', image: 'arquivos/imagens/gato-astronauta.svg' },
  luna: { name: 'Luna', role: 'Sonhadora', image: 'arquivos/imagens/gato-luna.svg' },
  robo: { name: 'Pixel', role: 'Robô', image: 'arquivos/imagens/gato-robo.svg' },
  alien: { name: 'Zig', role: 'Alienígena', image: 'arquivos/imagens/gato-alien.svg' }
};
const SHIP_OPTIONS = {
  classica: { name: 'Nave Clássica', image: 'arquivos/imagens/nave-classica.svg' },
  cometa: { name: 'Nave Cometa', image: 'arquivos/imagens/nave-cometa.svg' },
  disco: { name: 'Nave Disco', image: 'arquivos/imagens/nave-disco.svg' }
};
const COLORS = [
  { name: 'Laranja espacial', hex: '#f6a64c' }, { name: 'Rosa galáctico', hex: '#ff82bd' },
  { name: 'Azul celeste', hex: '#63c9f2' }, { name: 'Roxo nebulosa', hex: '#a68aff' },
  { name: 'Verde lunar', hex: '#67d7a4' }, { name: 'Amarelo estrela', hex: '#ffd36b' },
  { name: 'Vermelho solar', hex: '#ff6c70' }, { name: 'Turquesa', hex: '#4dd6cf' },
  { name: 'Azul profundo', hex: '#526fe6' }, { name: 'Lilás', hex: '#d3a5ff' },
  { name: 'Branco gelo', hex: '#e9f2ff' }, { name: 'Cinza espacial', hex: '#9ba9c4' }
];
const THEMES = [
  { sky1: '#101b47', sky2: '#251c5d', glow: '#7e6bff', ground: '#354b83', accent: '#69e0f2', planet: '#9a78e7' },
  { sky1: '#081c38', sky2: '#174b69', glow: '#42b4cf', ground: '#276478', accent: '#a5f2d6', planet: '#4b9bb9' },
  { sky1: '#251343', sky2: '#4c286a', glow: '#da76e8', ground: '#66427d', accent: '#ffd2f3', planet: '#d176d4' },
  { sky1: '#1b102e', sky2: '#482044', glow: '#f16a9c', ground: '#60324f', accent: '#ffcf7b', planet: '#ad477e' }
];

// Cada fase tem um objetivo narrativo, obstáculos próprios e estrelas obrigatórias.
const LEVELS = [
  {
    name: 'Hangar Nebulosa', short: 'O sinal perdido', purpose: 'Reative o farol espacial! Encontre as estrelas de energia espalhadas pelo hangar e ligue o portal de saída.',
    objective: 'REATIVE O FAROL ESPACIAL', emoji: '🛰️', length: 1800, theme: 0,
    stars: [[240,365],[365,330],[505,370],[660,255],[810,395],[975,250],[1125,250],[1290,250],[1450,365],[1590,250]],
    holes: [[890,115]],
    hazards: [
      {type:'rock',x:570,w:48,h:43},{type:'beam',x:720,w:112,h:42},{type:'rock',x:1035,w:55,h:46},
      {type:'spikes',x:1370,w:72,h:29},{type:'beam',x:1510,w:105,h:40}
    ]
  },
  {
    name: 'Cinturão de Asteroides', short: 'Rota perigosa', purpose: 'Atravesse o cinturão sem perder energia. Salte pelas crateras e desvie das pedras que bloqueiam a rota.',
    objective: 'ATRAVESSE O CINTURÃO', emoji: '☄️', length: 2200, theme: 1,
    stars: [[230,365],[390,365],[560,250],[730,250],[900,250],[1080,250],[1250,250],[1435,250],[1600,395],[1770,250],[1920,250],[2050,365]],
    holes: [[470,120],[830,130],[1190,115],[1690,130]],
    hazards: [
      {type:'rock',x:620,w:52,h:45},{type:'spikes',x:1020,w:80,h:28},{type:'rock',x:1350,w:60,h:48},
      {type:'beam',x:1510,w:120,h:42},{type:'rock',x:1840,w:55,h:42}
    ]
  },
  {
    name: 'Planeta dos Cristais', short: 'Energia cristalina', purpose: 'Recupere os cristais luminosos que mantêm o planeta vivo. Cuidado com os espinhos e os lasers da mina.',
    objective: 'RECUPERE OS CRISTAIS', emoji: '💎', length: 2600, theme: 2,
    stars: [[225,365],[380,320],[545,365],[710,250],[875,395],[1040,250],[1205,250],[1370,250],[1535,250],[1700,395],[1865,250],[2030,250],[2195,250],[2370,365]],
    holes: [[625,120],[980,125],[1460,135],[1900,125],[2250,115]],
    hazards: [
      {type:'spikes',x:470,w:72,h:28},{type:'beam',x:790,w:120,h:42},{type:'rock',x:1120,w:50,h:45},
      {type:'spikes',x:1300,w:74,h:28},{type:'beam',x:1600,w:125,h:40},{type:'rock',x:1780,w:58,h:48},
      {type:'spikes',x:2110,w:85,h:30},{type:'beam',x:2390,w:120,h:41}
    ]
  },
  {
    name: 'Túnel da Larva Cósmica', short: 'A fuga final', purpose: 'A larva cósmica acordou! Fuja pelo túnel, recupere todas as estrelas e alcance o portal antes que a criatura alcance você.',
    objective: 'FUJA DA LARVA CÓSMICA', emoji: '🐛', length: 3900, theme: 3, final: true,
    stars: [[220,365],[365,320],[510,365],[660,250],[810,395],[960,250],[1110,250],[1260,250],[1410,250],[1560,250],[1710,395],[1860,250],[2010,250],[2160,320],[2310,250],[2460,250],[2670,250],[2850,395],[3030,250],[3210,250],[3410,365],[3610,395]],
    holes: [[580,120],[1030,125],[1500,120],[2020,135],[2580,130],[3120,125],[3500,120]],
    hazards: [
      {type:'rock',x:430,w:50,h:44},{type:'beam',x:750,w:115,h:40},{type:'larva',x:900,w:108,h:58},
      {type:'spikes',x:1200,w:82,h:30},{type:'rock',x:1370,w:55,h:46},{type:'beam',x:1650,w:128,h:42},
      {type:'larva',x:1840,w:112,h:60},{type:'spikes',x:2250,w:85,h:30},{type:'rock',x:2410,w:56,h:48},
      {type:'beam',x:2780,w:128,h:42},{type:'larva',x:2940,w:110,h:58},{type:'spikes',x:3320,w:83,h:29},
      {type:'beam',x:3580,w:120,h:41}
    ]
  }
];

const state = {
  cat: 'astro', ship: 'classica', catColor: COLORS[0].hex, shipColor: '#6d7cff',
  catColorName: COLORS[0].name, shipColorName: 'Azul galáxia', unlocked: 0,
  sound: true, levelIndex: 0, playing: false, paused: false, modalOpen: false,
  player: { x: 100, y: GROUND - 72, vy: 0, w: 58, h: 72, grounded: true, crouching: false, facing: 1 },
  camera: 0, collected: new Set(), toastTimer: 0, lastExitToast: 0, jumpQueued: false,
  keys: { left: false, right: false, down: false }, lastTime: 0
};

function loadSavedSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('gatinhoCosmicoConfig') || '{}');
    if (CAT_OPTIONS[saved.cat]) state.cat = saved.cat;
    if (SHIP_OPTIONS[saved.ship]) state.ship = saved.ship;
    if (COLORS.some(c => c.hex === saved.catColor)) state.catColor = saved.catColor;
    if (COLORS.some(c => c.hex === saved.shipColor)) state.shipColor = saved.shipColor;
    state.catColorName = COLORS.find(c => c.hex === state.catColor)?.name || 'Cor personalizada';
    state.shipColorName = COLORS.find(c => c.hex === state.shipColor)?.name || 'Cor personalizada';
    state.unlocked = Math.max(0, Math.min(3, Number(localStorage.getItem('gatinhoCosmicoFase') || 0)));
    state.sound = localStorage.getItem('gatinhoCosmicoSom') !== 'off';
  } catch (error) { console.warn('Não foi possível carregar as preferências salvas.', error); }
}
function saveSettings() {
  try {
    localStorage.setItem('gatinhoCosmicoConfig', JSON.stringify({cat:state.cat,ship:state.ship,catColor:state.catColor,shipColor:state.shipColor}));
  } catch (error) { console.warn('Preferências não puderam ser salvas.', error); }
}
function setScreen(id) {
  screens.forEach(screenId => { const node = document.getElementById(screenId); if (node) node.classList.toggle('active', screenId === id); });
  state.playing = id === 'game-screen' && !state.paused && !state.modalOpen;
  if (id !== 'game-screen') clearKeys();
  if (id === 'levels-screen') renderLevelCards();
  if (id === 'customize-screen') renderCustomization();
  if (id === 'game-screen') drawGame();
  window.scrollTo({top:0,behavior:'smooth'});
}
function clearKeys() { state.keys.left = false; state.keys.right = false; state.keys.down = false; state.jumpQueued = false; $$('.mobile-controls button').forEach(b=>b.classList.remove('pressed')); }
function persistProgress() { try { localStorage.setItem('gatinhoCosmicoFase', String(state.unlocked)); } catch (error) { console.warn('Progresso não pôde ser salvo.', error); } }

function buildPalette(containerId, selectedHex, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  COLORS.forEach(color => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'color-swatch' + (color.hex === selectedHex ? ' selected' : '');
    button.style.background = color.hex; button.title = color.name; button.setAttribute('aria-label', color.name);
    button.addEventListener('click', () => onSelect(color));
    container.appendChild(button);
  });
}
function colorFilter(hex) {
  const index = COLORS.findIndex(c => c.hex === hex);
  const hue = index < 0 ? 0 : [0,315,195,260,145,42,355,175,230,280,0,215][index];
  return index === 0 ? 'none' : `hue-rotate(${hue}deg) saturate(1.15)`;
}
function renderCustomization() {
  $$('#cat-choices .choice-card').forEach(card => card.classList.toggle('selected', card.dataset.cat.trim() === state.cat));
  $$('#ship-choices .choice-card').forEach(card => card.classList.toggle('selected', card.dataset.ship === state.ship));
  $('#custom-preview-cat').src = CAT_OPTIONS[state.cat].image;
  $('#custom-preview-ship').src = SHIP_OPTIONS[state.ship].image;
  $('#custom-preview-cat').style.filter = colorFilter(state.catColor);
  $('#custom-preview-ship').style.filter = colorFilter(state.shipColor);
  $('#preview-name').textContent = `${CAT_OPTIONS[state.cat].name.toUpperCase()} & ${SHIP_OPTIONS[state.ship].name.toUpperCase()}`;
  $('#cat-color-name').textContent = state.catColorName;
  $('#ship-color-name').textContent = state.shipColorName;
  buildPalette('cat-palette', state.catColor, color => { state.catColor=color.hex; state.catColorName=color.name; renderCustomization(); });
  buildPalette('ship-palette', state.shipColor, color => { state.shipColor=color.hex; state.shipColorName=color.name; renderCustomization(); });
}
function renderLevelCards() {
  const container = $('#level-grid'); container.innerHTML = '';
  LEVELS.forEach((level,index) => {
    const unlocked = index <= state.unlocked;
    const button = document.createElement('button'); button.type='button'; button.className='level-card'; button.disabled=!unlocked;
    const status = index < state.unlocked ? '✓ CONCLUÍDA' : index === state.unlocked ? '▶ DISPONÍVEL' : '🔒 BLOQUEADA';
    button.innerHTML = `<span class="level-number">FASE 0${index+1}</span><span class="level-emoji">${level.emoji}</span><h3>${level.name}</h3><p>${level.purpose}</p><span class="level-status">${status} · ${level.stars.length} ESTRELAS</span>`;
    if (unlocked) button.addEventListener('click', () => startLevel(index));
    container.appendChild(button);
  });
}

function startLevel(index) {
  if (index < 0 || index >= LEVELS.length || index > state.unlocked) return;
  state.levelIndex=index; state.collected=new Set(); state.camera=0; state.paused=false; state.modalOpen=false;
  state.player={x:100,y:GROUND-72,vy:0,w:58,h:72,grounded:true,crouching:false,facing:1};
  clearKeys(); hideOverlay();
  $('#stage-number').textContent=`FASE 0${index+1}`;
  $('#stage-name').textContent=LEVELS[index].name.toUpperCase();
  $('#objective-text').textContent=`OBJETIVO: ${LEVELS[index].objective} · COLETE TODAS AS ESTRELAS`;
  updateHud(); setScreen('game-screen');
}
function updateHud() {
  const level=LEVELS[state.levelIndex];
  $('#star-count').textContent=`${state.collected.size}/${level.stars.length}`;
  $('#level-progress').style.width=`${Math.min(100,(state.player.x/level.length)*100)}%`;
}
function showToast(message) {
  const toast=$('#game-toast'); toast.textContent=message; toast.classList.add('show'); state.toastTimer=2.3;
}
function makeButton(label, callback, primary=false) {
  const button=document.createElement('button'); button.type='button'; button.textContent=label; if(primary) button.classList.add('primary');
  button.addEventListener('click',callback); return button;
}
function showOverlay(symbol,title,message,actions) {
  state.paused=true; state.modalOpen=true; state.playing=false; clearKeys();
  $('#overlay-symbol').textContent=symbol; $('#overlay-title').textContent=title; $('#overlay-text').textContent=message;
  const actionsNode=$('#overlay-actions'); actionsNode.innerHTML=''; actions.forEach(action=>actionsNode.appendChild(makeButton(action.label,action.callback,action.primary)));
  $('#game-overlay').hidden=false;
}
function hideOverlay() { $('#game-overlay').hidden=true; state.modalOpen=false; state.paused=false; }
function pauseGame() {
  if (!$('#game-screen').classList.contains('active')) return;
  if (state.paused) return;
  showOverlay('Ⅱ','Missão pausada','Respire um pouco, explorador. Sua jornada continua de onde parou.',[
    {label:'CONTINUAR',primary:true,callback:()=>{hideOverlay();state.playing=true;}},
    {label:'VOLTAR AO MENU',callback:()=>{hideOverlay();setScreen('menu-screen');}}
  ]);
}
function failLevel(reason) {
  if (state.modalOpen) return;
  state.playing=false;
  showOverlay('💫','Ops! Tente novamente',reason || 'Sua nave perdeu energia. Você pode tentar esta fase de novo.',[
    {label:'TENTAR DE NOVO',primary:true,callback:()=>startLevel(state.levelIndex)},
    {label:'VER FASES',callback:()=>{hideOverlay();setScreen('levels-screen');}}
  ]);
}
function completeLevel() {
  if (state.modalOpen) return;
  const index=state.levelIndex;
  if (index < LEVELS.length-1) state.unlocked=Math.max(state.unlocked,index+1);
  else state.unlocked=3;
  persistProgress(); state.playing=false;
  if (index < LEVELS.length-1) {
    showOverlay('★','Fase concluída!',`Você recuperou todas as ${LEVELS[index].stars.length} estrelas e cumpriu a missão: ${LEVELS[index].objective.toLowerCase()}. A próxima região está liberada!`,[
      {label:'PRÓXIMA FASE',primary:true,callback:()=>startLevel(index+1)},
      {label:'MENU PRINCIPAL',callback:()=>{hideOverlay();setScreen('menu-screen');}}
    ]);
  } else {
    showOverlay('🌌','A galáxia está salva!',`Você escapou da larva cósmica e recuperou todas as estrelas! Sua aventura chegou ao fim. Você é uma lenda espacial!`,[
      {label:'JOGAR DE NOVO',primary:true,callback:()=>startLevel(0)},
      {label:'MENU PRINCIPAL',callback:()=>{hideOverlay();setScreen('menu-screen');}}
    ]);
  }
}

function rectsOverlap(a,b) { return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y; }
function holeUnderPlayer(level, x=state.player.x) {
  const center=x+state.player.w*.52;
  return level.holes.some(hole=>center>hole[0]+4 && center<hole[0]+hole[1]-4);
}
function updateGame(dt) {
  if (!state.playing || state.modalOpen) return;
  const level=LEVELS[state.levelIndex]; const p=state.player;
  const step=dt*60;
  const movingLeft=state.keys.left, movingRight=state.keys.right;
  if (movingLeft !== movingRight) {
    const speed=4.2*step;
    p.x += movingRight ? speed : -speed;
    p.facing = movingRight ? 1 : -1;
  }
  p.x=Math.max(0,Math.min(level.length-p.w,p.x));
  p.crouching=state.keys.down && p.grounded;
  p.h=p.crouching?47:72;
  if (p.grounded) p.y=GROUND-p.h;
  if (state.jumpQueued && p.grounded) {
    p.vy=-14.3; p.grounded=false; p.crouching=false; p.h=72; soundTone(430,.07,'sine');
  }
  state.jumpQueued=false;
  const inHole=holeUnderPlayer(level);
  if (p.grounded && inHole) { p.grounded=false; p.vy=2.2; }
  if (!p.grounded) {
    p.vy += .72*step; p.y += p.vy*step;
    if (p.y+p.h>=GROUND && !holeUnderPlayer(level) && p.vy>=0) { p.y=GROUND-p.h; p.vy=0; p.grounded=true; }
  }
  if (p.y>H+75) { failLevel('Você caiu em uma cratera! Pule antes de atravessar os buracos.'); return; }

  // Coleta das estrelas: todas são obrigatórias para abrir o portal.
  level.stars.forEach((star,index)=>{
    if (state.collected.has(index)) return;
    const sx=star[0], sy=star[1];
    const cx=p.x+p.w/2, cy=p.y+p.h*.38;
    if (Math.hypot(cx-sx,cy-sy)<38) {
      state.collected.add(index); soundTone(760,.09,'sine'); updateHud();
      showToast(`★ Estrela coletada! ${state.collected.size}/${level.stars.length}`);
    }
  });

  // Colisão com obstáculos terrestres, espinhos, lasers e a larva.
  const playerBox={x:p.x+8,y:p.y+5,w:p.w-16,h:p.h-7};
  for (const obstacle of level.hazards) {
    const box=hazardBox(obstacle);
    if (rectsOverlap(playerBox,box)) {
      const message=obstacle.type==='beam'?'Um laser bloqueou seu caminho! Agache para passar por baixo.' : obstacle.type==='larva'?'A larva cósmica alcançou sua nave! Tente outra vez.' : 'Você bateu em um obstáculo! Pule para desviar.';
      failLevel(message); return;
    }
  }

  // O portal só abre quando todas as estrelas da fase foram recolhidas.
  if (p.x+p.w>=level.length-105) {
    if (state.collected.size===level.stars.length) { completeLevel(); return; }
    p.x=level.length-105-p.w;
    const now=performance.now();
    if (now-state.lastExitToast>1800) {
      const missing=level.stars.length-state.collected.size;
      showToast(`Portal fechado! Faltam ${missing} estrela${missing===1?'':'s'}. Volte para procurar.`);
      state.lastExitToast=now;
    }
  }
  state.camera=Math.max(0,Math.min(level.length-W,p.x-245));
  if (state.toastTimer>0) { state.toastTimer-=dt; if(state.toastTimer<=0)$('#game-toast').classList.remove('show'); }
  updateHud();
}
function hazardBox(o) {
  if(o.type==='beam') return {x:o.x,y:GROUND-92,w:o.w,h:30};
  if(o.type==='rock') return {x:o.x+5,y:GROUND-o.h+7,w:o.w-10,h:o.h-7};
  if(o.type==='spikes') return {x:o.x+3,y:GROUND-o.h+5,w:o.w-6,h:o.h-5};
  return {x:o.x+8,y:GROUND-o.h+4,w:o.w-16,h:o.h-4};
}

function drawBackground(level,camera) {
  const theme=THEMES[level.theme];
  const gradient=ctx.createLinearGradient(0,0,0,H); gradient.addColorStop(0,theme.sky1); gradient.addColorStop(1,theme.sky2);
  ctx.fillStyle=gradient; ctx.fillRect(0,0,W,H);
  const glow=ctx.createRadialGradient(W*.72,115,5,W*.72,115,300); glow.addColorStop(0,theme.glow+'70'); glow.addColorStop(1,theme.glow+'00'); ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  // Estrelas distantes com paralaxe.
  for(let i=0;i<86;i++){
    const rawX=(i*137.7)%1900; const x=((rawX-camera*.18)%W+W)%W; const y=(i*71.3)%315+18; const r=(i%5===0)?2:1;
    ctx.globalAlpha=.35+(i%4)*.13;ctx.fillStyle=i%9===0?'#ffe5a4':'#dce8ff';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  // Planeta ao fundo.
  ctx.save();ctx.translate(W*.78-camera*.045,145);
  const pg=ctx.createRadialGradient(-27,-29,2,0,0,76);pg.addColorStop(0,'#fff0ff');pg.addColorStop(.23,theme.planet);pg.addColorStop(1,'#191d54');ctx.fillStyle=pg;ctx.beginPath();ctx.arc(0,0,65,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#d6caff44';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(0,0,91,23,-.25,0,Math.PI*2);ctx.stroke();ctx.restore();
  if(level.final){drawLarvaSilhouette(camera);}
}
function drawLarvaSilhouette(camera){
  const t=performance.now()/1000;ctx.save();ctx.globalAlpha=.22;ctx.translate(780-(camera*.08)%380,250+Math.sin(t*1.5)*12);ctx.fillStyle='#ff8bb2';
  for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse(-i*47,Math.sin(i*.6)*16,39-i*1.5,28-i,0,0,Math.PI*2);ctx.fill();}
  ctx.beginPath();ctx.arc(30,-2,38,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(42,-10,6,0,Math.PI*2);ctx.fill();ctx.restore();
}
function drawGround(level,camera){
  const theme=THEMES[level.theme];
  // Solo em segmentos, deixando os buracos visíveis.
  const holes=level.holes.slice().sort((a,b)=>a[0]-b[0]);let start=0;
  const segments=[];
  holes.forEach(h=>{if(h[0]>start)segments.push([start,h[0]]);start=h[0]+h[1];});
  if(start<level.length)segments.push([start,level.length]);
  segments.forEach(seg=>{const x=seg[0]-camera,w=seg[1]-seg[0];if(x+w<0||x>W)return;
    ctx.fillStyle=theme.ground;ctx.fillRect(x,GROUND,w,H-GROUND);
    ctx.fillStyle=theme.accent;ctx.globalAlpha=.78;ctx.fillRect(x,GROUND,w,5);ctx.globalAlpha=1;
    ctx.fillStyle='#ffffff12';for(let d=20;d<w;d+=68){ctx.fillRect(x+d,GROUND+19,25,3);ctx.fillRect(x+d+12,GROUND+39,13,3);}
  });
  holes.forEach(h=>{const x=h[0]-camera;if(x+h[1]<0||x>W)return;ctx.fillStyle='#05071a';ctx.fillRect(x,GROUND,h[1],H-GROUND);ctx.fillStyle='#ff7bb2';ctx.globalAlpha=.45;ctx.fillRect(x,GROUND,h[1],3);ctx.globalAlpha=1;ctx.strokeStyle='#ff7bb255';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,GROUND+8);ctx.lineTo(x+14,GROUND+25);ctx.moveTo(x+h[1],GROUND+8);ctx.lineTo(x+h[1]-14,GROUND+25);ctx.stroke();});
}
function drawHazards(level,camera){
  level.hazards.forEach(o=>{
    const x=o.x-camera;if(x+o.w<0||x>W)return;
    if(o.type==='rock'){
      ctx.fillStyle='#394866';ctx.strokeStyle='#9fb4dc';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+4,GROUND-5);ctx.lineTo(x+8,GROUND-o.h*.65);ctx.lineTo(x+o.w*.35,GROUND-o.h);ctx.lineTo(x+o.w*.8,GROUND-o.h*.85);ctx.lineTo(x+o.w,GROUND-9);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#7788aa';ctx.beginPath();ctx.arc(x+o.w*.38,GROUND-o.h*.55,5,0,Math.PI*2);ctx.fill();
    }else if(o.type==='beam'){
      ctx.fillStyle='#4b3f8c';ctx.fillRect(x,GROUND-92,o.w,30);ctx.fillStyle='#bca8ff';ctx.fillRect(x,GROUND-92,o.w,5);ctx.fillStyle='#ff7bd6';ctx.shadowColor='#ff70e7';ctx.shadowBlur=16;ctx.fillRect(x+7,GROUND-77,o.w-14,5);ctx.shadowBlur=0;for(let d=10;d<o.w;d+=24){ctx.fillStyle='#ffe0fa';ctx.beginPath();ctx.arc(x+d,GROUND-70,2,0,Math.PI*2);ctx.fill();}
    }else if(o.type==='spikes'){
      ctx.fillStyle='#ff7c9e';ctx.strokeStyle='#ffd0dc';ctx.lineWidth=1.4;const count=Math.max(3,Math.floor(o.w/18));ctx.beginPath();ctx.moveTo(x,GROUND);for(let i=0;i<count;i++){const sx=x+i*(o.w/count);ctx.lineTo(sx+o.w/count*.5,GROUND-o.h);ctx.lineTo(sx+o.w/count,GROUND);}ctx.closePath();ctx.fill();ctx.stroke();
    }else if(o.type==='larva'){
      const t=performance.now()/450;ctx.save();ctx.translate(x,GROUND-o.h+8);for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#7cde9c':'#52bd8d';ctx.beginPath();ctx.ellipse(16+i*17,Math.sin(t+i*.9)*4,17,17-i*.6,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#c2ffd3';ctx.stroke();}ctx.fillStyle='#ff98b9';ctx.beginPath();ctx.arc(o.w-9,10,18,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(o.w-14,5,4,0,Math.PI*2);ctx.fill();ctx.restore();
    }
  });
}
function drawStars(level,camera){
  level.stars.forEach((star,index)=>{
    if(state.collected.has(index))return;
    const x=star[0]-camera,y=star[1];if(x<-30||x>W+30)return;
    const pulse=1+Math.sin(performance.now()/180+index)*.12;
    ctx.save();ctx.translate(x,y);ctx.scale(pulse,pulse);ctx.shadowColor='#ffd85c';ctx.shadowBlur=16;ctx.fillStyle='#ffdb69';ctx.strokeStyle='#fff4bc';ctx.lineWidth=1.5;ctx.beginPath();
    for(let i=0;i<10;i++){const radius=i%2===0?13:6;const angle=-Math.PI/2+i*Math.PI/5;const px=Math.cos(angle)*radius,py=Math.sin(angle)*radius;if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.restore();
  });
}
function drawPortal(level,camera){
  const x=level.length-75-camera; if(x<-100||x>W+100)return;
  const pulse=1+Math.sin(performance.now()/220)*.06;
  ctx.save();ctx.translate(x,GROUND-75);ctx.scale(pulse,pulse);ctx.shadowColor='#9d80ff';ctx.shadowBlur=23;ctx.strokeStyle='#b59bff';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(0,0,34,64,0,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#74e7f5';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,24,54,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#c4b4ff22';ctx.beginPath();ctx.ellipse(0,0,23,53,0,0,Math.PI*2);ctx.fill();ctx.restore();
  ctx.fillStyle='#fff';ctx.font='bold 10px Nunito';ctx.textAlign='center';ctx.fillText('PORTAL',x,GROUND+19);
}
function drawSpaceship(x,y,w,h,color,ship){
  ctx.save();ctx.translate(x,y);
  ctx.shadowColor=color;ctx.shadowBlur=14;ctx.fillStyle=color;ctx.strokeStyle='#eaf1ff';ctx.lineWidth=2;
  if(ship==='disco'){
    ctx.beginPath();ctx.ellipse(w/2,h*.58,w*.53,h*.27,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#b9f4ff';ctx.beginPath();ctx.ellipse(w/2,h*.34,w*.24,h*.32,0,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff4ab';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(10+i*13,h*.62,2,0,Math.PI*2);ctx.fill();}
  }else if(ship==='cometa'){
    ctx.beginPath();ctx.moveTo(w*.03,h*.66);ctx.lineTo(w*.77,h*.18);ctx.lineTo(w*.98,h*.57);ctx.lineTo(w*.72,h*.8);ctx.lineTo(w*.16,h*.78);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#c9f8ff';ctx.beginPath();ctx.ellipse(w*.69,h*.47,w*.15,h*.11,-.45,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#ffb45b';ctx.beginPath();ctx.moveTo(w*.13,h*.62);ctx.lineTo(-w*.22,h*.4);ctx.lineTo(w*.07,h*.78);ctx.fill();
  }else{
    ctx.beginPath();ctx.moveTo(w*.12,h*.62);ctx.lineTo(w*.28,h*.17);ctx.lineTo(w*.72,h*.17);ctx.lineTo(w*.9,h*.62);ctx.lineTo(w*.74,h*.82);ctx.lineTo(w*.27,h*.82);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#b9f2ff';ctx.beginPath();ctx.ellipse(w*.5,h*.38,w*.19,h*.18,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ff916a';ctx.beginPath();ctx.moveTo(w*.2,h*.72);ctx.lineTo(w*.05,h*.94);ctx.lineTo(w*.37,h*.81);ctx.fill();ctx.beginPath();ctx.moveTo(w*.8,h*.72);ctx.lineTo(w*.95,h*.94);ctx.lineTo(w*.63,h*.81);ctx.fill();
  }
  ctx.shadowBlur=0;ctx.fillStyle='#ffb85d';ctx.beginPath();ctx.moveTo(w*.36,h*.83);ctx.lineTo(w*.5,h*1.08);ctx.lineTo(w*.63,h*.83);ctx.closePath();ctx.fill();ctx.restore();
}
function drawPlayer(level,camera){
  const p=state.player,x=p.x-camera,y=p.y,w=p.w,h=p.h;
  ctx.save();
  // Sombra no chão.
  ctx.globalAlpha=.28;ctx.fillStyle='#030513';ctx.beginPath();ctx.ellipse(x+w/2,GROUND+5,p.grounded?35:24,7,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  // A nave fica logo abaixo do gatinho.
  drawSpaceship(x-5,y+h*.69,w+10,h*.34,state.shipColor,state.ship);
  const headX=x+w*.5, headY=y+h*.31, headR=p.crouching?18:22;
  // Corpo.
  ctx.fillStyle=state.catColor;ctx.strokeStyle='#fff0dd';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(headX,y+h*.58,19,p.crouching?12:16,-.08,0,Math.PI*2);ctx.fill();ctx.stroke();
  // Orelhas.
  ctx.beginPath();ctx.moveTo(headX-17,headY-10);ctx.lineTo(headX-21,headY-31);ctx.lineTo(headX-4,headY-21);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(headX+17,headY-10);ctx.lineTo(headX+21,headY-31);ctx.lineTo(headX+4,headY-21);ctx.closePath();ctx.fill();ctx.stroke();
  // Cabeça e focinho.
  ctx.beginPath();ctx.arc(headX,headY,headR,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffe6de';ctx.beginPath();ctx.ellipse(headX,headY+8,9,6,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#26304f';ctx.beginPath();ctx.arc(headX-8,headY+1,2.5,0,Math.PI*2);ctx.arc(headX+8,headY+1,2.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fa8d9f';ctx.beginPath();ctx.arc(headX,headY+7,2.3,0,Math.PI*2);ctx.fill();
  // Detalhes diferentes de cada personagem.
  if(state.cat==='luna'){
    ctx.fillStyle='#fff0a8';ctx.beginPath();ctx.moveTo(headX+12,headY-25);ctx.lineTo(headX+18,headY-13);ctx.lineTo(headX+31,headY-11);ctx.lineTo(headX+20,headY-2);ctx.lineTo(headX+23,headY+11);ctx.lineTo(headX+12,headY+4);ctx.lineTo(headX+1,headY+11);ctx.lineTo(headX+4,headY-2);ctx.lineTo(headX-6,headY-11);ctx.lineTo(headX+7,headY-13);ctx.closePath();ctx.fill();
  }else if(state.cat==='robo'){
    ctx.strokeStyle='#b9f0ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(headX,headY-headR);ctx.lineTo(headX,headY-headR-12);ctx.stroke();ctx.fillStyle='#ffdc70';ctx.beginPath();ctx.arc(headX,headY-headR-13,4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#8ce9ff';ctx.lineWidth=2;ctx.strokeRect(headX-headR-4,headY-4,5,10);ctx.strokeRect(headX+headR-1,headY-4,5,10);
  }else if(state.cat==='alien'){
    ctx.strokeStyle='#86ffe2';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(headX-12,headY-headR+2);ctx.quadraticCurveTo(headX-29,headY-39,headX-27,headY-48);ctx.moveTo(headX+12,headY-headR+2);ctx.quadraticCurveTo(headX+29,headY-39,headX+27,headY-48);ctx.stroke();ctx.fillStyle='#86ffe2';ctx.beginPath();ctx.arc(headX-27,headY-48,5,0,Math.PI*2);ctx.arc(headX+27,headY-48,5,0,Math.PI*2);ctx.fill();
  }else{
    ctx.strokeStyle='#d8f5ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(headX,headY,headR+4,Math.PI*1.03,Math.PI*1.97);ctx.stroke();
  }
  // Brilho da viseira.
  ctx.strokeStyle='#d9f8ff99';ctx.lineWidth=2;ctx.beginPath();ctx.arc(headX-3,headY-3,headR-5,Math.PI*1.12,Math.PI*1.55);ctx.stroke();
  ctx.restore();
}
function drawGame(){
  if(!ctx)return;const level=LEVELS[state.levelIndex];const camera=state.camera;
  drawBackground(level,camera);drawGround(level,camera);drawHazards(level,camera);drawStars(level,camera);drawPortal(level,camera);drawPlayer(level,camera);
  // Pequena faixa de informação da missão no cenário.
  ctx.fillStyle='#ffffffb8';ctx.font='700 11px Nunito';ctx.textAlign='left';ctx.fillText(level.short.toUpperCase(),20,26);
  ctx.fillStyle='#ffffff45';ctx.fillRect(20,35,145,3);ctx.fillStyle=THEMES[level.theme].accent;ctx.fillRect(20,35,145*(state.player.x/level.length),3);
}
function gameLoop(timestamp){
  if(!state.lastTime)state.lastTime=timestamp;const dt=Math.min((timestamp-state.lastTime)/1000,.032);state.lastTime=timestamp;
  updateGame(dt);
  if($('#game-screen').classList.contains('active'))drawGame();
  requestAnimationFrame(gameLoop);
}

let audioContext=null;
function soundTone(frequency,duration,type='sine'){
  if(!state.sound)return;
  try{
    audioContext=audioContext||new (window.AudioContext||window.webkitAudioContext)();
    if(audioContext.state==='suspended')audioContext.resume();
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type=type;osc.frequency.value=frequency;gain.gain.setValueAtTime(.045,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+duration);
  }catch(error){/* Som é opcional; o jogo continua sem áudio. */}
}

// Navegação do menu.
$('#play-button').addEventListener('click',()=>startLevel(state.unlocked));
$('#levels-button').addEventListener('click',()=>setScreen('levels-screen'));
$('#customize-button').addEventListener('click',()=>setScreen('customize-screen'));
$('#howto-button').addEventListener('click',()=>setScreen('howto-screen'));
$('#files-button').addEventListener('click',()=>setScreen('files-screen'));
$('#howto-play-button').addEventListener('click',()=>startLevel(state.unlocked));
$('#save-custom-button').addEventListener('click',()=>{saveSettings();showToastFromMenu('Personalização salva!');setScreen('menu-screen');});
$('#game-menu-button').addEventListener('click',pauseGame);
$('#sound-toggle').addEventListener('click',()=>{state.sound=!state.sound;localStorage.setItem('gatinhoCosmicoSom',state.sound?'on':'off');updateSoundButton();if(state.sound)soundTone(650,.07);});
$('#brand-home').addEventListener('click',(event)=>{event.preventDefault();if($('#game-screen').classList.contains('active'))pauseGame();else setScreen('menu-screen');});
$$('[data-back]').forEach(button=>button.addEventListener('click',()=>setScreen(button.dataset.back)));
function showToastFromMenu(text){const button=$('#save-custom-button');const old=button.textContent;button.textContent='✓ SALVO!';setTimeout(()=>{button.textContent=old;},1100);}
function updateSoundButton(){ $('#sound-toggle').innerHTML=state.sound?'♫ <span>Som: ligado</span>':'♫ <span>Som: desligado</span>'; }

// Seleção dos personagens e das naves.
$('#cat-choices').addEventListener('click',event=>{const card=event.target.closest('[data-cat]');if(!card)return;const id=card.dataset.cat.trim();if(CAT_OPTIONS[id]){state.cat=id;renderCustomization();}});
$('#ship-choices').addEventListener('click',event=>{const card=event.target.closest('[data-ship]');if(!card)return;const id=card.dataset.ship;if(SHIP_OPTIONS[id]){state.ship=id;renderCustomization();}});

// Teclado: setas, WASD e espaço.
window.addEventListener('keydown',event=>{
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(event.key))event.preventDefault();
  if(event.key==='Escape'||event.key==='p'||event.key==='P'){if($('#game-screen').classList.contains('active'))pauseGame();return;}
  if(!$('#game-screen').classList.contains('active')||state.paused)return;
  if(event.key==='ArrowLeft'||event.key==='a'||event.key==='A')state.keys.left=true;
  if(event.key==='ArrowRight'||event.key==='d'||event.key==='D')state.keys.right=true;
  if(event.key==='ArrowDown'||event.key==='s'||event.key==='S')state.keys.down=true;
  if((event.key==='ArrowUp'||event.key==='w'||event.key==='W'||event.key===' ')&&!event.repeat)state.jumpQueued=true;
});
window.addEventListener('keyup',event=>{
  if(event.key==='ArrowLeft'||event.key==='a'||event.key==='A')state.keys.left=false;
  if(event.key==='ArrowRight'||event.key==='d'||event.key==='D')state.keys.right=false;
  if(event.key==='ArrowDown'||event.key==='s'||event.key==='S')state.keys.down=false;
});
window.addEventListener('blur',clearKeys);

// Botões de toque: funcionam com dedo ou mouse.
$$('[data-control]').forEach(button=>{
  const action=button.dataset.control;
  const press=(event)=>{event.preventDefault();if(!$('#game-screen').classList.contains('active')||state.paused)return;button.classList.add('pressed');if(action==='jump')state.jumpQueued=true;else state.keys[action]=true;};
  const release=(event)=>{event.preventDefault();button.classList.remove('pressed');if(action!=='jump')state.keys[action]=false;};
  button.addEventListener('pointerdown',press);button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('pointerleave',release);
});

// Início e primeira renderização.
loadSavedSettings();renderCustomization();renderLevelCards();updateSoundButton();requestAnimationFrame(gameLoop);
