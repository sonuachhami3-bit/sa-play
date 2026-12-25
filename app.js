let installPrompt;
const installBtn=document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;installBtn.classList.remove('hidden')});
installBtn.addEventListener('click',async()=>{if(!installPrompt){toast('Chrome menu → Install app / Add to Home screen');return}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.classList.add('hidden')});
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
const input=document.getElementById('videoInput');
function chooseVideo(){input.click()}
document.getElementById('uploadHero').addEventListener('click',chooseVideo);
document.getElementById('uploadNav').addEventListener('click',chooseVideo);
input.addEventListener('change',()=>{if(input.files.length)toast('Demo only: video selected. Connect secure upload storage and login backend before public launch.')});
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.video-card').forEach(card=>{card.style.display=btn.dataset.filter==='all'||card.dataset.kind===btn.dataset.filter?'':'none'})}));
document.getElementById('profileBtn').addEventListener('click',()=>toast('Accounts and creator profiles are part of the next backend phase.'));
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.style.display='none',3500)}
