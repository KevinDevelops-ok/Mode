(() => {
  "use strict";

  if (typeof MODE_ARTICLES === "undefined" || !Array.isArray(MODE_ARTICLES) || MODE_ARTICLES.length === 0) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  
  let article = null;
  if (slug && typeof modeGetArticleBySlug === "function") {
    article = modeGetArticleBySlug(slug);
  }
  if (!article) {
    article = MODE_ARTICLES[0];
  }

  const idx = MODE_ARTICLES.findIndex((a) => a.id === article.id);
  const safeIdx = idx >= 0 ? idx : 0;
  const prevArticle = MODE_ARTICLES[(safeIdx - 1 + MODE_ARTICLES.length) % MODE_ARTICLES.length];
  const nextArticle = MODE_ARTICLES[(safeIdx + 1) % MODE_ARTICLES.length];

  document.title = `${article.title} — MODE`;
  
  const desc = document.getElementById("pageDescription");
  if (desc) {
    desc.setAttribute("content", article.excerpt);
  }
  
  const pageTitle = document.getElementById("pageTitle");
  if (pageTitle) {
    pageTitle.textContent = `${article.title} — MODE`;
  }

  const articleRoot = document.getElementById("articleRoot");
  if (!articleRoot) return;

  /* Related articles logic */
  const related = MODE_ARTICLES.filter((a) => a.id !== article.id && a.category === article.category);
  const others = MODE_ARTICLES.filter((a) => a.id !== article.id && a.category !== article.category);
  const relatedList = [...related, ...others].slice(0, 3);

  function paragraphHTML(text, isFirst) {
    if (text.startsWith("PULLQUOTE::")) {
      return `<blockquote class="pull-quote">${text.replace("PULLQUOTE::", "")}</blockquote>`;
    }
    return `<p class="${isFirst ? "drop-cap" : ""}">${text}</p>`;
  }

  let firstParaSeen = false;
  const bodyHTML = article.body
    .map((block) => {
      const isFirst = !firstParaSeen && !block.startsWith("PULLQUOTE::");
      if (isFirst) firstParaSeen = true;
      return paragraphHTML(block, isFirst);
    })
    .join("");

  const relatedHTML = relatedList
    .map(
      (a) => `
    <a class="related-item" href="article.html?slug=${a.slug}">
      <img src="${a.image}" alt="${a.title}" loading="lazy" />
      <div>
        <span class="cat">${a.category}</span>
        <h6>${a.title}</h6>
      </div>
    </a>`
    )
    .join("");

  articleRoot.innerHTML = `
    <div class="article-hero">
      <img src="${article.heroImage}" alt="${article.title}" />
      <div class="ambient-strips"><span></span><span></span><span></span></div>
      <div class="article-hero-content">
        <div class="card-meta">
          <span>${article.category}</span>
          <span class="dot">·</span>
          <span class="time">${article.date}</span>
          <span class="dot">·</span>
          <span class="time">${article.readTime}</span>
        </div>
        <h1>${article.title}</h1>
      </div>
    </div>

    <div class="article-layout">
      <div class="article-body">
        ${bodyHTML}
      </div>
      <aside class="article-sidebar">
        <div class="sidebar-sticky">
          <div class="sidebar-block">
            <h5>Related Stories</h5>
            ${relatedHTML}
          </div>
          <div class="sidebar-block">
            <h5>Share This Story</h5>
            <div class="share-row">
              <a href="#" aria-label="Share on X"><svg viewBox="0 0 24 24"><path d="M17.5 3h3l-7 8 8 10h-6.4l-5-6.3L3.8 21H.8l7.5-8.6L.6 3H7l4.6 5.8L17.5 3zm-1.1 16h1.8L7.7 5H5.8l10.6 14z"/></svg></a>
              <a href="#" aria-label="Share on Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.1-.8-.2-2 0-2.9l1.3-5.6s-.3-.7-.3-1.6c0-1.5.9-2.7 2-2.7.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-1 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8-3.1 0-5 2.3-5 4.8 0 .9.3 1.5.7 2 .2.2.2.3.1.5l-.3 1c-.1.3-.3.4-.6.3-1.6-.7-2.3-2.4-2.3-4.4 0-3.3 2.8-7.2 8.3-7.2 4.4 0 7.4 3.2 7.4 6.7 0 4.5-2.4 7.9-6 7.9-1.2 0-2.3-.6-2.7-1.4l-.8 3c-.2.9-.7 1.9-1.1 2.6.9.3 1.9.4 2.9.4 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg></a>
              <a href="#" aria-label="Copy link"><svg viewBox="0 0 24 24"><path d="M3.9 12a5 5 0 015-5h3v2h-3a3 3 0 000 6h3v2h-3a5 5 0 01-5-5zm7-1h4v2h-4v-2zm3-4h3a5 5 0 010 10h-3v-2h3a3 3 0 000-6h-3V7z"/></svg></a>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <nav class="article-nav">
      <a class="prev" href="article.html?slug=${prevArticle.slug}">
        <span class="dir">← Previous</span>
        <h4>${prevArticle.title}</h4>
      </a>
      <a class="next" href="article.html?slug=${nextArticle.slug}">
        <span class="dir">Next →</span>
        <h4>${nextArticle.title}</h4>
      </a>
    </nav>
  `;

  window.scrollTo(0, 0);
})();
