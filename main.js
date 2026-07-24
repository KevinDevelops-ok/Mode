(() => {
  "use strict";

  /* Header scroll state */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* Card template helper */
  function cardHTML(article, opts = {}) {
    const { rank } = opts;
    return `
      <a class="card" href="article.html?slug=${article.slug}">
        <div class="card-media"><img src="${article.image}" alt="${article.title}" loading="lazy" /></div>
        <div class="card-body">
          ${rank ? `<span class="rank">${rank}</span>` : ""}
          <div class="card-meta">
            <span>${article.category}</span>
            <span class="dot">·</span>
            <span class="time">${article.readTime}</span>
          </div>
          <h3 class="card-title">${article.title}</h3>
          <p class="card-excerpt">${article.excerpt}</p>
        </div>
      </a>`;
  }

  if (typeof MODE_ARTICLES !== "undefined" && Array.isArray(MODE_ARTICLES)) {
    /* Featured grid */
    const featuredGrid = document.getElementById("featuredGrid");
    if (featuredGrid) {
      const featured = MODE_ARTICLES.filter((a) => a.featured).slice(0, 4);
      const filler = MODE_ARTICLES.filter((a) => !a.featured);
      while (featured.length < 4 && filler.length) featured.push(filler.shift());
      featuredGrid.innerHTML = featured.map((a) => cardHTML(a)).join("");
    }

    /* Masonry grid */
    const masonryGrid = document.getElementById("masonryGrid");
    if (masonryGrid) {
      masonryGrid.innerHTML = MODE_ARTICLES.map((a) => cardHTML(a)).join("");
    }

    /* Trending scroller */
    const trendingScroller = document.getElementById("trendingScroller");
    if (trendingScroller) {
      const trending = [...MODE_ARTICLES].slice(0, 7);
      trendingScroller.innerHTML = trending
        .map((a, i) => cardHTML(a, { rank: String(i + 1).padStart(2, "0") }))
        .join("");
    }
  }

  /* Timeline track */
  const timelineTrack = document.getElementById("timelineTrack");
  if (timelineTrack) {
    const milestones = [
      { year: "1947", title: "The New Look", copy: "A cinched waist and full skirt overturn wartime austerity and reset the silhouette of postwar fashion." },
      { year: "1966", title: "Ready-to-Wear Arrives", copy: "Couture houses launch ready-to-wear lines, opening high fashion to a far larger audience for the first time." },
      { year: "1980s", title: "Power Dressing", copy: "Structured shoulders and bold tailoring turn the suit into a symbol of ambition on both sides of the office door." },
      { year: "1990s", title: "Minimalism Takes Hold", copy: "Clean lines and quiet fabrics push back against decades of maximalism, favoring cut over decoration." },
      { year: "2000s", title: "The Logo Era", copy: "Branding becomes the loudest signal in fashion, with monograms and logomania dominating collections." },
      { year: "2010s", title: "Streetwear Meets Luxury", copy: "Sneaker collaborations and hype culture collide with heritage houses, rewriting fashion's hierarchy of value." },
      { year: "2020s", title: "Quiet Luxury & Sustainability", copy: "Craftsmanship, longevity, and traceability move to the center of the conversation, reframing what luxury means." },
    ];
    timelineTrack.innerHTML = milestones
      .map(
        (m) => `
      <div class="timeline-item">
        <span class="year">${m.year}</span>
        <h4>${m.title}</h4>
        <p>${m.copy}</p>
      </div>`
      )
      .join("");
  }

  /* Newsletter */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterNote = document.getElementById("newsletterNote");
  if (newsletterForm && newsletterNote) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletterNote.textContent = "You're on the list. Welcome to MODE.";
      newsletterNote.classList.add("success");
      newsletterForm.reset();
    });
  }

  /* Scroll reveal */
  const revealTargets = document.querySelectorAll(".reveal, .reveal-stagger");
  const strips = document.querySelectorAll(".strip");
  const allRevealEls = [...revealTargets, ...strips];

  function revealAll() {
    allRevealEls.forEach((el) => el.classList.add("is-visible"));
  }

  try {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      allRevealEls.forEach((el) => io.observe(el));
    } else {
      revealAll();
    }
  } catch (err) {
    revealAll();
  }

  window.addEventListener("load", () => {
    setTimeout(() => {
      const stillHidden = allRevealEls.some((el) => !el.classList.contains("is-visible"));
      if (stillHidden) revealAll();
    }, 1200);
  });
})();
