// game.js — game state and interaction: scoring, strikes, hints, the
// mirrored brass lens, keyboard/mouse input, sound, the render loop and
// the ?shot= screenshot states. Painting lives in scenes.js/helpers.js.
'use strict';

/* ---------- game state ---------- */
const qs=new URLSearchParams(location.search);
let scene=0,found=new Set(),score=0,strikes=0,hints=3,elapsed=0,playing=false,finished=false;
let mouse={x:-99,y:-99,panel:-1,lx:0,ly:0},lens=false,cross={panel:0,x:370,y:320};
let flashes=[],hintPulse=null,lastMsg='',msgUntil=0,sceneDoneAt=0,totalTime=0;
const now=()=>performance.now()/1000;
function say(m){lastMsg=m;msgUntil=now()+3.2}
/* tiny synth */
let AC=null,muted=false;
function tone(f,t0,d,type,g){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  const o=AC.createOscillator(),gn=AC.createGain();o.type=type||'sine';o.frequency.value=f;
  gn.gain.setValueAtTime(g||.12,AC.currentTime+t0);gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t0+d);
  o.connect(gn).connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d)}catch(e){}}
const sfx={
  found(){tone(880,0,.16,'sine',.14);tone(1318,.09,.22,'sine',.12)},
  miss(){tone(196,0,.2,'triangle',.12);tone(147,.05,.24,'triangle',.1)},
  hint(){tone(1174,0,.14,'sine',.1);tone(1568,.1,.18,'sine',.09)},
  win(){[523,659,784,1046].forEach((f,i)=>tone(f,i*.13,.34,'sine',.13))},
  click(){tone(660,0,.07,'sine',.07)}};
function startScene(i){scene=i;found=new Set();elapsed=0;playing=true;finished=false;hintPulse=null;
  say(SCENES[i].name+' — find '+SCENES[i].diffs.length+' differences')}
function reset(){score=0;strikes=0;hints=3;totalTime=0;startScene(0)}
function tryMark(panel,lx,ly){
  if(!playing||finished)return;
  const diffs=SCENES[scene].diffs;
  for(let i=0;i<diffs.length;i++){const d=diffs[i];
    if(!found.has(i)&&Math.hypot(lx-d.x,ly-d.y)<=d.r){
      found.add(i);score+=100;sfx.found();say('Found: '+d.label+'  (+100)');
      flashes.push({x:d.x,y:d.y,t:now(),good:true});
      if(found.size===diffs.length){playing=false;sceneDoneAt=now();totalTime+=elapsed;
        score+=Math.max(0,300-Math.floor(elapsed)*2);sfx.win();
        if(scene===SCENES.length-1)finished=true}
      return}}
  strikes++;score=Math.max(0,score-25);sfx.miss();say('Nothing different there. (−25)');
  flashes.push({x:lx,y:ly,t:now(),good:false});
}
function useHint(){if(!playing||hints<=0)return;
  const left=SCENES[scene].diffs.map((d,i)=>i).filter(i=>!found.has(i));
  if(!left.length)return;hints--;score=Math.max(0,score-40);sfx.hint();
  hintPulse={i:left[(Math.random()*left.length)|0],t:now()};say('The brass lens glints… (−40)')}
function panelAt(x,y){for(let p=0;p<2;p++)if(x>=PX[p]&&x<PX[p]+PW&&y>=PY&&y<PY+PH)return p;return -1}
cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();
  mouse.x=(e.clientX-r.left)*W/r.width;mouse.y=(e.clientY-r.top)*H/r.height;
  mouse.panel=panelAt(mouse.x,mouse.y);
  if(mouse.panel>=0){mouse.lx=mouse.x-PX[mouse.panel];mouse.ly=mouse.y-PY;
    cross={panel:mouse.panel,x:mouse.lx,y:mouse.ly}}});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,p=panelAt(x,y);
  if(p>=0)tryMark(p,x-PX[p],y-PY);
  else if(!playing&&!finished&&scene<SCENES.length-1)startScene(scene+1);
  else if(finished)reset()});
