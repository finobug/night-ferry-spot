// scenes.js — the three hand-drawn pictures and their difference tables.
// Each draw(v) paints variant 0 (original) or 1 (altered); SCENES pairs a
// painter with its 8 clickable differences (position, radius, label).
'use strict';

/* ---------- Scene 1: Harbor at Dusk ---------- */
function drawHarbor(v){ // v: 0 original, 1 altered
  ctx.fillStyle=grad(0,0,0,PH,[[0,'#1b2350'],[.42,'#4a3a6e'],[.62,'#c96f4a'],[.72,'#e89a5a'],[.74,'#2a3a6e'],[1,'#141f42']]);
  ctx.fillRect(0,0,PW,PH);
  stars(11,90,PW,PH,300);
  // moon (diff 1: full vs crescent)
  glow(622,92,86,'#ffe9b8',.5);ctx.fillStyle='#f7e7bd';circ(622,92,34);ctx.fill();
  ctx.fillStyle='rgba(214,188,140,.5)';circ(610,82,6);ctx.fill();circ(634,104,4.5);ctx.fill();circ(618,108,3.4);ctx.fill();
  if(v===1){ctx.fillStyle='#232a58';circ(604,84,30);ctx.fill()}
  // distant headland + lighthouse (diff 2: beam)
  ctx.fillStyle='#232a52';poly([0,452,120,404,300,438,430,452,430,486,0,486]);ctx.fill();
  ctx.fillStyle='#f2e8d5';poly([96,404,112,404,108,330,100,330]);ctx.fill();
  ctx.fillStyle='#c94f43';ctx.fillRect(98.5,352,11,14);if(v===0)ctx.fillRect(100,380,9,12);
  ctx.fillStyle='#1c2347';ctx.fillRect(97,318,14,13);poly([94,318,114,318,104,306]);ctx.fill();
  glow(104,324,30,'#ffd98f',.8);ctx.fillStyle='#ffe9b8';circ(104,324,5);ctx.fill();
  if(v===0){ctx.save();ctx.globalAlpha=.34;const g=ctx.createLinearGradient(104,324,470,392);
    g.addColorStop(0,'#ffe9b8');g.addColorStop(1,'rgba(255,233,184,0)');ctx.fillStyle=g;
    poly([104,318,470,362,470,424,104,332]);ctx.fill();ctx.restore()}
  // sea shimmer
  const R=rng(7);ctx.save();
  for(let i=0;i<130;i++){const y=486+R()*140,x=R()*PW,l=8+R()*34;
    ctx.globalAlpha=.10+R()*.30;ctx.fillStyle=R()<.3?'#ffca7a':'#9db8e8';ctx.fillRect(x,y,l,2)}
  ctx.restore();
  glow(622,520,120,'#ffca7a',.16);
  // ferry boat (diff 3: sail colour)
  ctx.save();ctx.translate(430,512);
  ctx.fillStyle='#1c2347';poly([-118,26,118,26,88,58,-84,58]);ctx.fill();
  ctx.fillStyle='#c94f43';ctx.fillRect(-118,20,236,8);
  ctx.fillStyle='#f2e8d5';ctx.fillRect(-52,-16,104,38);
  for(let i=0;i<4;i++)windowLit(-42+i*26,-6,15,15,true);
  ctx.strokeStyle='#141a2e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,22);ctx.lineTo(0,-128);ctx.stroke();
  ctx.fillStyle=v===0?'#e4572e':'#1f9e8f';poly([4,-126,4,-24,86,-24]);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.25)';poly([4,-126,4,-24,34,-24]);ctx.fill();
  ctx.fillStyle='#f7e7bd';poly([-4,-118,-4,-30,-58,-30]);ctx.fill();
  ctx.fillStyle='#ffd23f';poly([0,-128,26,-120,0,-112]);ctx.fill();
  ctx.restore();
  // rowboat (diff 4: extra gull above it handled below) + barrels on dock
  ctx.save();ctx.translate(150,556);ctx.fillStyle='#27305e';poly([-64,0,64,0,44,24,-44,24]);ctx.fill();
  ctx.fillStyle='#c94f43';ctx.fillRect(-64,-4,128,6);ctx.restore();
  // dock foreground
  ctx.fillStyle='#191f3d';ctx.fillRect(0,584,PW,56);
  ctx.fillStyle='#232a52';for(let x=6;x<PW;x+=46)ctx.fillRect(x,584,40,7);
  for(const x of[60,300,560,690]){ctx.fillStyle='#141a2e';ctx.fillRect(x,560,10,34)}
  lampPost(66,584,1,true);lampPost(676,584,1,v===0); // diff 5: right lamp lit vs dark
  // crates, barrels, coiled rope
  ctx.fillStyle='#6e4a2f';ctx.fillRect(196,540,46,44);ctx.fillRect(206,502,38,38);
  ctx.strokeStyle='#4c3018';ctx.lineWidth=3;ctx.strokeRect(196,540,46,44);ctx.strokeRect(206,502,38,38);
  ctx.beginPath();ctx.moveTo(196,540);ctx.lineTo(242,584);ctx.moveTo(242,540);ctx.lineTo(196,584);ctx.stroke();
  ctx.fillStyle='#7a4a34';ell(520,562,20,24);ctx.fill();ctx.fillStyle='#5d3826';ctx.fillRect(500,548,40,5);ctx.fillRect(500,572,40,5);
  ctx.strokeStyle='#c9a86a';ctx.lineWidth=5;circ(596,574,17);ctx.stroke();circ(596,574,9);ctx.stroke();
  // sign (diff 6: FERRY vs FERY)
  ctx.fillStyle='#141a2e';ctx.fillRect(330,492,7,92);
  ctx.fillStyle='#f2e8d5';rr(282,448,104,44,7);ctx.fill();ctx.strokeStyle='#c94f43';ctx.lineWidth=3;rr(282,448,104,44,7);ctx.stroke();
  ctx.fillStyle='#1c2347';ctx.font='bold 27px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(v===0?'FERRY':'FERY',334,471);
  // cat on crates (diff 7: present vs absent)
  if(v===0)cat(224,492,1.05,'#10162c');
  // gulls (diff 8: three vs four)
  bird(210,150,1.1,'#e8ecff');bird(268,118,.85,'#e8ecff');bird(480,96,1,'#e8ecff');
  if(v===1)bird(540,150,.8,'#e8ecff');
  // houses on shore right
  const houses=[[560,470,'#2c3468'],[626,458,'#333c74'],[688,474,'#2c3468']];
  for(const[hx,hy,hc]of houses){ctx.fillStyle=hc;ctx.fillRect(hx,hy,48,42);
    ctx.fillStyle='#1c2347';poly([hx-5,hy,hx+53,hy,hx+24,hy-24]);ctx.fill();
    windowLit(hx+8,hy+12,11,13,true);windowLit(hx+29,hy+12,11,13,true)}
}
/* ---------- Scene 2: Market Morning ---------- */
function stall(x,y,awning,fruit){ctx.fillStyle='#5d4030';ctx.fillRect(x,y,150,86);
  ctx.fillStyle='#6e4a2f';ctx.fillRect(x-6,y-8,162,14);
  for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#f2e8d5':awning;poly([x-14+i*36,y-8,x+22+i*36,y-8,x+12+i*36,y-52,x-4+i*36,y-52]);ctx.fill()}
  ctx.strokeStyle='#3a2a1e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+2,y-8);ctx.lineTo(x+2,y+86);ctx.moveTo(x+148,y-8);ctx.lineTo(x+148,y+86);ctx.stroke();
  const R=rng(x);for(let cx=0;cx<3;cx++){ctx.fillStyle='#7a5a38';ctx.fillRect(x+10+cx*46,y+34,40,30);
    for(let i=0;i<7;i++){ctx.fillStyle=fruit[(R()*fruit.length)|0];circ(x+17+cx*46+R()*26,y+30+R()*10,7);ctx.fill()}}}
