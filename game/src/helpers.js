// helpers.js — shared canvas, geometry constants and the small drawing
// primitives every scene is built from (shapes, glow, stars, cat, lamp,
// lit windows). One job: the picture-book brush box.
'use strict';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const W=1560,H=940,PW=740,PH=640,PX=[24,796],PY=168;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function circ(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,6.2832)}
function ell(x,y,rx,ry){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,6.2832)}
function poly(p){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath()}
function grad(x,y,w,h,stops){const g=ctx.createLinearGradient(x,y,x,y+h);for(const s of stops)g.addColorStop(s[0],s[1]);return g}
function glow(x,y,r,color,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.globalAlpha=a;ctx.fillStyle=g;circ(x,y,r);ctx.fill();ctx.restore()}
function stars(seed,n,w,h,ymax){const R=rng(seed);ctx.save();for(let i=0;i<n;i++){const x=R()*w,y=R()*ymax,r=R()*1.6+.4;ctx.globalAlpha=.35+R()*.65;ctx.fillStyle=R()<.2?'#ffe9b8':'#dfe8ff';circ(x,y,r);ctx.fill()}ctx.restore()}
function bird(x,y,s,color){ctx.strokeStyle=color;ctx.lineWidth=2.4*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-11*s,y);ctx.quadraticCurveTo(x-4*s,y-7*s,x,y);ctx.quadraticCurveTo(x+4*s,y-7*s,x+11*s,y);ctx.stroke()}
function pine(x,y,s,c1,c2){ctx.fillStyle='#3a2a1e';ctx.fillRect(x-3*s,y-14*s,6*s,14*s);
  for(let i=0;i<3;i++){const w=(34-i*8)*s,yy=y-(12+i*20)*s;ctx.fillStyle=i%2?c2:c1;poly([x-w/2,yy,x+w/2,yy,x,yy-30*s]);ctx.fill()}}
function lampPost(x,y,s,lit){ctx.strokeStyle='#141a2e';ctx.lineWidth=4*s;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-64*s);ctx.stroke();
  ctx.fillStyle='#141a2e';poly([x-9*s,y-64*s,x+9*s,y-64*s,x+5*s,y-80*s,x-5*s,y-80*s]);ctx.fill();
  if(lit){glow(x,y-68*s,44*s,'#ffca7a',.55);ctx.fillStyle='#ffd98f';circ(x,y-68*s,6*s);ctx.fill()}
  else{ctx.fillStyle='#5a6480';circ(x,y-68*s,6*s);ctx.fill()}}
function cat(x,y,s,color){ctx.fillStyle=color;ell(x,y,16*s,9*s);ctx.fill();circ(x+14*s,y-8*s,8*s);ctx.fill();
  poly([x+8*s,y-14*s,x+11*s,y-22*s,x+14*s,y-14*s]);ctx.fill();poly([x+15*s,y-15*s,x+19*s,y-22*s,x+21*s,y-13*s]);ctx.fill();
  ctx.strokeStyle=color;ctx.lineWidth=4*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-15*s,y-2*s);ctx.quadraticCurveTo(x-26*s,y-16*s,x-20*s,y-26*s);ctx.stroke();
  ctx.fillStyle='#0b1026';circ(x+17*s,y-9*s,1.6*s);ctx.fill()}
function windowLit(x,y,w,h,lit){ctx.fillStyle='#10162c';ctx.fillRect(x-2,y-2,w+4,h+4);
  ctx.fillStyle=lit?'#ffca7a':'#232c4a';ctx.fillRect(x,y,w,h);
  if(lit){ctx.fillStyle='rgba(255,240,200,.85)';ctx.fillRect(x+2,y+2,w-4,4)}
  ctx.strokeStyle='rgba(16,22,44,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2,y+h);ctx.moveTo(x,y+h/2);ctx.lineTo(x+w,y+h/2);ctx.stroke()}
