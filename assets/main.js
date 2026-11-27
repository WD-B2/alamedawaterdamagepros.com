(function(){
var BP=768;
document.documentElement.classList.remove('no-js');
var burger=document.getElementById('hamburger'),drawer=document.getElementById('mob-drawer'),ov=document.getElementById('mob-overlay'),closeBtn=document.getElementById('drawer-close');
function openD(){drawer.hidden=false;ov.classList.add('visible');burger.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';}
function closeD(){drawer.hidden=true;ov.classList.remove('visible');burger.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
if(burger&&drawer){
burger.addEventListener('click',function(){drawer.hidden?openD():closeD();});
if(closeBtn)closeBtn.addEventListener('click',closeD);
if(ov)ov.addEventListener('click',closeD);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden)closeD();});
drawer.addEventListener('click',function(e){if(e.target.tagName==='A')closeD();});
window.addEventListener('resize',function(){if(window.innerWidth>BP&&!drawer.hidden)closeD();});
}
var items=document.querySelectorAll('.faq-item');
items.forEach(function(it){
var q=it.querySelector('.faq-q');if(!q)return;
q.addEventListener('click',function(){
var open=it.classList.toggle('open');q.setAttribute('aria-expanded',open?'true':'false');
});
});
})();
