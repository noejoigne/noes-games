// Menu mobile et bouton de copie, sur toutes les pages
{
const $=i=>document.getElementById(i);
const en=document.documentElement.lang==='en',T=en?['Copy address','Address copied','Please select it by hand']:["Copier l'adresse",'Adresse copiée','Sélectionnez-la à la main'];
const menu=o=>{$('links').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target.closest('#links a')||!e.target.closest('nav'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('help.noes.games@gmail.com');$('copy').textContent=T[1]}catch{$('copy').textContent=T[2]}setTimeout(()=>$('copy').textContent=T[0],2500)};
}
