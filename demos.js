// Démos de la page d'accueil : morpion, cartes de révision, convertisseur
{
const $=i=>document.getElementById(i);
// Morpion
const X='<svg viewBox="0 0 100 100" stroke="#e3202b"><path d="M14 14 86 86M86 14 14 86"/></svg>',O='<svg viewBox="0 0 100 100" stroke="#0b9be0"><circle cx="50" cy="50" r="38"/></svg>';
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let g={b:['O','','','','X','','','',''],m:'hard'},timer;
const win=b=>L.find(l=>b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]]),full=b=>b.every(Boolean);
const free=b=>b.flatMap((v,i)=>v?[]:[i]);
const turn=b=>free(b).length%2?'X':'O';
const mm=(b,p)=>{if(win(b))return p==='O'?-1:1;if(full(b))return 0;const s=free(b).map(i=>{b[i]=p;const v=mm(b,p==='O'?'X':'O');b[i]='';return v});return p==='O'?Math.max(...s):Math.min(...s)};
$('board').innerHTML=g.b.map((_,i)=>`<button data-i="${i}"></button>`).join('');
const cells=[...$('board').children];
const draw=()=>{const w=win(g.b),duo=g.m==='duo',t=turn(g.b);
cells.forEach((c,i)=>{const v=g.b[i];if(c.dataset.v!==v){c.innerHTML=v==='X'?X:v==='O'?O:'';c.dataset.v=v}c.className=(v?'set':'')+(w&&!w.includes(i)?' lose':'');c.setAttribute('aria-label',`Case ${i+1}, ${v||'vide'}`)});
$('status').textContent=w?(duo?`Les ${g.b[w[0]]} ont gagné !`:g.b[w[0]]==='X'?'Gagné !':"L'ordinateur gagne"):full(g.b)?'Match nul':duo?`Au tour des ${t}`:t==='X'?'À vous de jouer':"L'ordinateur réfléchit";
document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===g.m))};
const ai=()=>{clearTimeout(timer);if(g.m==='duo'||win(g.b)||full(g.b)||turn(g.b)!=='O')return;timer=setTimeout(()=>{const f=free(g.b);let k=f[Math.random()*f.length|0];if(g.m==='hard'){let best=-2;for(const i of f){g.b[i]='O';const v=mm(g.b,'X');g.b[i]='';if(v>best){best=v;k=i}}}g.b[k]='O';draw()},400)};
$('board').onclick=e=>{const c=e.target.closest('button');if(!c)return;const i=+c.dataset.i,t=turn(g.b);if(g.b[i]||win(g.b)||(g.m!=='duo'&&t!=='X'))return;g.b[i]=t;draw();ai()};
const reset=()=>{clearTimeout(timer);g.b=Array(9).fill('');draw()};
$('again').onclick=reset;$('modes').onclick=e=>{const b=e.target.closest('button');if(b){g.m=b.dataset.m;reset()}};
draw();ai();
// Cartes
const D=[['Rouge','Red'],['Bleu','Blue'],['Vert','Green'],['Blanc','White'],['Noir','Black'],['Jaune','Yellow'],['Orange','Orange'],['Rose','Pink'],['Violet','Purple']];
let q=[7,1,2,3,5,6];
const card=()=>{const back=$("card").classList.contains("on");const done=D.length-q.length,c=D[q[0]];$('card').classList.remove('on');
$("fr").textContent=c?c[0]:"Bravo !";setTimeout(()=>{$("en").textContent=c?c[1]:"Well done!"},back?230:0);
$('count').textContent=`${done} / ${D.length} maîtrisées`;$('prog').style.width=done/D.length*100+'%';
$('no').hidden=!c;$('yes').textContent=c?'Je savais':'Recommencer';$('yes').style.gridColumn=c?'':'1/-1';lab()};
const lab=()=>{const on=$('card').classList.contains('on');$('card').setAttribute('aria-label',(on?$('en'):$('fr')).textContent+', retourner la carte')};
$('card').onclick=()=>{$('card').classList.toggle('on');lab()};
$('no').onclick=()=>{q.push(q.shift());card()};$('yes').onclick=()=>{q.length?q.shift():q=D.map((_,i)=>i);card()};card();
// Convertisseur : taux d'exemple pour 1 euro
const R={EUR:1,USD:1.15,GBP:.87,JPY:180,CHF:.93,CNY:8.2,CAD:1.6,AUD:1.75,HKD:9};
const op=Object.keys(R).map(k=>`<option>${k}</option>`).join('');$('from').innerHTML=$('to').innerHTML=op;
[$('amt').value,$('from').value,$('to').value]=['50','EUR','USD'];
const nf=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2,minimumFractionDigits:2});
const conv=()=>{const a=$('from').value,b=$('to').value,s=$('amt').value.replace(/\s/g,'').replace(',','.'),n=s===''?0:Number(s),r=R[b]/R[a];$('res').textContent=n>=0?nf(n*r):'Montant ?';$('rate').textContent=`1 ${a} = ${r.toLocaleString('fr-FR',{maximumSignificantDigits:4})} ${b}. Taux d'exemple pour cette démo, l'appli utilise les vrais.`};
for(const i of['amt','from','to'])$(i).addEventListener('input',conv);
$('swap').onclick=()=>{const a=$('from').value;$('from').value=$('to').value;$('to').value=a;conv()};conv();
}
