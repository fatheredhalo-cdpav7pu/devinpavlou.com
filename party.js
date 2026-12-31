/* Party mode follows the visitor from page to page. The choice is kept in this browser. */
(function(){
  var K='dp-party',b=document.body,f=document.querySelector('footer .wrap');
  function set(on){b.classList.toggle('party',on);t&&t.setAttribute('aria-pressed',on);try{on?localStorage.setItem(K,'1'):localStorage.removeItem(K)}catch(e){}}
  var t=document.createElement('button');t.className='badge';t.type='button';t.title='Don’t click this';t.textContent='MADE BY HAND IN ALABAMA';if(f)f.appendChild(t);
  var x=document.createElement('button');x.className='exit-party';x.type='button';x.textContent='EXIT PARTY MODE';b.appendChild(x);
  t.onclick=function(){set(!b.classList.contains('party'))};x.onclick=function(){set(false)};
  try{if(localStorage.getItem(K)==='1')set(true)}catch(e){}
})();
