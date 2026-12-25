const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('navlinks');
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}));
const quote=document.getElementById('quote-form'), dateInput=quote.elements.date;
const today=new Date();dateInput.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('.service-cta').forEach(button=>button.addEventListener('click',()=>{quote.elements.service.value=button.dataset.service;document.getElementById('quote').scrollIntoView({behavior:'smooth'});}));
const lightbox=document.getElementById('lightbox'),image=document.getElementById('lightbox-image'),title=document.getElementById('lightbox-title'),post=document.getElementById('lightbox-post');
document.querySelectorAll('.gallery-item').forEach(button=>button.addEventListener('click',()=>{image.src=button.dataset.image;image.alt=button.querySelector('img').alt;title.textContent=button.dataset.title;post.href=button.dataset.post;lightbox.showModal()}));
document.getElementById('lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
quote.addEventListener('submit',e=>{e.preventDefault();if(!quote.reportValidity())return;const data=new FormData(quote);const eventDate=data.get('date');const dateLabel=eventDate.split('-').reverse().join('/');let msg=['Hello Lovely Surprise! I would love to request a quote for my event.','Name: '+data.get('name'),'Event date: '+dateLabel,'City: '+data.get('city'),'Celebration: '+data.get('event'),'Service: '+data.get('service')];if(data.get('phone'))msg.push('Phone/WhatsApp: '+data.get('phone'));if(data.get('details'))msg.push('Details: '+data.get('details'));msg.push('Thank you!');const url='https://wa.me/17542687116?text='+encodeURIComponent(msg.join('\n'));window.open(url,'_blank','noopener,noreferrer');const status=document.getElementById('form-status');status.hidden=false;status.textContent='Your inquiry is ready in WhatsApp. Send the message there to request a quote.'});

document.querySelectorAll('.gallery-filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.gallery-filters button').forEach(x=>{let active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});
  document.querySelectorAll('.gallery-item').forEach(x=>{x.hidden=b.dataset.filter!=='all'&&x.dataset.category!==b.dataset.filter});
}));
