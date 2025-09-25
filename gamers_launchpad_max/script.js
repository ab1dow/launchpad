
// Smooth scrolling and simple tracking hooks
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const id = href.slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      // simple event to analytics placeholder
      if(window.trackEvent) window.trackEvent('nav_click', {target:id});
    }
  });
});

// Form submit feedback
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', ()=>{
    // You can enhance with AJAX later. For now, basic UX.
    alert('Форма отправлена. Спасибо! (Если используете Formspree — проверьте почту)');
  });
}
