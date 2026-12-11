(()=>{const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
for(const el of document.querySelectorAll('[data-youtube]')){const id=el.getAttribute('data-youtube');el.querySelector('button')?.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;frame.title='THANOS product video';frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;el.replaceChildren(frame)})}
const filters=[...document.querySelectorAll('.filter-btn')],items=[...document.querySelectorAll('.product-hub .catalogue-card')];filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===btn));const key=btn.dataset.filter.toLowerCase();items.forEach(item=>item.hidden=key!=='all'&&!item.querySelector('.small-overline').textContent.toLowerCase().includes(key))}));
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',async(ev)=>{
 ev.preventDefault();
 const status=document.getElementById('form-status');const btn=form.querySelector('[type="submit"]');
 if(!form.reportValidity())return;
 status.textContent='Sending your enquiry…';status.className='form-status';btn.disabled=true;
 try{
  const res=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
  const data=await res.json();
  if(!res.ok||!data.ok)throw new Error(data.message||'Unable to send your enquiry.');
  status.textContent='Thank you. Your enquiry has been sent to the THANOS team.';
  status.classList.add('success');form.reset();
 }catch(err){status.textContent=(err.message||'Unable to send your enquiry.')+' You can email us at contact@thanos.in.';status.classList.add('error')}
 finally{btn.disabled=false}
});
})();
