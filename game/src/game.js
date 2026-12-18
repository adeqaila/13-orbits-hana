// 13 ORBITS — auction-draft card game vs three AI rivals.
const PLANETS=[["Ember Prime","🔥","#e25822",9],["Tideworld","💧","#2e7fd9",7],["Verdania","🌿","#3fae5a",8],["Zephyr","🌿","#b8c7e8",6],["Obsidian","💧","#5a4a72",10],["Aurora","🔥","#37d0b0",8],["Cinder Moon","🔥","#c93b2e",6],["Pearl Deep","💧","#4aa3c7",9],["Moss Giant","🌿","#6fbf3f",7],["Storm Herald","💧","#7d8fe0",9],["Basalt King","🌿","#8a6d4b",8],["Nova Child","🔥","#ffd23f",11],["Last Orbit","💧","#ff7ab6",12]];
const NAMES=["You","Vega","Orin","Lyra"];
let S;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function restart(){S={deck:shuffle(PLANETS.map((p,i)=>({name:p[0],el:p[1],color:p[2],val:p[3]}))),i:0,bid:0,leader:-1,turn:0,passed:[0,0,0,0],
 meter:0,combo:0,seats:NAMES.map(()=>({energy:24,won:[]})),hand:shuffle([2,3,3,4,5,6].map(v=>({v}))),over:false};
 document.getElementById('overlay').style.display='none';msg('Orbit 1: '+lot().name+' is on the table. Open the bidding!');render()}
function lot(){return S.deck[S.i]}
function msg(t){document.getElementById('msg').textContent=t}
const BEATS={'🔥':'🌿','🌿':'💧','💧':'🔥'};
function counts(seat){const by={'🔥':0,'💧':0,'🌿':0};seat.won.forEach(c=>by[c.el]++);return by}
function triangles(seat){const b=counts(seat);return Math.min(b['🔥'],b['💧'],b['🌿'])}
function intent(k){const seat=S.seats[k],p=lot();if(!p)return'';const b=counts(seat);
 if(b[p.el]===2)return 'intent: hunting '+p.el+' trio';
 if(b[p.el]===0&&triangles(seat)<Math.min(...Object.values(b))+1&&seat.won.length>=2)return 'intent: needs '+p.el+' for Combo +7';
 if(seat.energy<8)return 'intent: saving energy';
 if(BEATS[p.el]&&seat.won.some(c=>c.el===BEATS[p.el]))return 'intent: '+p.el+' beats their '+BEATS[p.el];
 return 'intent: value bid'}
function score(seat){let s=seat.won.reduce((a,c)=>a+c.val,0);const by=counts(seat);
 Object.values(by).forEach(n=>{if(n>=3)s+=12;else if(n===2)s+=4});
 return s+triangles(seat)*7+Math.floor(seat.energy/4)}
function render(){const p=lot();if(!p)return;
 document.getElementById('round').textContent='Orbit '+(S.i+1)+' / 13';
 document.getElementById('score').textContent='Score '+score(S.seats[0])+' · ⚡ '+S.seats[0].energy;
 const pl=document.getElementById('planet');pl.style.background='radial-gradient(circle at 35% 30%,#ffffffcc,'+p.color+' 45%,#10142e)';
 document.getElementById('lot').textContent=p.el+' '+p.name;
 document.getElementById('lotinfo').textContent='Suit '+p.el+' beats '+BEATS[p.el]+' · Value '+p.val+' · Bid '+(S.bid||'—')+(S.leader>=0?' by '+NAMES[S.leader]:'');
 document.getElementById('meter').innerHTML='Meter ⚡ '+S.meter+'/3'+(S.meter>=3?' FREE RAISE':'')+' · Combo +7 ×'+triangles(S.seats[0]);
 S.seats.forEach((seat,k)=>{const el=document.getElementById('s'+k);el.className='seat'+(S.turn===k&&!S.over?' active':'');
  el.innerHTML='<b>'+NAMES[k]+'</b> ⚡'+seat.energy+' · '+score(seat)+' pts<div class="cards">'+(seat.won.map(c=>c.el).join(' ')||'·')+'</div>'+(S.passed[k]?'passed':'')+'<div class="intent">'+(k===0?'you: complete 🔥💧🌿 = +7':intent(k))+'</div>'});
 document.getElementById('hand').innerHTML=S.hand.map((c,k)=>'<div class="card" onclick="playCard('+k+')"><div class="v">'+c.v+'</div><div class="e">⚡</div><div class="n">Energy cell</div><div>Play: +'+c.v+' ⚡</div></div>').join('')}