function drawMarket(v){
  ctx.fillStyle=grad(0,0,0,PH,[[0,'#8ec9e8'],[.5,'#cdeaf2'],[.72,'#f7e3b8'],[.74,'#d9b98a'],[1,'#b98d5f']]);
  ctx.fillRect(0,0,PW,PH);
  glow(96,84,90,'#fff3c4',.85);ctx.fillStyle='#fff0b0';circ(96,84,36);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)';
  for(const[cx,cy,s]of[[300,80,1],[560,60,.8],[660,120,.65]]){
    ell(cx,cy,52*s,18*s);ctx.fill();ell(cx+34*s,cy+6*s,38*s,14*s);ctx.fill();ell(cx-36*s,cy+7*s,34*s,13*s);ctx.fill()}
  // clock tower (diff 1: time 9:00 vs 3:00)
  ctx.fillStyle='#e8d9bd';ctx.fillRect(628,150,72,330);ctx.fillStyle='#c94f43';poly([618,150,710,150,664,84]);ctx.fill();
  ctx.fillStyle='#f7f2e2';circ(664,206,30);ctx.fill();ctx.strokeStyle='#5d4030';ctx.lineWidth=4;circ(664,206,30);ctx.stroke();
  ctx.strokeStyle='#3a2a1e';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(664,206);ctx.lineTo(664,186);ctx.moveTo(664,206);
  if(v===0)ctx.lineTo(644,206);else ctx.lineTo(684,206);ctx.stroke();
  windowLit(652,286,24,34,true);windowLit(652,372,24,34,false);
  // buildings behind stalls
  const blds=[[16,238,150,242,'#f0c8a0'],[176,206,140,274,'#e8a8a0'],[326,228,150,252,'#f2dcb0'],[486,216,132,264,'#b8d0b0']];
  for(const[bx,by,bw,bh,bc]of blds){ctx.fillStyle=bc;ctx.fillRect(bx,by,bw,bh);
    ctx.fillStyle='#8a4a3a';poly([bx-6,by,bx+bw+6,by,bx+bw-16,by-30,bx+16,by-30]);ctx.fill();
    for(let r2=0;r2<3;r2++)for(let c2=0;c2<3;c2++)windowLit(bx+16+c2*(bw-44)/2,by+26+r2*64,24,32,(r2+c2)%2===0)}
  // bunting (diff 2: one flag colour)
  ctx.strokeStyle='rgba(58,42,30,.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,150);
  ctx.quadraticCurveTo(370,216,740,140);ctx.stroke();
  const flagCols=['#e4572e','#ffd23f','#1f9e8f','#4a7fc9','#e87aa0'];
  for(let i=0;i<15;i++){const t=i/14,x=lerp(8,732,t),y=150+Math.sin(t*Math.PI)*52-t*10;
    ctx.fillStyle=(v===1&&i===7)?'#7a4ac9':flagCols[i%5];poly([x-11,y,x+11,y,x,y+26]);ctx.fill()}
  // stalls (diff 3: middle awning stripes colour)
  stall(36,394,'#c94f43',['#e4572e','#ffd23f','#c94f43']);
  stall(296,394,v===0?'#1f9e8f':'#e8a13a',['#7ac74f','#a8d86e','#4a9e4f']);
  stall(536,394,'#4a7fc9',['#8a4ac9','#e87aa0','#c94f8a']);
  // cobblestones
  const R=rng(21);ctx.save();for(let i=0;i<90;i++){ctx.globalAlpha=.14+R()*.2;ctx.fillStyle='#8a6a44';
    ell(R()*PW,492+R()*140,16+R()*22,6+R()*5);ctx.fill()}ctx.restore();
  // bicycle (diff 4: basket flowers present/absent)
  ctx.save();ctx.translate(150,548);ctx.strokeStyle='#2c3a5e';ctx.lineWidth=5;
  circ(-52,34,34);ctx.stroke();circ(58,34,34);ctx.stroke();
  ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-52,34);ctx.lineTo(-6,-16);ctx.lineTo(44,-14);ctx.lineTo(58,34);
  ctx.lineTo(2,34);ctx.lineTo(-6,-16);ctx.moveTo(44,-14);ctx.lineTo(52,-34);ctx.moveTo(38,-38);ctx.lineTo(64,-36);ctx.stroke();
  ctx.fillStyle='#5d4030';ctx.fillRect(-22,-24,30,7);
  if(v===0){ctx.fillStyle='#7a5a38';poly([52,-30,88,-30,80,-2,58,-2]);ctx.fill();
    for(const[fx,fy,fc]of[[60,-38,'#e87aa0'],[72,-44,'#ffd23f'],[82,-36,'#e4572e']]){
      ctx.fillStyle=fc;circ(fx,fy,8);ctx.fill();ctx.fillStyle='#fff3c4';circ(fx,fy,3);ctx.fill()}}
  ctx.restore();
  // dog (diff 5: present/absent) + cat on stall roof (diff 6)
  if(v===0){ctx.save();ctx.translate(452,566);ctx.fillStyle='#a8723f';ell(0,0,30,16);ctx.fill();
    circ(30,-14,14);ctx.fill();poly([20,-24,26,-40,32,-24]);ctx.fill();
    ctx.fillStyle='#8a5a2e';ell(38,-8,10,7);ctx.fill();
    ctx.strokeStyle='#a8723f';ctx.lineWidth=6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-28,-6);ctx.quadraticCurveTo(-46,-24,-40,-38);ctx.stroke();
    ctx.lineWidth=7;for(const lx of[-20,-8,14,24]){ctx.beginPath();ctx.moveTo(lx,12);ctx.lineTo(lx,34);ctx.stroke()}
    ctx.fillStyle='#c94f43';ctx.fillRect(16,-22,16,7);ctx.restore()}
  if(v===1)cat(368,336,1,'#3a3a44');
  // balloons (diff 7: three vs two)
  const balloons=v===0?[[96,300,'#e4572e'],[126,272,'#ffd23f'],[70,266,'#4a7fc9']]:[[96,300,'#e4572e'],[70,266,'#4a7fc9']];
  for(const[bx,by,bc]of balloons){ctx.strokeStyle='rgba(58,42,30,.6)';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(bx,by+34);ctx.quadraticCurveTo(bx+8,by+70,108,428);ctx.stroke();
    ctx.fillStyle=bc;ell(bx,by,24,30);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ell(bx-8,by-11,7,11);ctx.fill()}
  // lamp + sign (diff 8: OPEN vs CLOSED-ish "OPEN!" star)
  lampPost(712,584,.95,false);
  ctx.fillStyle='#f7f2e2';rr(560,508,96,40,7);ctx.fill();ctx.strokeStyle='#5d4030';ctx.lineWidth=3;rr(560,508,96,40,7);ctx.stroke();
  ctx.fillStyle='#5d4030';ctx.font='bold 24px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(v===0?'OPEN':'OPEN ★',608,529);
}

