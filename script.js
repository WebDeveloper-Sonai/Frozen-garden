const hero = document.querySelector(".hero");
const heroStage = document.querySelector(".hero-stage");
const heroImageA = document.querySelector("#heroImageA");
const heroImageB = document.querySelector("#heroImageB");
const heroCopy = document.querySelector(".hero-copy");
const slides = [
  {
    src: "img/001.jpg",
    alt: "Frozen Garden Resort landscape",
    eyebrow: "Frozen Garden Resort & Restaurants",
    firstLine: "Where nature",
    secondLine: "meets luxury.",
    description: "Discover a beautiful escape with relaxing accommodation, exceptional dining and unforgettable hospitality."
  },
  {
    src: "img/035.jpg",
    alt: "Garden resort terrace",
    eyebrow: "A sanctuary in the green",
    firstLine: "Find your quiet",
    secondLine: "in the garden.",
    description: "Wander shaded paths, breathe in the garden air and make room for slower moments."
  },
  {
    src: "img/068.jpg",
    alt: "Forest Villa at Frozen Garden Resort",
    eyebrow: "Room to settle in",
    firstLine: "A private",
    secondLine: "garden escape.",
    description: "Thoughtful accommodation and warm hospitality make every stay feel like your own."
  },
  {
    src: "img/097.jpg",
    alt: "Elegant resort dining",
    eyebrow: "The garden table",
    firstLine: "Gather around",
    secondLine: "good food.",
    description: "Enjoy seasonal flavours, generous feasts and memorable dining at Frozen Garden."
  },
  {
    src: "img/125.jpg",
    alt: "Evening ambience at the resort",
    eyebrow: "Make time for more",
    firstLine: "Stay a little",
    secondLine: "longer.",
    description: "Discover relaxing accommodation, exceptional dining and unforgettable hospitality."
  }
];
const slideNumber = document.querySelector("#slideNumber");
const eyebrow = document.querySelector("#heroEyebrow");
const titleFirst = document.querySelector("#heroTitleFirst");
const titleSecond = document.querySelector("#heroTitleSecond");
const description = document.querySelector("#heroDescription");
const indicators = [...document.querySelectorAll("[data-hero-slide]")];
const pauseButton = document.querySelector("#heroPlayPause");
let currentSlide = 0;
let activeImage = heroImageA;
let pendingLoad = 0;
let autoplayTimer;
let autoplayEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let heroVisible = true;

const stopAutoplay = () => {
  window.clearTimeout(autoplayTimer);
};

const syncAutoplayButton = () => {
  pauseButton.textContent = autoplayEnabled ? "Pause" : "Play";
  pauseButton.setAttribute("aria-label", autoplayEnabled ? "Pause slideshow" : "Play slideshow");
};

const scheduleAutoplay = () => {
  stopAutoplay();
  if (!autoplayEnabled || !heroVisible || document.hidden) return;
  autoplayTimer = window.setTimeout(() => showSlide((currentSlide + 1) % slides.length), 6000);
};

const animateCopy = () => {
  heroCopy.classList.remove("is-entering", "is-exiting");
  void heroCopy.offsetWidth;
  heroCopy.classList.add("is-entering");
  window.setTimeout(() => heroCopy.classList.remove("is-entering"), 800);
};

const showSlide = (index) => {
  const nextIndex = (index + slides.length) % slides.length;
  if (nextIndex === currentSlide) {
    scheduleAutoplay();
    return;
  }

  stopAutoplay();
  heroCopy.classList.remove("is-entering");
  heroCopy.classList.add("is-exiting");
  const slide = slides[nextIndex];
  const nextImage = activeImage === heroImageA ? heroImageB : heroImageA;
  const request = ++pendingLoad;

  nextImage.onload = () => {
    if (request !== pendingLoad) return;
    nextImage.classList.add("is-active");
    nextImage.removeAttribute("aria-hidden");
    activeImage.classList.remove("is-active");
    activeImage.setAttribute("aria-hidden", "true");
    activeImage = nextImage;
    currentSlide = nextIndex;
    slideNumber.textContent = String(nextIndex + 1).padStart(2, "0");
    eyebrow.textContent = slide.eyebrow;
    titleFirst.textContent = slide.firstLine;
    titleSecond.textContent = slide.secondLine;
    description.textContent = slide.description;
    indicators.forEach((indicator, indicatorIndex) => {
      if (indicatorIndex === nextIndex) indicator.setAttribute("aria-current", "true");
      else indicator.removeAttribute("aria-current");
    });
    animateCopy();
    scheduleAutoplay();
  };
  nextImage.onerror = () => {
    if (request !== pendingLoad) return;
    console.error(`Unable to load homepage slide: ${slide.src}`);
    animateCopy();
    scheduleAutoplay();
  };
  nextImage.alt = slide.alt;
  nextImage.removeAttribute("aria-hidden");
  nextImage.src = slide.src;
};

