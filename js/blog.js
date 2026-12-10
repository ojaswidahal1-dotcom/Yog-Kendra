/* ==========================================================================
   BLOG — listing with search + category filter, and article detail rendering.
   ========================================================================== */
(function () {
  const posts = window.SITE_DATA.posts;
  const root = document.body.dataset.root || "./";
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------------- Listing page ---------------- */
  const list = document.getElementById("blog-list");
  if (list) {
    const search = document.getElementById("blog-search");
    const cats = document.getElementById("blog-categories");
    const status = document.getElementById("blog-status");
    const featuredSlot = document.getElementById("blog-featured");
    let activeCat = "All";

    const featured = posts.find(function (p) { return p.featured; }) || posts[0];
    const href = root + "pages/blog-detail.html?post=" + featured.slug;
    featuredSlot.innerHTML = '<article class="featured-post featured-post-wide"><a class="featured-media" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + root + featured.image + '" alt="" width="1200" height="800"></a>' +
      '<div class="featured-body"><span class="tag tag-light">Featured article</span><p class="post-meta"><span>' + esc(featured.category) + "</span> · " + esc(featured.date) + " · " + esc(featured.readTime) + "</p>" +
      '<h2><a href="' + href + '">' + esc(featured.title) + "</a></h2><p>" + esc(featured.excerpt) + '</p><a class="btn btn-primary" href="' + href + '">Read article</a></div></article>';

    const categories = ["All"].concat(Array.from(new Set(posts.map(function (p) { return p.category; }))));
    cats.innerHTML = categories.map(function (c, i) {
      return '<button type="button" class="chip' + (i === 0 ? " is-active" : "") + '" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join("");

    function render() {
      const q = search.value.trim().toLowerCase();
      const results = posts.filter(function (p) {
        const inCat = activeCat === "All" || p.category === activeCat;
        const text = (p.title + " " + p.excerpt + " " + p.category + " " + p.body.map(function (b) { return typeof b === "string" ? b : b.h; }).join(" ")).toLowerCase();
        return inCat && (!q || text.indexOf(q) !== -1);
      });
      list.innerHTML = results.length ? results.map(window.blogCardHTML).join("") :
        '<div class="empty-state"><p>No articles match <strong>"' + esc(search.value) + '"</strong>' + (activeCat !== "All" ? " in " + esc(activeCat) : "") + '.</p><button type="button" class="btn btn-outline" id="clear-search">Clear search</button></div>';
      status.textContent = results.length + (results.length === 1 ? " article" : " articles") + (q ? ' matching "' + search.value.trim() + '"' : "");
      const clear = document.getElementById("clear-search");
      if (clear) clear.addEventListener("click", function () { search.value = ""; setCat("All"); });
      list.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("is-visible"); });
    }
    function setCat(c) {
      activeCat = c;
      cats.querySelectorAll(".chip").forEach(function (b) { const on = b.dataset.cat === c; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      render();
    }
    cats.addEventListener("click", function (e) { const b = e.target.closest(".chip"); if (b) setCat(b.dataset.cat); });
    search.addEventListener("input", render);
    document.getElementById("blog-search-form").addEventListener("submit", function (e) { e.preventDefault(); render(); });
    render();
  }

  /* ---------------- Detail page ---------------- */
  const article = document.getElementById("article");
  if (article) {
    const slug = new URLSearchParams(location.search).get("post");
    const post = posts.find(function (p) { return p.slug === slug; });
    if (!post) {
      article.innerHTML = '<div class="container narrow empty-state"><h1>Article not found</h1><p>The article you are looking for may have moved.</p><a class="btn btn-primary" href="blog.html">Back to the blog</a></div>';
      return;
    }
    document.title = post.title + " | Shree Samaj Yog Kendra Blog";
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", post.excerpt);
    const body = post.body.map(function (b) { return typeof b === "string" ? "<p>" + esc(b) + "</p>" : "<h2>" + esc(b.h) + "</h2>"; }).join("");
    const share = encodeURIComponent(post.title + " — " + location.href);
    const waShareUrl = whatsappLink ? whatsappLink("Read this article: " + share) : "https://wa.me/?text=" + share;
    article.innerHTML =
      '<header class="article-hero"><div class="container narrow"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><a href="blog.html">Blog</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(post.title) + "</span></nav>" +
      '<p class="post-meta"><span>' + esc(post.category) + "</span> · " + esc(post.date) + " · " + esc(post.readTime) + "</p><h1>" + esc(post.title) + '</h1><p class="lead">' + esc(post.excerpt) + "</p></div></header>" +
      '<div class="container narrow"><img class="article-cover" src="' + root + post.image + '" alt="Illustration for ' + esc(post.title) + '" width="1200" height="800">' +
      '<div class="article-body">' + body + '<p class="placeholder-note">[Placeholder article — replace with the kendra\'s own writing.]</p></div>' +
      '<div class="article-footer"><a class="link-arrow back" href="blog.html">' + icon("arrow", 16) + ' All articles</a><a class="btn btn-wa btn-sm" href="' + waShareUrl + '" target="_blank" rel="noopener">' + icon("whatsapp", 16) + " Share on WhatsApp</a></div></div>";

    const related = posts.filter(function (p) { return p.slug !== post.slug; })
      .sort(function (a, b) { return (b.category === post.category) - (a.category === post.category); }).slice(0, 3);
    document.getElementById("related").innerHTML = related.map(window.blogCardHTML).join("");
    if (window.initReveal) window.initReveal();
  }
})();
