/* ============================================================
   nuhome — interactions
   ============================================================ */
(function(){

  /* ---- data: featured listings ---- */
  var listings = [
    {price:"$1.24M", per:"", name:"Marisol Residence", loc:"Estrela, Lisbon", tag:"New", hot:true, beds:4, baths:3, area:"285 m²", tint:"tint-o"},
    {price:"$860K", per:"", name:"Casa Aurora", loc:"Príncipe Real, Lisbon", tag:"For sale", hot:false, beds:3, baths:2, area:"190 m²", tint:"tint-i"},
    {price:"$2.10M", per:"", name:"The Dawn House", loc:"Cascais", tag:"Featured", hot:false, beds:5, baths:4, area:"420 m²", tint:"tint-o"},
    {price:"$540K", per:"", name:"Solana Loft", loc:"Alfama, Lisbon", tag:"New", hot:true, beds:2, baths:1, area:"96 m²", tint:"tint-i"},
    {price:"$1.65M", per:"", name:"Vista Verde Villa", loc:"Sintra", tag:"For sale", hot:false, beds:4, baths:3, area:"310 m²", tint:"tint-o"},
    {price:"$720K", per:"/ mo", name:"Horizon Penthouse", loc:"Parque das Nações", tag:"To rent", hot:false, beds:3, baths:2, area:"175 m²", tint:"tint-i"}
  ];

  var heart = '<svg viewBox="0 -28 512.001 512"><path d="m256 455.515625c-7.289062 0-14.316406-2.640625-19.792969-7.4375-20.683593-18.085937-40.625-35.082031-58.21875-50.074219l-.089843-.078125c-51.582032-43.957031-96.125-81.917969-127.117188-119.3125-34.644531-41.804687-50.78125-81.441406-50.78125-124.742187 0-42.070313 14.425781-80.882813 40.617188-109.292969 26.503906-28.746094 62.871093-44.578125 102.414062-44.578125 29.554688 0 56.621094 9.34375 80.445312 27.769531 12.023438 9.300781 22.921876 20.683594 32.523438 33.960938 9.605469-13.277344 20.5-24.660157 32.527344-33.960938 23.824218-18.425781 50.890625-27.769531 80.445312-27.769531 39.539063 0 75.910156 15.832031 102.414063 44.578125 26.191406 28.410156 40.613281 67.222656 40.613281 109.292969 0 43.300781-16.132812 82.9375-50.777344 124.738281-30.992187 37.398437-75.53125 75.355469-127.105468 119.308594-17.625 15.015625-37.597657 32.039062-58.328126 50.167969-5.472656 4.789062-12.503906 7.429687-19.789062 7.429687zm-112.96875-425.523437c-31.066406 0-59.605469 12.398437-80.367188 34.914062-21.070312 22.855469-32.675781 54.449219-32.675781 88.964844 0 36.417968 13.535157 68.988281 43.882813 105.605468 29.332031 35.394532 72.960937 72.574219 123.476562 115.625l.09375.078126c17.660156 15.050781 37.679688 32.113281 58.515625 50.332031 20.960938-18.253907 41.011719-35.34375 58.707031-50.417969 50.511719-43.050781 94.136719-80.222656 123.46875-115.617188 30.34375-36.617187 43.878907-69.1875 43.878907-105.605468 0-34.515625-11.605469-66.109375-32.675781-88.964844-20.757813-22.515625-49.300782-34.914062-80.363282-34.914062-22.757812 0-43.652344 7.234374-62.101562 21.5-16.441406 12.71875-27.894532 28.796874-34.609375 40.046874-3.453125 5.785157-9.53125 9.238282-16.261719 9.238282s-12.808594-3.453125-16.261719-9.238282c-6.710937-11.25-18.164062-27.328124-34.609375-40.046874-18.449218-14.265626-39.34375-21.5-62.097656-21.5zm0 0"/></svg>';
  var pin = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>';

  function bedIco(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 14h18M6 10V8a2 2 0 0 1 2-2h2M14 6h2a2 2 0 0 1 2 2v2"/></svg>';}
  function bathIco(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12V6a2 2 0 0 1 2-2c1.1 0 2 .9 2 2M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 19l-1 2M18 19l1 2"/></svg>';}
  function areaIco(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';}

  /* ---- featured listings, neighborhoods & new launches are now static HTML
     in the page so their text is directly editable. ---- */

  /* ---- data: value props ---- */
  var sunIco = '<svg viewBox="0 0 120 80"><use href="#sun"></use></svg>';
  var values = [
    {n:"01", t:"Transparent pricing", d:"Real numbers up front — no surprise fees, no inflated estimates. What you see is what you sign."},
    {n:"02", t:"A curated portfolio", d:"Every listing is vetted by our team, so you browse fewer homes and find the right one faster."},
    {n:"03", t:"Guided every step", d:"One dedicated advisor from first viewing to final keys. Available when you are, calm when it counts."},
    {n:"04", t:"A nu standard", d:"Design-led tools and honest advice that make moving feel optimistic instead of overwhelming."}
  ];
  var valEl = document.getElementById('values');
  if(valEl){
    valEl.innerHTML = values.map(function(v){
      return '<div class="value reveal">'
        + '<div class="ico"><svg style="width:28px;height:auto" viewBox="0 0 107.37 55.48"><use href="#sun"></use></svg></div>'
        + '<div class="num">'+v.n+'</div>'
        + '<h3>'+v.t+'</h3>'
        + '<p>'+v.d+'</p>'
      + '</div>';
    }).join('');
  }

  /* ---- data: neighborhoods (static HTML) ---- */

  /* ---- data: new launches (static HTML) ---- */

  /* ---- save toggle (delegated) ---- */
  document.addEventListener('click', function(e){
    var s = e.target.closest('.save');
    if(s){ e.preventDefault(); s.classList.toggle('on'); }
  });

  /* ---- search tabs ---- */
  document.querySelectorAll('.search-tabs button').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('.search-tabs button').forEach(function(x){x.classList.remove('on');});
      b.classList.add('on');
    });
  });

  /* ---- sticky nav ---- */
  var nav = document.getElementById('nav');
  function onScroll(){ nav.classList.toggle('stuck', window.scrollY > 12); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  /* ---- reveal on scroll ---- */
  var io;
  function armReveals(){
    var els = document.querySelectorAll('.reveal:not(.in)');
    if(!io){
      io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
    }
    els.forEach(function(el){
      var r = el.getBoundingClientRect();
      if(r.top < window.innerHeight*0.92){ el.classList.add('in'); }
      else io.observe(el);
    });
  }
  armReveals();

  /* ---- stagger cards ---- */
  document.querySelectorAll('.cards .card').forEach(function(c,i){ c.style.transitionDelay=(i%3*0.06)+'s'; });
  document.querySelectorAll('.values .value').forEach(function(c,i){ c.style.transitionDelay=(i*0.06)+'s'; });

})();
