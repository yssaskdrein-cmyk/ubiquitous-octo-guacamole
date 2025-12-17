// highlight active menu based on current file
(function(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });

  // Smooth scroll for on-page anchors (if any)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener("click",(e)=>{
      const id = a.getAttribute("href");
      const el = document.querySelector(id);
      if(!el) return;
      e.preventDefault();
      el.scrollIntoView({behavior:"smooth"});
    });
  });

  // Reveal on scroll
  const els = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && els.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          en.target.classList.add("show");
          io.unobserve(en.target);
        }
      });
    }, {threshold: 0.12});
    els.forEach(el=>io.observe(el));
  } else {
    els.forEach(el=>el.classList.add("show"));
  }

  // Simple lightbox for elements with data-lightbox
  const lb = document.querySelector(".lightbox");
  if(lb){
    const img = lb.querySelector("img");
    const cap = lb.querySelector("[data-cap]");
    const closeBtn = lb.querySelector("[data-close]");
    const open = (src, caption) => {
      img.src = src;
      cap.textContent = caption || "Lampiran";
      lb.classList.add("show");
      document.body.style.overflow="hidden";
    };
    const close = () => {
      lb.classList.remove("show");
      img.src = "";
      document.body.style.overflow="";
    };
    document.querySelectorAll("[data-lightbox]").forEach(card=>{
      card.addEventListener("click", ()=>{
        open(card.getAttribute("data-src"), card.getAttribute("data-caption"));
      });
    });
    closeBtn?.addEventListener("click", close);
    lb.addEventListener("click", (e)=>{ if(e.target === lb) close(); });
    window.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });
  }
})();