// Lightweight accessible carousel
(function(){
  const carousel = document.querySelector('.hero-carousel');
  if(!carousel) return;

  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const prevBtn = carousel.querySelector('.carousel-control.prev');
  const nextBtn = carousel.querySelector('.carousel-control.next');
  const indicators = Array.from(carousel.querySelectorAll('.indicator'));
  const slideCount = slides.length;
  let index = 0;
  let interval = null;
  const autoplayDelay = 4500;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goToSlide(n){
    index = (n + slideCount) % slideCount;
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
    indicators.forEach((btn,i)=>{
      btn.setAttribute('aria-selected', i===index ? 'true' : 'false');
    });
  }

  function next(){ goToSlide(index+1); }
  function prev(){ goToSlide(index-1); }

  // Controls
  nextBtn && nextBtn.addEventListener('click', ()=>{ next(); restartAutoplay(); });
  prevBtn && prevBtn.addEventListener('click', ()=>{ prev(); restartAutoplay(); });

  // Indicators
  indicators.forEach((btn)=>{
    btn.addEventListener('click', (e)=>{ const n = parseInt(btn.dataset.slideTo,10); goToSlide(n); restartAutoplay(); });
  });

  // Keyboard
  carousel.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') { next(); restartAutoplay(); }
    if(e.key === 'ArrowLeft') { prev(); restartAutoplay(); }
  });
  carousel.setAttribute('tabindex','0');

  // Autoplay
  function startAutoplay(){ if(reduced) return; interval = setInterval(next, autoplayDelay); }
  function stopAutoplay(){ if(interval){ clearInterval(interval); interval = null; } }
  function restartAutoplay(){ stopAutoplay(); startAutoplay(); }

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusout', startAutoplay);

  // Initialize
  goToSlide(0);
  startAutoplay();
})();
