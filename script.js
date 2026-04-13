// LENIS SMOOTH SCROLL
const lenis = new Lenis({ lerp: 0.08 });
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// CURSOR
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.25,
    ease: "power3.out"
  });
});

document.querySelectorAll(".magnetic").forEach(el => {
  el.addEventListener("mouseenter", () => gsap.to(cursor, { scale: 3 }));
  el.addEventListener("mouseleave", () => gsap.to(cursor, { scale: 1 }));
});

// GSAP
gsap.registerPlugin(ScrollTrigger);

// HERO
gsap.from(".hero-main", {
  y: 120,
  opacity: 0,
  duration: 1.3,
  ease: "power3.out",
  clearProps: "opacity"
});

// BENTO CARDS
gsap.utils.toArray(".bento-card").forEach(card => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%"
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    clearProps: "opacity"
  });
});

// PRODUCTS
gsap.from(".product-item", {
  scrollTrigger: {
    trigger: "#products",
    start: "top 75%"
  },
  x: -100,
  opacity: 0,
  stagger: 0.2,
  duration: 1,
  ease: "expo.out",
  clearProps: "opacity"
});

// QUALITY
gsap.from(".quality-card", {
  scrollTrigger: {
    trigger: ".quality-card",
    start: "top 80%",
    once: true
  },
  y: 80,
  scale: 0.96,
  opacity: 0,
  duration: 1.3,
  ease: "power3.out",
  clearProps: "opacity,transform"
});


/// ===============================
// MARKETING / CONTACT CARD LOGIC
// ===============================

const marketingCards = document.getElementById("marketing-cards");
const contactCards = document.getElementById("contact-cards");
const contactSection = document.getElementById("contact");

let isNavClick = false;

// DEFAULT STATE
contactCards.classList.remove("hidden");
marketingCards.classList.add("hidden");

// MARKETING CLICK
document.getElementById("nav-marketing").addEventListener("click", () => {
  isNavClick = true;

  marketingCards.classList.remove("hidden");
  contactCards.classList.add("hidden");

  lenis.scrollTo(contactSection, { offset: -120 });

  // allow observer again after scroll finishes
  setTimeout(() => {
    isNavClick = false;
  }, 700);
});

// CONTACT CLICK
document.getElementById("nav-contact").addEventListener("click", () => {
  isNavClick = true;

  contactCards.classList.remove("hidden");
  marketingCards.classList.add("hidden");

  lenis.scrollTo(contactSection, { offset: -120 });

  setTimeout(() => {
    isNavClick = false;
  }, 700);
});

// OBSERVER — ONLY FOR MANUAL SCROLL
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !isNavClick) {
      contactCards.classList.remove("hidden");
      marketingCards.classList.add("hidden");
    }
  },
  { threshold: 0.45 }
);

observer.observe(contactSection);



// BACKGROUND GLOBE ROTATION
gsap.to(".bg-globe img", {
    rotation: 360,
    duration: 30,     // very slow = premium
    repeat: -1,
    ease: "linear"
  });
  
  