/* ---------- Scene 3: Observatory Hill ---------- */
function drawHill(v){
  ctx.fillStyle=grad(0,0,0,PH,[[0,'#0d1433'],[.55,'#27356e'],[.78,'#4a4a86'],[1,'#1a2447']]);
  ctx.fillRect(0,0,PW,PH);
  stars(31,170,PW,PH,430);
  // constellation (diff 1: extra star + line)
  const cons=[[120,110],[196,76],[262,128],[330,92],[398,150]];
  ctx.strokeStyle='rgba(180,205,255,.55)';ctx.lineWidth=2;ctx.beginPath();
  cons.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  if(v===1){ctx.beginPath();ctx.moveTo(398,150);ctx.lineTo(470,104);ctx.stroke()}
  for(const[px,py]of cons){glow(px,py,20,'#cfe0ff',.7);ctx.fillStyle='#fff';circ(px,py,3.4);ctx.fill()}
  if(v===1){glow(470,104,20,'#cfe0ff',.7);ctx.fillStyle='#fff';circ(470,104,3.4);ctx.fill()}
  // shooting star (diff 2)
  if(v===0){const g=ctx.createLinearGradient(560,70,660,130);g.addColorStop(0,'rgba(255,255,255,0)');
    g.addColorStop(1,'#fff');ctx.strokeStyle=g;ctx.lineWidth=3.4;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(560,70);ctx.lineTo(656,128);ctx.stroke();
    glow(656,128,26,'#fff',.9);ctx.fillStyle='#fff';circ(656,128,3.6);ctx.fill()}
  // moon small
  glow(676,84,60,'#e8ecff',.45);ctx.fillStyle='#eef1ff';circ(676,84,24);ctx.fill();
  ctx.fillStyle='#1a2350';circ(664,76,21);ctx.fill();
  // hills
  ctx.fillStyle='#1e2c52';poly([0,470,180,398,420,448,620,404,740,440,740,640,0,640]);ctx.fill();
  ctx.fillStyle='#16224a';poly([0,540,220,478,480,522,740,486,740,640,0,640]);ctx.fill();
  // pines (diff 3: one extra pine right)
  pine(60,520,1.5,'#14301f','#1c4229');pine(118,548,1.15,'#14301f','#1c4229');
  pine(660,540,1.35,'#14301f','#1c4229');pine(706,566,1,'#14301f','#1c4229');
  if(v===1)pine(606,562,1.05,'#14301f','#1c4229');
  pine(196,574,.9,'#10281a','#173a24');
  // observatory (diff 4: dome slit open/closed, diff 5: telescope angle)
  ctx.fillStyle='#39477e';ctx.fillRect(288,398,168,128);
  ctx.fillStyle='#2c3866';ctx.fillRect(288,398,168,16);
  ctx.fillStyle='#8fa3d9';ctx.beginPath();ctx.arc(372,398,86,Math.PI,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(44,56,102,.55)';ctx.lineWidth=3;
  for(const a of[.18,.36,.64,.82]){ctx.beginPath();ctx.arc(372,398,86,Math.PI*(1+a*.5),Math.PI*(1+a*.5));ctx.stroke();
    ctx.beginPath();ctx.moveTo(372+Math.cos(Math.PI+Math.PI*a)*86,398+Math.sin(Math.PI+Math.PI*a)*86);
    ctx.quadraticCurveTo(372+Math.cos(Math.PI+Math.PI*a)*40,398-58,372,312);ctx.stroke()}
  ctx.beginPath();ctx.arc(372,398,60,Math.PI,0);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.20)';ctx.beginPath();ctx.arc(340,368,44,Math.PI,Math.PI*1.5);ctx.lineTo(340,368);ctx.closePath();ctx.fill();
  if(v===0){ctx.fillStyle='#0d1433';poly([356,398,388,398,396,318,372,312]);ctx.fill();
    ctx.save();ctx.translate(372,368);ctx.rotate(-.62);ctx.fillStyle='#c9d4f2';ctx.fillRect(-11,-86,22,96);
    ctx.fillStyle='#e4572e';ctx.fillRect(-13,-92,26,12);ctx.restore()}
  else{ctx.strokeStyle='#5a6cae';ctx.lineWidth=4;ctx.beginPath();ctx.arc(372,398,86,Math.PI*1.32,Math.PI*1.68);ctx.stroke()}
  windowLit(316,448,26,34,true);windowLit(402,448,26,34,v===0); // diff 6: right window
  ctx.fillStyle='#1c2650';rr(356,466,34,60,14);ctx.fill();
  glow(373,452,26,'#ffca7a',.7);ctx.fillStyle='#ffd98f';circ(373,452,5);ctx.fill();
  // tent + campfire (diff 7: fire lit vs embers)
  ctx.fillStyle='#c96f4a';poly([96,600,196,600,146,516]);ctx.fill();
  ctx.fillStyle='#a8542f';poly([146,516,196,600,146,600]);ctx.fill();
  ctx.fillStyle='#3a2415';poly([128,600,164,600,146,552]);ctx.fill();
  glow(146,584,20,'#ffca7a',.65);
  if(v===0){ctx.strokeStyle='#241a12';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(146,516);ctx.lineTo(146,492);ctx.stroke();ctx.fillStyle='#ffd23f';poly([146,492,170,498,146,505]);ctx.fill()}
  if(v===0){glow(252,592,58,'#ff9a4a',.75);
    for(const[fx,fy,fr,fc]of[[252,578,17,'#e4572e'],[244,586,12,'#f28c28'],[260,586,11,'#ffd23f'],[252,592,8,'#fff3c4']]){
      ctx.fillStyle=fc;ell(fx,fy,fr*.62,fr);ctx.fill()}}
  else{ctx.fillStyle='#4a3428';ell(252,598,22,8);ctx.fill();ctx.fillStyle='#e4572e';
    circ(244,596,3);ctx.fill();circ(258,598,2.4);ctx.fill()}
  ctx.strokeStyle='#3a2a1e';ctx.lineWidth=6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(228,606);ctx.lineTo(276,600);ctx.moveTo(230,598);ctx.lineTo(274,608);ctx.stroke();
  // owl on branch (diff 8)
  ctx.strokeStyle='#241a12';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(520,470);
  ctx.quadraticCurveTo(580,448,640,458);ctx.stroke();
  if(v===0){ctx.fillStyle='#6e5238';ell(584,430,17,23);ctx.fill();circ(584,408,15);ctx.fill();
    ctx.fillStyle='#e8d9bd';circ(578,406,7);ctx.fill();circ(590,406,7);ctx.fill();
    ctx.fillStyle='#14100a';circ(578,406,3.4);ctx.fill();circ(590,406,3.4);ctx.fill();
    ctx.fillStyle='#e8a13a';poly([580,413,588,413,584,419]);ctx.fill();
    poly([572,396,576,384,582,394]);ctx.fillStyle='#6e5238';ctx.fill();
    poly([586,394,592,384,596,396]);ctx.fill()}
  // fireflies
  const R=rng(41);for(let i=0;i<26;i++){const x=40+R()*660,y=470+R()*150;
    glow(x,y,11,'#d8f79a',.5);ctx.fillStyle='#eef7b8';circ(x,y,2);ctx.fill()}
  // path
  ctx.fillStyle='rgba(220,205,170,.16)';poly([356,640,392,640,378,526,366,526]);ctx.fill();
}

