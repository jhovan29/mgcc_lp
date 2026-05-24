(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".scroll-progress__bar");
  const navToggle = document.querySelector(".nav__toggle");
  const navMenu = document.querySelector(".nav__menu");
  const yearEl = document.getElementById("year");
  const contactForm = document.querySelector(".contact-form");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = progress + "%";
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 40);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  /* Gospel carousel */
  const carousel = document.getElementById("gospel-carousel");
  if (carousel) {
    const track = document.getElementById("gospel-track");
    const viewport = document.getElementById("carousel-viewport");
    const slides = carousel.querySelectorAll(".gospel-slide");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const counter = document.getElementById("carousel-counter");
    const dotsContainer = document.getElementById("carousel-dots");
    const thumbs = carousel.querySelectorAll(".gospel-thumb");
    const liveRegion = document.getElementById("carousel-live");
    const total = slides.length;
    let index = 0;
    let touchStartX = 0;

    slides.forEach(function (_, i) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gospel-carousel__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Go to step " + (i + 1));
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dot.dataset.index = String(i);
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".gospel-carousel__dot");

    function getTitle(i) {
      const h3 = slides[i].querySelector("h3");
      return h3 ? h3.textContent : "Step " + (i + 1);
    }

    function goTo(newIndex, announce) {
      index = (newIndex + total) % total;
      track.style.transform = "translateX(-" + index * 100 + "%)";

      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
        slide.setAttribute("aria-hidden", i === index ? "false" : "true");
      });

      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-selected", i === index ? "true" : "false");
      });

      thumbs.forEach(function (thumb) {
        thumb.classList.toggle("is-active", Number(thumb.dataset.goto) === index + 1);
      });

      if (counter) {
        counter.textContent = index + 1 + " / " + total;
      }

      if (prevBtn) prevBtn.disabled = false;
      if (nextBtn) nextBtn.disabled = false;

      if (announce && liveRegion) {
        liveRegion.textContent = "Step " + (index + 1) + " of " + total + ": " + getTitle(index);
      }
    }

    function next() {
      goTo(index + 1, true);
    }

    function prev() {
      goTo(index - 1, true);
    }

    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goTo(Number(dot.dataset.index), true);
      });
    });

    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        goTo(Number(thumb.dataset.goto) - 1, true);
      });
    });

    if (viewport) {
      viewport.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        }
      });

      viewport.addEventListener(
        "touchstart",
        function (e) {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );

      viewport.addEventListener(
        "touchend",
        function (e) {
          const diff = touchStartX - e.changedTouches[0].screenX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) next();
            else prev();
          }
        },
        { passive: true }
      );
    }

    goTo(0, false);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = "Message Sent — Thank You!";
      btn.disabled = true;
      setTimeout(function () {
        contactForm.reset();
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    });
  }
})();
