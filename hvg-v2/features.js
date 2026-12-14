/* v4 features: sticky quick-contact bar, reviews, purpose picker, upload file list. No network calls. */
(function(){
  var d=document, root=d.documentElement;
  root.classList.add('ax-on');
  /* sticky bar */
  var bar=d.getElementById('ax-sticky'), nav=d.querySelector('.site-nav');
  if(bar){
    var limit=function(){return nav?nav.offsetHeight+40:120;};
    var tick=false;
    var upd=function(){tick=false;bar.classList.toggle('on',window.scrollY>limit());};
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
    upd();
  }
  /* reviews: manual only, no autoplay */
  d.querySelectorAll('[data-ax-reviews]').forEach(function(box){
    var items=box.querySelectorAll('.ax-rv-item'), wrap=box.parentNode;
    var prev=wrap.querySelector('.ax-rv-prev'), next=wrap.querySelector('.ax-rv-next'), cnt=wrap.querySelector('.ax-rv-count');
    var i=0;
    function show(n){i=(n+items.length)%items.length;items.forEach(function(el,k){el.classList.toggle('is-on',k===i);el.setAttribute('aria-hidden',k===i?'false':'true');});if(cnt)cnt.textContent=(i+1)+' / '+items.length;}
    if(items.length<2){if(prev)prev.disabled=true;if(next)next.disabled=true;}
    if(prev)prev.addEventListener('click',function(){show(i-1);});
    if(next)next.addEventListener('click',function(){show(i+1);});
    show(0);
  });
  /* purpose picker */
  var form=d.getElementById('form'), picker=d.getElementById('ax-picker');
  if(form&&picker){
    var sel=form.elements.purpose, grp=d.getElementById('purpose-group');
    picker.hidden=false; if(grp)grp.hidden=true; sel.required=false; sel.removeAttribute('aria-required');
    var conds=form.querySelectorAll('.ax-cond');
    function apply(){
      var r=picker.querySelector('input:checked'), key=r?r.value:'';
      conds.forEach(function(c){var on=c.getAttribute('data-for')===key;c.hidden=!on;c.querySelectorAll('input,select,textarea').forEach(function(x){x.disabled=!on;});});
      if(r)sel.value=r.getAttribute('data-purpose');
    }
    picker.addEventListener('change',apply); apply();
    form.addEventListener('submit',function(){
      var r=picker.querySelector('input:checked');
      if(r&&r.value==='estate'){var dod=form.elements.date_of_death;sel.value=(dod&&dod.value)?'Date of Death':'Estate / Trust';}
    },true);
  }
  /* upload UI: list chosen files locally; nothing is sent or stored */
  var fi=d.getElementById('ax-files'), fl=d.getElementById('ax-file-list');
  if(fi&&fl){fi.addEventListener('change',function(){fl.textContent='';Array.prototype.forEach.call(fi.files,function(f){var li=d.createElement('li');li.textContent=f.name+' ('+Math.max(1,Math.round(f.size/1024))+' KB)';fl.appendChild(li);});});}
})();
