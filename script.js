/* ==========================================================================
   Hiway Automobile — Interactive Controls
   Hero Slider, Testimonial Slider, FAQ Accordion, Mobile Menu, Gallery Lightbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("is-open") && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function addSwipeSupport(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener("touchstart", (e) => {
      if (!e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  // 2. Hero Banner Slider (3 Slides)
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroDots = Array.from(document.querySelectorAll(".hero-dot"));
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  const heroSection = document.querySelector(".hero-slider");
  let heroIndex = 0;
  let heroTimer = null;

  function showHeroSlide(index) {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      const active = i === heroIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    heroDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === heroIndex);
    });
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = setInterval(() => {
      showHeroSlide(heroIndex + 1);
    }, 5500);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (heroPrev) {
    heroPrev.addEventListener("click", () => {
      showHeroSlide(heroIndex - 1);
      startHeroAutoplay();
    });
  }

  if (heroNext) {
    heroNext.addEventListener("click", () => {
      showHeroSlide(heroIndex + 1);
      startHeroAutoplay();
    });
  }

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.slide);
      showHeroSlide(target);
      startHeroAutoplay();
    });
  });

  if (heroSection) {
    heroSection.addEventListener("mouseenter", stopHeroAutoplay);
    heroSection.addEventListener("mouseleave", startHeroAutoplay);
    addSwipeSupport(
      heroSection,
      () => { showHeroSlide(heroIndex + 1); startHeroAutoplay(); },
      () => { showHeroSlide(heroIndex - 1); startHeroAutoplay(); }
    );
  }

  startHeroAutoplay();

  // 3. Testimonial Slider (2 cards in a row on desktop, 1 on mobile)
  const testimonialViewport = document.querySelector(".testimonial-viewport");
  const testimonialTrack = document.getElementById("testimonialTrack");
  const testimonialSlides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const testimonialDotsWrap = document.getElementById("testimonialDots");
  const testimonialPrev = document.getElementById("testimonialPrev");
  const testimonialNext = document.getElementById("testimonialNext");
  let testimonialIndex = 0;
  let testimonialTimer = null;

  function getTestimonialVisibleCount() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function getTestimonialTotalPages() {
    return Math.max(1, Math.ceil(testimonialSlides.length / getTestimonialVisibleCount()));
  }

  function renderTestimonialDots() {
    if (!testimonialDotsWrap) return;
    const totalPages = getTestimonialTotalPages();
    testimonialDotsWrap.innerHTML = "";
    for (let i = 0; i < totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.className = "testimonial-dot" + (i === testimonialIndex ? " is-active" : "");
      btn.dataset.index = String(i);
      btn.setAttribute("aria-label", `Show review group ${i + 1}`);
      btn.addEventListener("click", () => {
        showTestimonial(i);
        startTestimonialAutoplay();
      });
      testimonialDotsWrap.appendChild(btn);
    }
  }

  function showTestimonial(index) {
    if (!testimonialTrack || !testimonialViewport || !testimonialSlides.length) return;
    const totalPages = getTestimonialTotalPages();
    testimonialIndex = ((index % totalPages) + totalPages) % totalPages;

    const gap = parseFloat(getComputedStyle(testimonialTrack).gap) || 0;
    const offset = testimonialIndex * (testimonialViewport.clientWidth + gap);
    testimonialTrack.style.transform = `translateX(-${offset}px)`;

    if (testimonialDotsWrap) {
      Array.from(testimonialDotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle("is-active", i === testimonialIndex);
      });
    }
  }

  function startTestimonialAutoplay() {
    stopTestimonialAutoplay();
    testimonialTimer = setInterval(() => {
      showTestimonial(testimonialIndex + 1);
    }, 6000);
  }

  function stopTestimonialAutoplay() {
    if (testimonialTimer) {
      clearInterval(testimonialTimer);
      testimonialTimer = null;
    }
  }

  if (testimonialPrev) {
    testimonialPrev.addEventListener("click", () => {
      showTestimonial(testimonialIndex - 1);
      startTestimonialAutoplay();
    });
  }

  if (testimonialNext) {
    testimonialNext.addEventListener("click", () => {
      showTestimonial(testimonialIndex + 1);
      startTestimonialAutoplay();
    });
  }

  addSwipeSupport(
    testimonialViewport,
    () => { showTestimonial(testimonialIndex + 1); startTestimonialAutoplay(); },
    () => { showTestimonial(testimonialIndex - 1); startTestimonialAutoplay(); }
  );

  window.addEventListener("resize", () => {
    renderTestimonialDots();
    showTestimonial(testimonialIndex);
  });

  renderTestimonialDots();
  showTestimonial(0);
  startTestimonialAutoplay();

  // 4. FAQ Accordion
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 5. Gallery Lightbox
  const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(card) {
    const img = card.querySelector("img");
    if (!img || !lightbox || !lightboxImg) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("is-open");
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove("is-open");
    }
  }

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 6. Dynamic Copyright Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
