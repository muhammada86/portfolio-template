import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function initMotionAndInteractions() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // 1. Snappy Lenis Smooth Scroll synced with GSAP ScrollTrigger
  let lenis: Lenis | null = null;
  if (!prefersReducedMotion) {
    lenis = new Lenis({
      lerp: 0.16,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Creative Bold Marker Line (glides cleanly underneath each key heading via GPU transform + scaleX)
  const marker = document.getElementById("guiding-marker");
  let setMarkerX: ((v: number) => void) | null = null;
  let setMarkerY: ((v: number) => void) | null = null;
  let setMarkerScaleX: ((v: number) => void) | null = null;

  if (marker) {
    gsap.set(marker, { x: 0, y: 0, scaleX: 0.6, opacity: 0 });
    setMarkerX = gsap.quickTo(marker, "x", { duration: 0.45, ease: "power3.out" });
    setMarkerY = gsap.quickTo(marker, "y", { duration: 0.45, ease: "power3.out" });
    setMarkerScaleX = gsap.quickTo(marker, "scaleX", { duration: 0.45, ease: "power3.out" });
  }

  const moveMarkerToElement = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const targetW = Math.min(340, Math.max(96, r.width * 0.55));
    setMarkerX?.(r.left);
    setMarkerY?.(r.bottom + 4);
    setMarkerScaleX?.(targetW / 220);
  };

  // 2. Sticky 3-Stage Cinematic Hero (0% Blank -> 0..45% Face Only -> 45..95% Name & Info)
  // Driven directly by ScrollTrigger over the 280svh sticky runway (reversible down & up!)
  const heroSection = document.getElementById("cinematic-hero");
  const awareness = document.getElementById("stage-awareness");
  const portraitWrap = document.getElementById("hero-portrait-wrap");
  const heroKatana = document.getElementById("hero-katana");
  const heroIdentity = document.getElementById("hero-identity");
  const siteHeader = document.getElementById("site-header");

  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  if (heroSection && portraitWrap && heroIdentity) {
    if (prefersReducedMotion) {
      if (awareness) awareness.style.display = "none";
      portraitWrap.style.opacity = "1";
      portraitWrap.style.clipPath = "circle(140% at 73% 30%)";
      heroIdentity.style.opacity = "1";
      heroIdentity.style.transform = "translateY(0)";
      if (siteHeader) {
        siteHeader.style.opacity = "1";
        siteHeader.style.pointerEvents = "auto";
      }
      document.getElementById("floating-whatsapp")?.setAttribute("data-visible", "true");
    } else {
      // GPU-only crisp opening entrance animation for Stage 0 hook
      const openingFrame = document.getElementById("opening-frame");
      if (openingFrame && window.scrollY < 40) {
        const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        introTl
          .from(openingFrame, { scale: 0.94, opacity: 0, duration: 0.65 })
          .from("[data-intro-line]", { yPercent: 105, duration: 0.7, stagger: 0.1 }, "-=0.4")
          .from("[data-intro-fade]", { y: 12, opacity: 0, duration: 0.55, stagger: 0.08 }, "-=0.4");
      }

      const updateHeroProgress = (p: number) => {
        const isDesktop = window.innerWidth >= 1024;
        // Center spotlight directly on Muhammad Aqib's face in the transparent desk PNG
        const cx = isDesktop ? 72 : 53;
        const cy = isDesktop ? 31 : 54;

        // Stage 0 -> 1 (0.00 -> 0.16): Viewfinder expands & fades away cleanly
        if (awareness) {
          const awOp = 1 - clamp01(p / 0.16);
          awareness.style.opacity = String(awOp);
          awareness.style.transform = `scale(${(1 + (1 - awOp) * 0.25).toFixed(3)})`;
        }

        // Stage 1 (0.04 -> 0.48): ONLY your face reveals inside a crisp expanding spotlight circle
        const faceP = clamp01((p - 0.04) / 0.42);
        const fullP = clamp01((p - 0.48) / 0.36);

        const radius = faceP * 32 + fullP * 110; // 0% -> 32% (face only) -> 142% (full widescreen)
        const portraitOpacity = clamp01((p - 0.03) / 0.14);

        portraitWrap.style.opacity = String(portraitOpacity);
        portraitWrap.style.clipPath = `circle(${radius.toFixed(1)}% at ${cx}% ${cy}%)`;

        // Katana slash flashes diagonally between Face Reveal and Name Reveal (0.44 -> 0.68)
        if (heroKatana) {
          const slashIn = clamp01((p - 0.44) / 0.1);
          const slashOut = 1 - clamp01((p - 0.58) / 0.12);
          heroKatana.style.opacity = String(slashIn * slashOut);
          heroKatana.style.transform = `rotate(-12deg) scaleX(${slashIn.toFixed(3)})`;
        }

        // Stage 2 (0.50 -> 0.84): Name & Identity smoothly rise into view
        const idP = clamp01((p - 0.5) / 0.32);
        heroIdentity.style.opacity = String(idP);
        heroIdentity.style.transform = `translateY(${lerp(36, 0, idP).toFixed(1)}px)`;

        // Header glides in alongside Identity
        if (siteHeader) {
          const headP = clamp01((p - 0.56) / 0.2);
          siteHeader.style.opacity = String(headP);
          siteHeader.style.pointerEvents = headP > 0.5 ? "auto" : "none";
        }

        // Bold Marker sweeps cleanly underneath Muhammad Aqib once identity appears
        if (marker) {
          const markerOp = clamp01((p - 0.62) / 0.18);
          marker.style.opacity = String(markerOp);
          if (markerOp > 0.05) {
            const idH1 = heroIdentity.querySelector("h1");
            if (idH1) moveMarkerToElement(idH1);
          }
        }
      };

      const floatingWhatsapp = document.getElementById("floating-whatsapp");
      const focusTargets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-focus-target]")
      );

      const syncHeroFromWindow = () => {
        const rect = heroSection.getBoundingClientRect();
        const scrollable = Math.max(1, heroSection.offsetHeight - window.innerHeight);
        const progress = clamp01(-rect.top / scrollable);
        updateHeroProgress(progress);

        // Show bottom-left floating WhatsApp icon once user passes Hero
        const passedHero = rect.bottom <= window.innerHeight * 0.92;
        if (floatingWhatsapp) {
          floatingWhatsapp.setAttribute("data-visible", String(passedHero));
        }

        // After passing Hero, smoothly sweep the bold marker underneath the active key heading
        if (passedHero && focusTargets.length > 0) {
          let bestEl: HTMLElement | null = null;
          let bestDist = Infinity;
          const anchorY = window.innerHeight * 0.42;

          for (const el of focusTargets) {
            const r = el.getBoundingClientRect();
            if (r.bottom > 40 && r.top < window.innerHeight - 40) {
              const dist = Math.abs(r.top + r.height * 0.5 - anchorY);
              if (dist < bestDist) {
                bestDist = dist;
                bestEl = el;
              }
            }
          }

          if (bestEl && marker) {
            marker.style.opacity = "0.95";
            moveMarkerToElement(bestEl);
          }
        }
      };

      // Throttle scroll sync to 1 call per animation frame (no duplicate Lenis + native thrashing)
      let scrollRaf = 0;
      const scheduleSync = () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          syncHeroFromWindow();
        });
      };

      window.addEventListener("scroll", scheduleSync, { passive: true });
      window.addEventListener("resize", scheduleSync, { passive: true });

      // Initialize at current scroll position
      syncHeroFromWindow();
    }
  }

  // 4. Katana Sword Diagonal Cuts (Slice on scroll down, rewind on scroll up)
  if (!prefersReducedMotion) {
    document.querySelectorAll<HTMLElement>("[data-katana-cut]").forEach((cut) => {
      const lines = cut.querySelectorAll(".katana-line");
      gsap.to(lines, {
        scaleX: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cut,
          start: "top 88%",
          end: "top 45%",
          scrub: 0.4,
        },
      });
    });

    // 5. Reversible Scroll-Down & Scroll-Up Content Reveals
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      const delay = parseFloat(el.dataset.delay || "0");
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }

  // 6. Dynamic Island Header: Live Circular Portrait Progress + Sliding Pill + Active Chapter
  const avatarRing = document.getElementById("avatar-progress-ring");
  const activeChapterEl = document.getElementById("nav-active-chapter");
  const navRail = document.getElementById("nav-links-rail");
  const slidingPill = document.getElementById("nav-sliding-pill");
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));

  const ringCircumference = 113.1; // 2 * PI * 18
  const updateAvatarProgress = () => {
    if (!avatarRing) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = clamp01(window.scrollY / maxScroll);
    avatarRing.setAttribute("stroke-dashoffset", String((ringCircumference * (1 - pct)).toFixed(2)));
  };
  window.addEventListener("scroll", updateAvatarProgress, { passive: true });
  updateAvatarProgress();

  // GPU sliding pill under hovered / active nav link
  let activeNavEl: HTMLAnchorElement | null = null;
  let setPillX: ((v: number) => void) | null = null;
  let setPillScaleX: ((v: number) => void) | null = null;

  if (slidingPill && navRail) {
    setPillX = gsap.quickTo(slidingPill, "x", { duration: 0.3, ease: "power3.out" });
    setPillScaleX = gsap.quickTo(slidingPill, "scaleX", { duration: 0.3, ease: "power3.out" });

    const movePillTo = (el: HTMLAnchorElement | null) => {
      if (!el || !navRail) {
        slidingPill.style.opacity = "0";
        return;
      }
      const railRect = navRail.getBoundingClientRect();
      const linkRect = el.getBoundingClientRect();
      slidingPill.style.opacity = "1";
      setPillX?.(linkRect.left - railRect.left);
      setPillScaleX?.(linkRect.width / 96);
    };

    navLinks.forEach((link) => {
      link.addEventListener("pointerenter", () => movePillTo(link));
    });
    navRail.addEventListener("pointerleave", () => movePillTo(activeNavEl));

    // Track active chapter on scroll down & up
    const chapters: { id: string; label: string }[] = [
      { id: "cinematic-hero", label: "Encipherer" },
      { id: "scaneet", label: "Scaneet OS" },
      { id: "kadenio", label: "Kadenio" },
      { id: "saas-suite", label: "SaaS Suite" },
      { id: "other-works", label: "Other Works" },
      { id: "background", label: "2017 – Present" },
      { id: "contact", label: "Let's Talk" },
    ];

    chapters.forEach((ch) => {
      const sec = document.getElementById(ch.id);
      if (!sec) return;
      const activate = () => {
        if (activeChapterEl) activeChapterEl.textContent = ch.label;
        const match = navLinks.find((l) => l.dataset.navLink === ch.id) || null;
        activeNavEl = match;
        navLinks.forEach((l) => {
          l.classList.toggle("text-[#f1f5f9]", l === match);
          l.classList.toggle("text-[#94a3b8]", l !== match);
        });
        movePillTo(match);
      };

      ScrollTrigger.create({
        trigger: sec,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: activate,
        onEnterBack: activate,
      });
    });
  }

  const menuBtn = document.getElementById("mobile-menu-btn");
  const fullscreenMenu = document.getElementById("fullscreen-menu");
  const menuLinks = document.querySelectorAll<HTMLElement>("[data-menu-item]");

  const setMenuOpen = (open: boolean) => {
    if (!fullscreenMenu || !menuBtn) return;
    fullscreenMenu.setAttribute("data-open", String(open));
    fullscreenMenu.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));

    if (open) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
      if (!prefersReducedMotion) {
        gsap.fromTo(
          menuLinks,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.055, ease: "power3.out", delay: 0.08 }
        );
      }
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
  };

  menuBtn?.addEventListener("click", () => {
    setMenuOpen(fullscreenMenu?.getAttribute("data-open") !== "true");
  });

  // Smooth anchor scrolling
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();

      if (fullscreenMenu?.getAttribute("data-open") === "true") setMenuOpen(false);
      if (lenis) lenis.scrollTo(targetEl as HTMLElement, { offset: -72 });
      else targetEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 7. Top Scroll Progress Hairline
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
      },
    });
  }

  // 8. Custom Physics Cursor (Desktop)
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");

  if (
    dot &&
    ring &&
    !prefersReducedMotion &&
    window.matchMedia("(pointer: fine)").matches &&
    window.innerWidth >= 1024
  ) {
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(ring, { xPercent: -50, yPercent: -50, scale: 0.48 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let cursorVisible = false;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!cursorVisible) {
          dot.style.opacity = "1";
          ring.style.opacity = "1";
          cursorVisible = true;
        }
        xDot(e.clientX);
        yDot(e.clientY);
        xRing(e.clientX);
        yRing(e.clientY);
      },
      { passive: true }
    );

    document.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", () => {
        if (label) label.textContent = el.dataset.cursor || "Open";
        ring.setAttribute("data-state", "active");
        gsap.to(ring, { scale: 1, duration: 0.25, ease: "power2.out" });
      });
      el.addEventListener("pointerleave", () => {
        ring.setAttribute("data-state", "default");
        gsap.to(ring, { scale: 0.48, duration: 0.25, ease: "power2.out" });
      });
    });
  }

  // 9. Magnetic CTAs (Desktop)
  if (!prefersReducedMotion && window.innerWidth >= 1024) {
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: relX * 0.2, y: relY * 0.2, duration: 0.3, ease: "power2.out" });
      });
      btn.addEventListener("pointerleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
      });
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fullscreenMenu?.getAttribute("data-open") === "true") {
      setMenuOpen(false);
    }
  });

  document.getElementById("back-to-top")?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