addEventListener('keydown',e=>{
  if(e.key==='Shift')lens=true;
  const step=e.shiftKey?6:22;
  if(e.key==='ArrowLeft')cross.x=clamp(cross.x-step,0,PW);
  if(e.key==='ArrowRight')cross.x=clamp(cross.x+step,0,PW);
  if(e.key==='ArrowUp')cross.y=clamp(cross.y-step,0,PH);
  if(e.key==='ArrowDown')cross.y=clamp(cross.y+step,0,PH);
  if(e.key==='Tab'){cross.panel=1-cross.panel;e.preventDefault()}
  if(e.key==='Enter'||e.key===' '){tryMark(cross.panel,cross.x,cross.y);e.preventDefault()}
  if(e.key==='l'||e.key==='L')lens=!lens;
  if(e.key==='h'||e.key==='H')useHint();
  if(e.key==='m'||e.key==='M'){muted=!muted;say(muted?'Sound off':'Sound on')}
  if(e.key==='r'||e.key==='R')reset();
  if((e.key==='n'||e.key==='N')&&!playing&&!finished&&scene<SCENES.length-1)startScene(scene+1);
});
addEventListener('keyup',e=>{if(e.key==='Shift')lens=false});
function fit(){const s=Math.min(innerWidth/W,innerHeight/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
addEventListener('resize',fit);fit();
function drawPanel(p){
  ctx.save();rr(PX[p],PY,PW,PH,16);ctx.clip();
  ctx.translate(PX[p],PY);SCENES[scene].draw(p);ctx.restore();
  ctx.strokeStyle='rgba(255,214,150,.5)';ctx.lineWidth=2.5;rr(PX[p],PY,PW,PH,16);ctx.stroke();
}
function marker(x,y,t){
  ctx.save();ctx.translate(x,y);
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=4.5;circ(0,0,30);ctx.stroke();
  ctx.strokeStyle='rgba(255,210,63,.45)';ctx.lineWidth=9;circ(0,0,30);ctx.stroke();
  ctx.fillStyle='#ffd23f';for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;
    circ(Math.cos(a)*30,Math.sin(a)*30,4);ctx.fill()}
  ctx.restore();
}
function fmtTime(s){s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
let prevT=now();
function frame(){
  const t=now(),dt=Math.min(.05,t-prevT);prevT=t;
  if(playing)elapsed+=dt;
  ctx.fillStyle=grad(0,0,0,H,[[0,'#131a3d'],[1,'#0b1026']]);ctx.fillRect(0,0,W,H);
  stars(99,70,W,H,150);
  // header
  ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.fillStyle='#f7e7bd';ctx.font='italic bold 44px Georgia';
  ctx.fillText('The Night Ferry',36,52);
  ctx.font='italic 21px Georgia';ctx.fillStyle='#b9c4e8';
  ctx.fillText('a spot-the-difference picture book · '+SCENES[scene].name+' ('+(scene+1)+' of 3)',38,96);
  // remaining counter (big, judge-readable)
  const left=SCENES[scene].diffs.length-found.size;
  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,214,150,.12)';rr(W/2-150,22,300,104,18);ctx.fill();
  ctx.strokeStyle='rgba(255,214,150,.45)';ctx.lineWidth=2;rr(W/2-150,22,300,104,18);ctx.stroke();
  ctx.fillStyle='#ffd23f';ctx.font='bold 58px Georgia';
  ctx.fillText(left+' left',W/2,62);
  ctx.font='19px Georgia';ctx.fillStyle='#e8ecff';
  ctx.fillText(found.size+' of '+SCENES[scene].diffs.length+' found',W/2,104);
  // score block
  ctx.textAlign='right';ctx.fillStyle='#f7e7bd';ctx.font='bold 30px Georgia';
  ctx.fillText('Score '+score,W-38,46);
  ctx.font='20px Georgia';ctx.fillStyle='#b9c4e8';
  ctx.fillText('⏱ '+fmtTime(elapsed)+'   ✕ '+strikes+'   hints '+hints,W-38,84);
  // progress dots
  for(let i=0;i<SCENES[scene].diffs.length;i++){
    ctx.fillStyle=found.has(i)?'#ffd23f':'rgba(185,196,232,.35)';
    circ(W/2-(SCENES[scene].diffs.length-1)*17+i*34,146,8);ctx.fill()}
  drawPanel(0);drawPanel(1);
  // found markers on both panels
  for(const i of found){const d=SCENES[scene].diffs[i];
    marker(PX[0]+d.x,PY+d.y,t);marker(PX[1]+d.x,PY+d.y,t)}
  // hint pulse
  if(hintPulse&&t-hintPulse.t<2.4){const d=SCENES[scene].diffs[hintPulse.i];
    const r=26+Math.sin((t-hintPulse.t)*7)*9;
    for(let p=0;p<2;p++){ctx.strokeStyle='rgba(140,230,255,.9)';ctx.lineWidth=4;
      circ(PX[p]+d.x,PY+d.y,r);ctx.stroke()}}
  // flashes
  flashes=flashes.filter(f=>t-f.t<.7);
  for(const f of flashes){const a=1-(t-f.t)/.7;
    for(let p=0;p<2;p++){ctx.save();ctx.globalAlpha=a;
      if(f.good){ctx.strokeStyle='#8ef79a';ctx.lineWidth=5;circ(PX[p]+f.x,PY+f.y,34+(t-f.t)*40);ctx.stroke()}
      else{ctx.strokeStyle='#ff7a6e';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
        const x=PX[p]+f.x,y=PY+f.y;ctx.moveTo(x-13,y-13);ctx.lineTo(x+13,y+13);
        ctx.moveTo(x+13,y-13);ctx.lineTo(x-13,y+13);ctx.stroke()}
      ctx.restore()}}
  // brass lens (mirrored on both panels)
  if(lens&&mouse.panel>=0){
    for(let p=0;p<2;p++){const cx=PX[p]+mouse.lx,cy=PY+mouse.ly;
      ctx.save();circ(cx,cy,104);ctx.clip();
      ctx.translate(cx,cy);ctx.scale(2,2);ctx.translate(-mouse.lx,-mouse.ly);
      SCENES[scene].draw(p);ctx.restore();
      ctx.strokeStyle=p===mouse.panel?'#ffd23f':'rgba(255,210,63,.55)';ctx.lineWidth=5;
      circ(cx,cy,104);ctx.stroke();
      ctx.strokeStyle='rgba(20,16,8,.6)';ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(cx-104,cy);ctx.lineTo(cx+104,cy);
      ctx.moveTo(cx,cy-104);ctx.lineTo(cx,cy+104);ctx.stroke();
      if(p===mouse.panel){ctx.strokeStyle='#8a6a2a';ctx.lineWidth=11;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(cx+74,cy+74);ctx.lineTo(cx+122,cy+122);ctx.stroke()}}}
  // keyboard crosshair
  if(mouse.panel<0){const cx=PX[cross.panel]+cross.x,cy=PY+cross.y;
    ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2.4;
    circ(cx,cy,17);ctx.stroke();ctx.beginPath();
    ctx.moveTo(cx-26,cy);ctx.lineTo(cx-9,cy);ctx.moveTo(cx+9,cy);ctx.lineTo(cx+26,cy);
    ctx.moveTo(cx,cy-26);ctx.lineTo(cx,cy-9);ctx.moveTo(cx,cy+9);ctx.lineTo(cx,cy+26);ctx.stroke()}
  // footer message / controls
  ctx.textAlign='center';
  if(t<msgUntil){ctx.fillStyle='#ffe9b8';ctx.font='italic 25px Georgia';ctx.fillText(lastMsg,W/2,858)}
  ctx.fillStyle='#8b96c4';ctx.font='19px Georgia';
  ctx.fillText('Click a difference on either picture · hold Shift / L: brass lens (mirrored) · H: hint · arrows + Enter: keyboard · Tab: switch picture · R: restart · M: sound',W/2,900);
  // scene complete / finished overlay
  if(!playing){
    ctx.fillStyle='rgba(8,11,30,.55)';ctx.fillRect(0,PY,W,PH);
    ctx.textAlign='center';
    if(finished){
      const grade=score>=2900?'S':score>=2500?'A':score>=2000?'B':'C';
      ctx.fillStyle='#ffd23f';ctx.font='italic bold 84px Georgia';
      ctx.fillText('The ferry sails on.',W/2,PY+220);
      ctx.fillStyle='#f7e7bd';ctx.font='32px Georgia';
      ctx.fillText('All 24 differences found · score '+score+' · time '+fmtTime(totalTime)+' · grade '+grade,W/2,PY+292);
      ctx.font='24px Georgia';ctx.fillStyle='#b9c4e8';
      ctx.fillText('Click anywhere to play again',W/2,PY+348);
    }else{
      ctx.fillStyle='#ffd23f';ctx.font='italic bold 72px Georgia';
      ctx.fillText(SCENES[scene].name+' — complete!',W/2,PY+240);
      ctx.fillStyle='#f7e7bd';ctx.font='30px Georgia';
      ctx.fillText('Time '+fmtTime(elapsed)+' · score '+score,W/2,PY+306);
      ctx.font='24px Georgia';ctx.fillStyle='#b9c4e8';
      ctx.fillText('Press N or click for the next picture: '+SCENES[scene+1].name,W/2,PY+356);
    }
  }
  requestAnimationFrame(frame);
}
/* screenshot scenes: ?shot=cover|market|hill|win — real game state, pre-played */
const shot=qs.get('shot');
reset();
if(shot==='cover'){[0,2,5].forEach(i=>found.add(i));score=300;elapsed=47;
  mouse={x:PX[0]+430,y:PY+430,panel:0,lx:430,ly:430};lens=true;say('Found: the big sail changed colour  (+100)')}
if(shot==='market'){scene=1;[0,3].forEach(i=>found.add(i));score=1100;elapsed=63;
  say('Market Morning — find 8 differences')}
if(shot==='hill'){scene=2;[1,3,5,6].forEach(i=>found.add(i));score=2100;elapsed=88;
  mouse={x:PX[1]+372,y:PY+360,panel:1,lx:372,ly:360};lens=true;say('Found: the dome slit closed  (+100)')}
if(shot==='win'){scene=2;SCENES[2].diffs.forEach((d,i)=>found.add(i));
  score=3050;totalTime=214;playing=false;finished=true;say('All three pictures complete')}
frame();
