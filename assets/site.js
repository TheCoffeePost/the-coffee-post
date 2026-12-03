(function(){
var nb=document.querySelector('.navbtn'),nav=document.getElementById('nav');
nb&&nb.addEventListener('click',function(){var o=nav.classList.toggle('open');nb.setAttribute('aria-expanded',o)});
var env=document.getElementById('env');
if(env){var isOpen=false,t,stage=document.getElementById('stage'),hint=document.querySelector('.hint');
 env.addEventListener('click',function(){
  isOpen=!isOpen;                                   /* single source of truth */
  env.dataset.open=String(isOpen);
  env.dataset.motion=isOpen?'opening':'closing';
  env.setAttribute('aria-expanded',isOpen);
  stage.classList.toggle('open',isOpen);
  hint.textContent=isOpen?'tap again to close':'tap the envelope to open it';
  clearTimeout(t);t=setTimeout(function(){env.dataset.motion='idle'},1600);
 })}
var m=document.getElementById('signup'),btn=document.getElementById('open-signup');
if(m&&btn){var last;
 function focusables(){return m.querySelectorAll('a[href],button,input:not([tabindex="-1"]),select,textarea')}
 function open(){last=document.activeElement;m.hidden=false;m.classList.add('open');document.body.style.overflow='hidden';document.getElementById('mce-EMAIL').focus()}
 function close(){m.classList.remove('open');m.hidden=true;document.body.style.overflow='';last&&last.focus()}
 btn.addEventListener('click',open);
 m.addEventListener('click',function(e){if(e.target===m||e.target.hasAttribute('data-close'))close()});
 document.addEventListener('keydown',function(e){if(m.hidden)return;
  if(e.key==='Escape')close();
  if(e.key==='Tab'){var f=[].filter.call(focusables(),function(x){return x.offsetParent});var a=f[0],z=f[f.length-1];
   if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
}
})();
