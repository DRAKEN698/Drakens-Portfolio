document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // 💡 HOW TO ADD YOUR OWN IMAGES (APNI IMAGE KAISE DALEIN):
  // --------------------------------------------------------------------------
  // Har section me sirf images ki list hai. Koi nested cards ya extra modal nahi.
  // Image par click karte hi seedha fullscreen Lightbox preview khulega.
  //
  // Apni local image dalne ke liye "images" folder me photo rakhein aur likhein:
  //   { src: "images/my-brand-1.jpg" },
  // Ya online URL dalein:
  //   { src: "https://your-domain.com/photo.jpg" },
  // ==========================================================================

  // 1. Section 01: BRANDING & IDENTITY
  const brandingIdentityImages = [
    { src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop" },
  ];

  // 2. Section 02: LOGO & MARK DESIGN
  const logoMarkDesignImages = [
    { src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800&auto=format&fit=crop" },
  ];

  // 3. Section 03: VISUAL SYSTEMS & TYPOGRAPHY
  const visualSystemsImages = [
    { src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop" },
  ];

  // 4. Section 04: PACKAGING & PRINT COLLATERAL
  const packagingPrintImages = [
    { src: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop" },
  ];

  // 5. Section 05: BRAND GUIDELINES & ROLLOUTS
  const brandGuidelinesImages = [
    { src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop" },
    { src: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=800&auto=format&fit=crop" },
  ];

  // ==========================================================================
  // FULLSCREEN LIGHTBOX (DIRECT PREVIEW ON IMAGE CLICK)
  // ==========================================================================
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxTrack = document.getElementById("lightbox-track");
  const lightboxInfo = document.getElementById("lightbox-info");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxCurrentIndex = 0;
  let lightboxImages = [];

  function openLightbox(images, startIndex, sectionTitle) {
    lightboxImages = images;
    lightboxCurrentIndex = startIndex || 0;
    lightboxInfo.textContent = sectionTitle || "BRANDING & IDENTITY";

    const hasMultiple = images.length > 1;
    if (lightboxPrev && lightboxNext) {
      lightboxPrev.style.display = hasMultiple ? "flex" : "none";
      lightboxNext.style.display = hasMultiple ? "flex" : "none";
    }
    if (lightboxCounter) {
      lightboxCounter.style.display = hasMultiple ? "block" : "none";
    }

    lightboxTrack.innerHTML = "";
    images.forEach((src, idx) => {
      const slide = document.createElement("div");
      slide.className = "lightbox-slide";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${sectionTitle || "Brand Identity"} - Image ${idx + 1}`;
      slide.appendChild(img);
      lightboxTrack.appendChild(slide);
    });

    updateLightboxSlide();
    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxSlide() {
    if (lightboxCurrentIndex < 0) lightboxCurrentIndex = 0;
    if (lightboxCurrentIndex >= lightboxImages.length) {
      lightboxCurrentIndex = lightboxImages.length - 1;
    }

    lightboxTrack.style.transition =
      "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
    lightboxTrack.style.transform = `translateX(-${lightboxCurrentIndex * 100}%)`;
    lightboxCounter.textContent = `${lightboxCurrentIndex + 1} / ${lightboxImages.length}`;
  }

  lightboxClose.addEventListener("click", closeLightbox);

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal || e.target.classList.contains("lightbox-slide")) {
      closeLightbox();
    }
  });

  lightboxPrev.addEventListener("click", () => {
    if (lightboxCurrentIndex > 0) {
      lightboxCurrentIndex--;
      updateLightboxSlide();
    }
  });

  lightboxNext.addEventListener("click", () => {
    if (lightboxCurrentIndex < lightboxImages.length - 1) {
      lightboxCurrentIndex++;
      updateLightboxSlide();
    }
  });

  // Touch Swipe for Lightbox
  let lbTouchStartX = 0;
  let lbDeltaX = 0;

  lightboxTrack.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      lbTouchStartX = e.touches[0].clientX;
      lbDeltaX = 0;
      lightboxTrack.style.transition = "none";
    },
    { passive: true },
  );

  lightboxTrack.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1) return;
      lbDeltaX = e.touches[0].clientX - lbTouchStartX;
      const baseOffset = -lightboxCurrentIndex * 100;
      const pxOffset = (lbDeltaX / lightboxTrack.offsetWidth) * 100;
      lightboxTrack.style.transform = `translateX(${baseOffset + pxOffset}%)`;
    },
    { passive: true },
  );

  lightboxTrack.addEventListener("touchend", () => {
    if (Math.abs(lbDeltaX) > 40) {
      if (lbDeltaX < 0 && lightboxCurrentIndex < lightboxImages.length - 1) {
        lightboxCurrentIndex++;
      } else if (lbDeltaX > 0 && lightboxCurrentIndex > 0) {
        lightboxCurrentIndex--;
      }
    }
    updateLightboxSlide();
    lbDeltaX = 0;
  });

  // ==========================================================================
  // RENDER IMAGES IN EACH SECTION CAROUSEL (IMAGES ONLY - DIRECT LIGHTBOX)
  // ==========================================================================
  function renderImages(trackId, data, sectionTitle) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const sectionImages = data
      .map((item) => (typeof item === "string" ? item : item.src))
      .filter(Boolean);

    sectionImages.forEach((imgSrc, index) => {
      const itemEl = document.createElement("div");
      itemEl.className = "grid-item";
      itemEl.innerHTML = `
        <div class="grid-image-wrap">
            <img src="${imgSrc}" alt="${sectionTitle} - Image ${index + 1}" loading="lazy">
        </div>
      `;

      itemEl.addEventListener("click", () => {
        openLightbox(sectionImages, index, sectionTitle);
      });

      track.appendChild(itemEl);
    });
  }

  // Render all five sections
  renderImages("carousel-track", brandingIdentityImages, "01 BRANDING & IDENTITY");
  renderImages("carousel-track-2", logoMarkDesignImages, "02 LOGO & MARK DESIGN");
  renderImages("carousel-track-3", visualSystemsImages, "03 VISUAL SYSTEMS & TYPOGRAPHY");
  renderImages("carousel-track-4", packagingPrintImages, "04 PACKAGING & PRINT COLLATERAL");
  renderImages("carousel-track-5", brandGuidelinesImages, "05 BRAND GUIDELINES & ROLLOUTS");

  // ==========================================================================
  // ARROW SCROLLING LOGIC FOR ALL SECTIONS
  // ==========================================================================
  function setupArrowControls(prevBtnId, nextBtnId, trackId) {
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const track = document.getElementById(trackId);

    if (!prevBtn || !nextBtn || !track) return;

    nextBtn.addEventListener("click", () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
      }
    });

    prevBtn.addEventListener("click", () => {
      if (track.scrollLeft <= 10) {
        const maxScroll = track.scrollWidth - track.clientWidth;
        track.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
      }
    });

    // Auto hide arrows if all images fit in one frame
    const updateArrows = () => {
      const canScroll = track.scrollWidth > track.clientWidth + 5;
      prevBtn.style.display = canScroll ? "flex" : "none";
      nextBtn.style.display = canScroll ? "flex" : "none";
    };
    requestAnimationFrame(updateArrows);
    window.addEventListener("resize", updateArrows);
  }

  setupArrowControls("prev-btn", "next-btn", "carousel-track");
  setupArrowControls("prev-btn-2", "next-btn-2", "carousel-track-2");
  setupArrowControls("prev-btn-3", "next-btn-3", "carousel-track-3");
  setupArrowControls("prev-btn-4", "next-btn-4", "carousel-track-4");
  setupArrowControls("prev-btn-5", "next-btn-5", "carousel-track-5");

  // ==========================================================================
  // ONE-SECTION-AT-A-TIME SCROLL CONTROLLER & SCROLL REVEAL ANIMATIONS
  // ==========================================================================
  const sections = document.querySelectorAll(".gallery-section");
  const indicatorDots = document.querySelectorAll(".indicator-dot");
  let currentSectionIndex = 0;
  let isScrollLocked = false;
  let lockTimer = null;

  function updateActiveIndicator(index) {
    indicatorDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    currentSectionIndex = index;
    isScrollLocked = true;
    updateActiveIndicator(index);

    sections[index].scrollIntoView({ behavior: "smooth" });

    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => {
      isScrollLocked = false;
    }, 750);
  }

  // Click on indicator dots
  indicatorDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIdx = parseInt(dot.getAttribute("data-index"), 10);
      scrollToSection(targetIdx);
    });
  });

  // IntersectionObserver for scroll-reveal animations & updating indicator
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const idx = parseInt(entry.target.getAttribute("data-index"), 10);
          if (!isNaN(idx) && !isScrollLocked) {
            currentSectionIndex = idx;
            updateActiveIndicator(idx);
          }
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  // Wheel listener: Advance exactly one section at a time
  window.addEventListener(
    "wheel",
    (e) => {
      if (lightboxModal && lightboxModal.classList.contains("active")) {
        return;
      }

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 20) return;

      e.preventDefault();

      if (isScrollLocked) return;

      if (e.deltaY > 0) {
        if (currentSectionIndex < sections.length - 1) {
          scrollToSection(currentSectionIndex + 1);
        }
      } else if (e.deltaY < 0) {
        if (currentSectionIndex > 0) {
          scrollToSection(currentSectionIndex - 1);
        }
      }
    },
    { passive: false },
  );

  // Keyboard navigation for lightbox & sections
  window.addEventListener("keydown", (e) => {
    if (lightboxModal && lightboxModal.classList.contains("active")) {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        if (lightboxCurrentIndex > 0) {
          lightboxCurrentIndex--;
          updateLightboxSlide();
        }
      } else if (e.key === "ArrowRight") {
        if (lightboxCurrentIndex < lightboxImages.length - 1) {
          lightboxCurrentIndex++;
          updateLightboxSlide();
        }
      }
      return;
    }

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      if (currentSectionIndex < sections.length - 1) {
        e.preventDefault();
        scrollToSection(currentSectionIndex + 1);
      }
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      if (currentSectionIndex > 0) {
        e.preventDefault();
        scrollToSection(currentSectionIndex - 1);
      }
    }
  });
});