const SCENES=[
 {name:'Harbor at Dusk',draw:drawHarbor,diffs:[
   {x:622,y:92,r:44,label:'the moon lost a bite'},{x:250,y:378,r:70,label:'the lighthouse beam vanished'},
   {x:472,y:438,r:52,label:'the big sail changed colour'},{x:540,y:150,r:36,label:'a fourth gull arrived'},
   {x:676,y:516,r:40,label:'the dock lamp went dark'},{x:334,y:470,r:52,label:'the sign lost a letter'},
   {x:224,y:486,r:40,label:'the cat left the crates'},{x:104,y:382,r:36,label:'the lighthouse lost a stripe'}]},
 {name:'Market Morning',draw:drawMarket,diffs:[
   {x:664,y:206,r:42,label:'the clock jumped six hours'},{x:370,y:196,r:40,label:'one bunting flag turned violet'},
   {x:371,y:362,r:62,label:'the middle awning changed colour'},{x:218,y:500,r:44,label:'the bicycle basket lost its flowers'},
   {x:452,y:556,r:52,label:'the dog wandered off'},{x:368,y:330,r:40,label:'a cat claimed the awning'},
   {x:126,y:272,r:40,label:'one balloon floated away'},{x:608,y:529,r:52,label:'the OPEN sign gained a star'}]},
 {name:'Observatory Hill',draw:drawHill,diffs:[
   {x:470,y:104,r:42,label:'the constellation grew a star'},{x:612,y:102,r:52,label:'the shooting star faded'},
   {x:606,y:540,r:44,label:'an extra pine sprouted'},{x:372,y:352,r:62,label:'the dome slit closed'},
   {x:414,y:448,r:36,label:'a window went dark'},{x:252,y:584,r:44,label:'the campfire died to embers'},
   {x:584,y:420,r:44,label:'the owl flew off'},{x:154,y:498,r:36,label:'the tent pennant vanished'}]},
];