function playCard(k){if(S.over)return;const c=S.hand.splice(k,1)[0];S.seats[0].energy+=c.v;msg('You played a +'+c.v+' energy cell. Now bid!');render()}
function bid(n){if(S.over||S.turn!==0)return;const free=S.meter>=3;const need=S.bid+(free?Math.max(1,n-2):n);
 if(S.seats[0].energy<need){msg('Not enough energy — play a cell first.');return}
 if(free)S.meter=0;else S.meter=Math.min(3,S.meter+1);
 S.bid=need;S.leader=0;S.passed=[0,0,0,0];msg('You bid '+need+' ⚡'+(free?' (Meter free raise!)':' · Meter '+S.meter+'/3')+' for '+lot().name+'.');advance()}
function pass(){if(S.over||S.turn!==0)return;S.passed[0]=1;msg('You pass on '+lot().name+'.');advance()}
function advance(){let guard=0;while(guard++<60){const alive=[0,1,2,3].filter(k=>!S.passed[k]);
 if(alive.length===1&&S.leader>=0)return settle();if(alive.length===0)return settle();
 S.turn=(S.turn+1)%4;if(S.passed[S.turn]||S.turn===S.leader)continue;
 if(S.turn===0){render();return}
 aiTurn(S.turn);if(S.leader===S.turn)continue}
 render()}
function aiTurn(k){const seat=S.seats[k],p=lot();const b=counts(seat);const want=p.val+(b[p.el]===2?6:b[p.el]===0&&seat.won.length>=2?5:b[p.el]===1?3:0)+Math.floor(Math.random()*3);
 const need=S.bid+1;if(need<=want&&seat.energy>=need){S.bid=need;S.leader=k;msg(NAMES[k]+' bids '+need+' ⚡.')}
 else{S.passed[k]=1;msg(NAMES[k]+' passes.')}render()}
function settle(){if(S.leader>=0){const w=S.seats[S.leader];const before=triangles(w);w.energy-=S.bid;w.won.push(lot());
  const combo=triangles(w)>before;if(S.leader===0&&combo)S.combo++;
  msg(NAMES[S.leader]+' wins '+lot().name+' for '+S.bid+' ⚡!'+(combo?' Combo +7 — 🔥💧🌿 complete!':''))}
 S.i++;S.bid=0;S.leader=-1;S.passed=[0,0,0,0];S.turn=S.i%4;
 if(S.i>=13)return finish();
 if(S.turn!==0){render();setTimeout(advance,650)}else render()}
function finish(){S.over=true;const scores=S.seats.map(score);const best=Math.max(...scores);
 const win=scores[0]===best;document.getElementById('overlay').style.display='grid';
 document.getElementById('endtitle').textContent=win?'🪐 System Complete!':'The table outbid you';
 document.getElementById('endtext').textContent=NAMES.map((n,k)=>n+' '+scores[k]).join(' · ')+(win?' — your thirteen orbits sing in harmony.':' — draft the sets, save energy for Nova Child.');
 render()}
for(let i=0;i<90;i++){const s=document.createElement('div');s.className='star';const z=Math.random()*2.4+0.6;
 s.style.cssText='width:'+z+'px;height:'+z+'px;left:'+Math.random()*1280+'px;top:'+Math.random()*720+'px';document.getElementById('app').appendChild(s)}
restart();
// Staging for screenshots: ?shot=cover|bidding|set|complete
(function(){const q=new URLSearchParams(location.search).get('shot');if(!q)return;
 if(q==='bidding'){S.meter=2;S.bid=6;S.leader=1;S.seats[0].won=[S.deck[5]];S.seats[1].won=[S.deck[6]];msg('Vega bids 6 ⚡ — raise or fold?');render()}
 if(q==='set'){S.i=8;S.meter=3;S.seats[0].won=[{...S.deck[0],el:'🔥'},{...S.deck[1],el:'💧'},{...S.deck[2],el:'🌿'}];S.seats[0].energy=11;msg('Combo +7: 🔥💧🌿 triangle complete · Meter 3/3 free raise!');render()}
 if(q==='complete'){S.seats[0].won=S.deck.slice(0,6);S.seats[1].won=S.deck.slice(6,9);S.seats[2].won=S.deck.slice(9,11);S.seats[3].won=S.deck.slice(11,13);finish()}
})();
