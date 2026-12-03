/* ==========================================================================
   Hiway Automobile — Interactive Controls
   Hero Slider, Testimonial Slider, FAQ Accordion, Mobile Menu, Gallery Lightbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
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
  }

  startHeroAutoplay();

  // 3. Testimonial Slider
  const testimonialTrack = document.getElementById("testimonialTrack");
  const testimonialSlides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const testimonialDots = Array.from(document.querySelectorAll(".testimonial-dot"));
  const testimonialPrev = document.getElementById("testimonialPrev");
  const testimonialNext = document.getElementById("testimonialNext");
  let testimonialIndex = 0;
  let testimonialTimer = null;

  function showTestimonial(index) {
    if (!testimonialTrack || !testimonialSlides.length) return;
    testimonialIndex = (index + testimonialSlides.length) % testimonialSlides.length;
    testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;

    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === testimonialIndex);
    });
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

  testimonialDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showTestimonial(Number(dot.dataset.index));
      startTestimonialAutoplay();
    });
  });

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
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(card) {
    const img = card.querySelector("img");
    const cap = card.querySelector(".gallery-caption");
    if (!img || !lightbox || !lightboxImg) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = cap ? cap.textContent : img.alt;
    }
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