syncAutoplayButton();
indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => showSlide(Number(indicator.dataset.heroSlide)));
});
document.querySelector("#heroPrevious").addEventListener("click", () => showSlide(currentSlide - 1));
document.querySelector("#heroNext").addEventListener("click", () => showSlide(currentSlide + 1));
pauseButton.addEventListener("click", () => {
  autoplayEnabled = !autoplayEnabled;
  syncAutoplayButton();
  scheduleAutoplay();
});
heroStage.addEventListener("keydown", (event) => {
  if (event.target.closest("a, button, input, select, textarea")) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(currentSlide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(currentSlide + 1);
  }
});

let touchStartX = null;
heroStage.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") touchStartX = event.clientX;
});
heroStage.addEventListener("pointerup", (event) => {
  if (event.pointerType !== "touch" || touchStartX === null) return;
  const distance = event.clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(distance) < 50) return;
  showSlide(currentSlide + (distance < 0 ? 1 : -1));
});
heroStage.addEventListener("pointercancel", () => {
  touchStartX = null;
});
hero.addEventListener("mouseenter", stopAutoplay);
hero.addEventListener("mouseleave", scheduleAutoplay);
hero.addEventListener("focusin", stopAutoplay);
hero.addEventListener("focusout", (event) => {
  if (!hero.contains(event.relatedTarget)) scheduleAutoplay();
});
document.addEventListener("visibilitychange", scheduleAutoplay);
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  scheduleAutoplay();
}).observe(hero);
scheduleAutoplay();

const menuButton = document.querySelector("#menuButton");
const mobileMenu = document.querySelector("#mobileMenu");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  mobileMenu.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});
mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const localDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const checkIn = document.querySelector("#checkIn");
const checkOut = document.querySelector("#checkOut");
if (checkIn && checkOut) {
  checkIn.min = localDate(today);
  checkOut.min = localDate(tomorrow);
  checkIn.value = localDate(today);
  checkOut.value = localDate(tomorrow);
  checkIn.addEventListener("change", () => {
    const next = new Date(`${checkIn.value}T12:00:00`);
    next.setDate(next.getDate() + 1);
    checkOut.min = localDate(next);
    if (!checkOut.value || checkOut.value <= checkIn.value) checkOut.value = localDate(next);
  });
  document.querySelector("#booking").addEventListener("submit", (event) => {
    if (checkOut.value <= checkIn.value) {
      event.preventDefault();
      checkOut.setCustomValidity("Check-out must be after check-in.");
      checkOut.reportValidity();
      return;
    }
    checkOut.setCustomValidity("");
  });
  checkOut.addEventListener("change", () => checkOut.setCustomValidity(""));
}

const toast = document.querySelector("#toast");
const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3500);
};

document.querySelector("#newsletterForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Thank you. You are now on our garden letter list.");
  event.currentTarget.reset();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const galleryTrack = document.querySelector("#galleryTrack");
document.querySelector("#galleryNext")?.addEventListener("click", () => galleryTrack.scrollBy({ left: 360, behavior: "smooth" }));
document.querySelector("#galleryPrev")?.addEventListener("click", () => galleryTrack.scrollBy({ left: -360, behavior: "smooth" }));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

// Design and interaction enhancements
const scrollProgress = document.querySelector(".scroll-progress span");
const topbar = document.querySelector(".topbar");
const updateScrollEffects = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;
  if (topbar) topbar.classList.toggle("is-compact", window.scrollY > hero.offsetHeight * 0.55);
};
window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

const cursor = document.querySelector(".cursor-orbit");
if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("cursor-ready");
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll("a, button, input, select").forEach((element) => {
    element.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
    element.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
  });
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".room-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${y * -4}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".nav-book, .gold-button").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}
