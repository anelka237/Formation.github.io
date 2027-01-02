/* Mode Premium provisoire (sans serveur) + lecture vocale des leçons.
   licences.json ne contient que des empreintes SHA-256, jamais les licences. */
(()=>{
const SEL='opengsm-licence-v1:',CLE='opengsm2026_licence';
const q=i=>document.getElementById(i);
const lire=()=>{try{return localStorage.getItem(CLE)}catch(e){return null}};
const ecrire=v=>{try{v?localStorage.setItem(CLE,v):localStorage.removeItem(CLE)}catch(e){}};
const liste=async()=>{const r=await fetch('licences.json',{cache:'no-store'});if(!r.ok)throw 0;return(await r.json()).licences};
const empreinte=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(SEL+t)))].map(b=>b.toString(16).padStart(2,'0')).join('');

document.head.insertAdjacentHTML('beforeend',`<style>
#lic{position:fixed;inset:0;z-index:90;display:flex;overflow:auto;padding:18px;background:#05030ff2}#lic[hidden],#audio[hidden]{display:none}
#lic .box{margin:auto;width:100%;max-width:420px;padding:22px;border-radius:22px;background:#0d0a2a;border:1px solid #00f0ff88;text-align:center}
#lic input{width:100%;margin:10px 0;text-transform:uppercase;text-align:center}#lic .dlbig{width:100%;border:0;margin-top:8px}
#lic .rond{width:96px;height:96px;margin:18px auto;border-radius:50%;display:grid;place-items:center;font-size:46px;border:4px solid #ffffff22;border-top-color:#00f0ff;animation:tourne .8s linear infinite}
#lic .ok .rond{animation:eclat .7s cubic-bezier(.2,1.8,.4,1);background:#b8ff6a;border-color:#b8ff6a;color:#07041a}
@keyframes tourne{to{transform:rotate(360deg)}}@keyframes eclat{from{transform:scale(0)}}
#lic .non{animation:secoue .4s;border-color:#ff2e88}@keyframes secoue{25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}
.confetti{position:fixed;top:-12px;width:9px;height:14px;z-index:95;animation:chute 2.2s ease-in forwards;pointer-events:none}@keyframes chute{to{transform:translateY(110vh) rotate(720deg)}}
.btnlic{display:block;width:100%;margin:12px 0;border-color:#b8ff6a!important}
body.premium #payfab,body.premium .navpay,body.premium .btnlic{display:none!important}
body.premium:has(#lecteur:not([hidden])) #admfab{display:none}
#audio{position:sticky;bottom:10px;z-index:4;margin-top:20px;padding:12px;border-radius:16px;background:#141038;border:1px solid #00f0ff88;display:flex;flex-wrap:wrap;gap:8px}
#audio .ui{flex:1}#audio select{min-width:0;background:#0d0a2a;color:#fff;border:1px solid #ffffff33;border-radius:10px;padding:8px}#voix{flex:1}
.lu{outline:2px solid #00f0ff;outline-offset:5px;border-radius:6px}
</style>`);

/* ---------- Licence ---------- */
document.body.insertAdjacentHTML('beforeend',`<div id="lic" hidden role="dialog" aria-modal="true" aria-label="Activer ma licence"><div class="box" id="licBox" aria-live="polite"></div></div>`);
const modal=q('lic'),box=q('licBox');let voulu=null;
const api=window.premium={actif:!!lire(),demander(n=null){voulu=n;formulaire();modal.hidden=false}};
function etat(){document.body.classList.toggle('premium',api.actif)}
function formulaire(){box.className='box';box.innerHTML=`<h2>🔑 J’ai ma licence</h2><p>Entrez la licence reçue après votre paiement.</p>
<form><input class="ui" id="licCle" aria-label="Licence" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Votre licence">
<p id="licMsg" style="color:#ff7ab0"></p><button class="dlbig">Valider</button></form><button type="button" class="ui" id="licAchat">Je n’ai pas encore de licence</button> <button type="button" class="ui" id="licFermer">Fermer</button>`;
 q('licFermer').onclick=()=>modal.hidden=true;
 q('licAchat').onclick=()=>{modal.hidden=true;q('pay').hidden=false};
 box.querySelector('form').onsubmit=valider}
