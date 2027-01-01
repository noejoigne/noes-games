// Bouton été / hiver sur la vue de la station. La photo d'été se charge après le reste.
{
const v=document.querySelector('.view');
if(v){
const b=[...v.querySelectorAll('button')];
const ete=()=>v.querySelectorAll('[data-srcset],[data-src]').forEach(e=>{for(const a of['srcset','src'])if(e.dataset[a]){e[a]=e.dataset[a];delete e.dataset[a]}});
b.forEach(x=>x.onclick=()=>{ete();v.classList.toggle('ete',x.dataset.s==='ete');b.forEach(y=>y.setAttribute('aria-pressed',y===x))});
if(document.readyState==='complete')ete();else addEventListener('load',ete);
}
}