async function valider(e){e.preventDefault();
 const saisie=q('licCle').value.replace(/\s/g,'').toUpperCase();if(!saisie)return;
 box.innerHTML='<div class="rond"></div><p>Vérification de la licence…</p>';
 let ok=false,h='',panne=false;
 try{h=await empreinte(saisie);[ok]=await Promise.all([liste().then(l=>l.includes(h)),new Promise(r=>setTimeout(r,1200))])}catch(x){panne=true}
 if(!ok){formulaire();q('licMsg').textContent=panne?'Vérification impossible. Vérifiez votre connexion.':'Licence non reconnue. Vérifiez-la ou contactez l’admin.';box.classList.add('non');return}
 ecrire(h);api.actif=true;etat();barre();
 box.className='box ok';box.innerHTML='<div class="rond">✓</div><h2>Mode Premium activé</h2><p>Les modules 1 et 2 sont ouverts, avec la lecture à voix haute.</p><button type="button" class="dlbig">Continuer</button>';
 const c=['#ff2e88','#ffb800','#00f0ff','#a46bff','#b8ff6a'];
 for(let i=0;i<70;i++){const d=document.createElement('i');d.className='confetti';d.style.cssText=`left:${Math.random()*100}vw;background:${c[i%5]};animation-delay:${Math.random()*.6}s`;document.body.append(d);setTimeout(()=>d.remove(),3000)}
 box.querySelector('button').onclick=()=>{modal.hidden=true;if(voulu!==null)ouvrirLecon(voulu)}}

const bouton=()=>{const b=document.createElement('button');b.type='button';b.className='ui btnlic';b.textContent='🔑 J’ai ma licence';b.onclick=()=>api.demander();return b};
q('lecons').querySelector('h2').after(bouton());
q('pay').querySelector('.prix').before(bouton());

/* ---------- Lecture à voix haute (voix de l'appareil) ---------- */
const synth=window.speechSynthesis,zone=q('contenu');
zone.insertAdjacentHTML('afterend',`<div id="audio" hidden><button type="button" class="ui" id="jouer">▶ Écouter la leçon</button><button type="button" class="ui" id="stop">■</button>
<select id="vitesse" aria-label="Vitesse"><option value="0.85">Lent</option><option value="1" selected>Normal</option><option value="1.2">Rapide</option></select><select id="voix" aria-label="Voix"></select></div>`);
let voix=[],morceaux=[],pos=0,enCours=false,tour=0;
const note=v=>(/natural|neural/i.test(v.name)?8:0)+(/premium|enhanced|améliorée/i.test(v.name)?6:0)+(/google/i.test(v.name)?4:0)+(/fr[-_]FR/i.test(v.lang)?2:0)-(/compact|espeak/i.test(v.name)?5:0);
function chargerVoix(){const avant=q('voix').value;voix=synth.getVoices().filter(v=>/^fr/i.test(v.lang)).sort((a,b)=>note(b)-note(a));
 q('voix').replaceChildren(...voix.map(v=>new Option(v.name,v.name)));if(voix.some(v=>v.name===avant))q('voix').value=avant}
function marquer(el){zone.querySelector('.lu')?.classList.remove('lu');el?.classList.add('lu')}
function arreter(){tour++;enCours=false;pos=0;synth?.cancel();marquer();q('jouer').textContent='▶ Écouter la leçon'}
function preparer(){morceaux=[];zone.querySelectorAll('h2,h3,h4,p,li,.card').forEach(el=>{
 if(el.closest('[data-jeu],.tv')||el.querySelector('p,li,h2,h3,h4,.card'))return;
 const c=el.cloneNode(true);c.querySelectorAll('button,a.dlbig,iframe').forEach(x=>x.remove());
 const t=c.textContent.replace(/[\p{Extended_Pictographic}\uFE0F▶⬇→]/gu,' ').replace(/\s+/g,' ').trim();
 t.split(/(?<=\D[.!?…])\s+/).forEach(s=>s&&morceaux.push([el,s]))})}
function dire(){const moi=++tour;if(pos>=morceaux.length)return arreter();
 const [el,t]=morceaux[pos],u=new SpeechSynthesisUtterance(t),v=voix.find(x=>x.name===q('voix').value);
 u.lang=v?v.lang:'fr-FR';if(v)u.voice=v;u.rate=+q('vitesse').value;
 u.onend=()=>{if(moi===tour&&enCours){pos++;dire()}};
 u.onerror=()=>{if(moi===tour)arreter()};
 marquer(el);el.scrollIntoView({block:'center',behavior:'smooth'});synth.speak(u)}
/* Pause = on coupe puis on reprend à la phrase en cours (pause() est peu fiable sur Android) */
q('jouer').onclick=()=>{if(enCours){enCours=false;tour++;synth.cancel();q('jouer').textContent='▶ Reprendre';return}
 if(!pos)preparer();enCours=true;q('jouer').textContent='⏸ Pause';synth.cancel();dire()};
q('stop').onclick=arreter;
q('voix').onchange=q('vitesse').onchange=()=>{if(enCours){synth.cancel();dire()}};
function barre(){q('audio').hidden=!(synth&&api.actif&&zone.querySelector('h2'))}
if(synth){chargerVoix();synth.onvoiceschanged=chargerVoix}
new MutationObserver(m=>{if(m.some(x=>x.target===zone)){arreter();barre()}}).observe(zone,{childList:true});
addEventListener('pagehide',()=>synth?.cancel());

/* Au chargement : une licence retirée de licences.json désactive le Premium */
etat();
if(lire())liste().then(l=>{if(!l.includes(lire())){ecrire(null);api.actif=false;etat();barre()}}).catch(()=>{});
})();
