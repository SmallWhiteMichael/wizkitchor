/**
 * WizKitchor 站点交互脚本
 * 纯原生 JavaScript，无需任何框架或付费插件。
 */

(function () {
  "use strict";

  const data = window.WIZKITCHOR_DATA || {};
  const CONTACT = data.CONTACT || {};
  const PRODUCTS = data.PRODUCTS || [];
  const POSTS = data.POSTS || [];

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.prototype.slice.call((root || document).querySelectorAll(selector));

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function formatDate(value) {
    const date = new Date(value + "T00:00:00");
    if (isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" }).format(date);
  }

  function currentPage() {
    const parts = window.location.pathname.split("/");
    const file = parts[parts.length - 1];
    return file === "" ? "index.html" : file;
  }

  function fillContact() {
    $$("[data-contact]").forEach(function (el) {
      const key = el.getAttribute("data-contact");
      if (CONTACT[key]) el.textContent = CONTACT[key];
    });
    $$("[data-contact-href]").forEach(function (el) {
      const key = el.getAttribute("data-contact-href");
      if (!CONTACT[key]) return;
      const prefix = key === "email" ? "mailto:" : key === "phoneHref" ? "tel:" : "";
      el.setAttribute("href", prefix + CONTACT[key]);
    });
  }

  function setYear() {
    $$("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initNavigation() {
    const page = currentPage();
    $$("[data-nav]").forEach(function (link) {
      const target = link.getAttribute("data-nav");
      const group = link.getAttribute("data-nav-group");
      const active = group === "post" ? page === "blog.html" || page === "post.html"
        : group === "product" ? page === "products.html" || page === "product.html"
        : target === page;
      if (active) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });

    const toggle = $("[data-menu-toggle]");
    const nav = $("[data-site-nav]");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      $$("a", nav).forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function productCard(product) {
    const href = "product.html?id=" + encodeURIComponent(product.id);
    return (
      '<article class="card reveal">' +
        '<a class="card-media" href="' + href + '" aria-label="View ' + esc(product.name) + '">' +
          '<img src="' + esc(product.image) + '" alt="' + esc(product.name) + '" loading="lazy">' +
          (product.badge ? '<span class="badge">' + esc(product.badge) + "</span>" : "") +
        "</a>" +
        '<div class="card-body">' +
          '<span class="eyebrow">' + esc(product.category) + "</span>" +
          '<h3><a href="' + href + '">' + esc(product.name) + "</a></h3>" +
          "<p>" + esc(product.description) + "</p>" +
          '<a class="text-link" href="' + href + '">View details <span aria-hidden="true">&#8594;</span></a>' +
        "</div>" +
      "</article>"
    );
  }

  function postCard(post) {
    const href = "post.html?id=" + encodeURIComponent(post.id);
    return (
      '<article class="card card-post reveal">' +
        '<a class="card-media" href="' + href + '" aria-label="Read ' + esc(post.title) + '">' +
          '<img src="' + esc(post.cover) + '" alt="" loading="lazy">' +
        "</a>" +
        '<div class="card-body">' +
          '<span class="eyebrow">' + esc(post.category) + " &middot; " + esc(post.readTime) + "</span>" +
          '<h3><a href="' + href + '">' + esc(post.title) + "</a></h3>" +
          "<p>" + esc(post.excerpt) + "</p>" +
          '<div class="card-meta"><time datetime="' + esc(post.date) + '">' + esc(formatDate(post.date)) + "</time>" +
          '<a class="text-link" href="' + href + '">Read article <span aria-hidden="true">&#8594;</span></a></div>' +
        "</div>" +
      "</article>"
    );
  }

  function renderFeaturedProducts() {
    const container = $("#featured-products");
    if (!container) return;
    container.innerHTML = PRODUCTS.slice(0, 3).map(productCard).join("");
  }

  function renderLatestPosts() {
    const container = $("#latest-posts");
    if (!container) return;
    container.innerHTML = POSTS.slice(0, 3).map(postCard).join("");
  }

  function renderFilterBar(container, categories, label) {
    if (!container) return;
    const items = ["All"].concat(categories);
    container.innerHTML = items.map(function (category, index) {
      return '<button class="filter-btn' + (index === 0 ? " is-active" : "") + '" type="button" data-filter="' +
        esc(category) + '" aria-pressed="' + (index === 0 ? "true" : "false") + '">' + esc(category) + "</button>";
    }).join("");
  }

  function bindFilters(container, grid, items, renderer, emptyMessage) {
    if (!container || !grid) return;
    container.addEventListener("click", function (event) {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      const filter = button.getAttribute("data-filter");
      $$("[data-filter]", container).forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      const filtered = filter === "All" ? items : items.filter(function (item) { return item.category === filter; });
      grid.innerHTML = filtered.length ? filtered.map(renderer).join("") :
        '<p class="empty-state">' + esc(emptyMessage) + "</p>";
      if (window.WizReveal) window.WizReveal.observeNew(grid);
    });
  }

  function renderProductsPage() {
    const grid = $("#product-grid");
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(productCard).join("");
    const categories = PRODUCTS.map(function (p) { return p.category; })
      .filter(function (value, index, array) { return array.indexOf(value) === index; });
    renderFilterBar($("#product-filters"), categories, "products");
    bindFilters($("#product-filters"), grid, PRODUCTS, productCard, "No products in this category yet.");
  }

  function renderBlogPage() {
    const grid = $("#post-list");
    if (!grid) return;
    const ordered = POSTS.slice().sort(function (a, b) { return a.date > b.date ? -1 : 1; });
    grid.innerHTML = ordered.map(postCard).join("");
    const categories = ordered.map(function (p) { return p.category; })
      .filter(function (value, index, array) { return array.indexOf(value) === index; });
    renderFilterBar($("#post-filters"), categories, "posts");
    bindFilters($("#post-filters"), grid, ordered, postCard, "No articles in this category yet.");
  }

  function renderProductDetail() {
    const root = $("#product-detail");
    if (!root) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const product = PRODUCTS.filter(function (p) { return p.id === id; })[0];
    if (!product) {
      root.innerHTML = '<div class="empty-state"><h1>Product not found</h1><p>The product you are looking for may have moved.</p>' +
        '<a class="btn btn-primary" href="products.html">Browse all products</a></div>';
      return;
    }

    const gallery = Array.isArray(product.gallery) && product.gallery.length > 1 ? product.gallery : null;
    const galleryHtml = gallery
      ? '<div class="gallery-thumbs" aria-label="Product images">' +
          gallery.map(function (src, index) {
            return '<button class="gallery-thumb' + (index === 0 ? " is-active" : "") + '" type="button" data-image="' +
              esc(src) + '" aria-label="View image ' + (index + 1) + '"><img src="' + esc(src) + '" alt="" loading="lazy"></button>';
          }).join("") +
        "</div>"
      : "";

    const subject = "Product enquiry: " + product.name;
    const body = "Hello WizKitchor,%0D%0A%0D%0AI would like to know more about the " + product.name + ".%0D%0A";
    const mailto = "mailto:" + encodeURIComponent(CONTACT.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + body;

    document.title = product.name + " | WizKitchor";
    const description = $('meta[name="description"]');
    if (description) description.setAttribute("content", product.description);

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span>' +
        '<a href="products.html">Products</a><span>/</span><span>' + esc(product.name) + "</span></nav>" +
      '<div class="detail-grid">' +
        '<div class="detail-media">' +
          '<img class="detail-main-image" id="detail-main-image" src="' + esc(product.image) + '" alt="' + esc(product.name) + '">' +
          galleryHtml +
        "</div>" +
        '<div class="detail-content">' +
          '<span class="eyebrow">' + esc(product.category) + "</span>" +
          '<h1>' + esc(product.name) + "</h1>" +
          '<p class="lead">' + esc(product.tagline) + "</p>" +
          "<p>" + esc(product.description) + "</p>" +
          '<h2>What makes it useful</h2><ul class="tick-list">' +
            product.features.map(function (feature) { return "<li>" + esc(feature) + "</li>"; }).join("") +
          "</ul>" +
          '<h2>Specifications</h2><dl class="spec-list">' +
            product.specs.map(function (pair) {
              return "<div><dt>" + esc(pair[0]) + "</dt><dd>" + esc(pair[1]) + "</dd></div>";
            }).join("") +
          "</dl>" +
          '<div class="detail-actions">' +
            '<a class="btn btn-primary" href="' + mailto + '">Enquire about this product</a>' +
            '<a class="btn btn-ghost" href="products.html">Back to products</a>' +
          "</div>" +
        "</div>" +
      "</div>";

    if (gallery) {
      root.addEventListener("click", function (event) {
        const thumb = event.target.closest("[data-image]");
        if (!thumb) return;
        const mainImage = $("#detail-main-image", root);
        if (mainImage) mainImage.src = thumb.getAttribute("data-image");
        $$(".gallery-thumb", root).forEach(function (btn) {
          btn.classList.toggle("is-active", btn === thumb);
        });
      });
    }
  }

  function renderPostDetail() {
    const root = $("#post-detail");
    if (!root) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const post = POSTS.filter(function (p) { return p.id === id; })[0];
    if (!post) {
      root.innerHTML = '<div class="empty-state"><h1>Article not found</h1><p>The article you are looking for may have moved.</p>' +
        '<a class="btn btn-primary" href="blog.html">Visit the blog</a></div>';
      return;
    }

    document.title = post.title + " | WizKitchor Blog";
    const description = $('meta[name="description"]');
    if (description) description.setAttribute("content", post.excerpt);

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span>' +
        '<a href="blog.html">Blog</a><span>/</span><span>' + esc(post.category) + "</span></nav>" +
      '<article class="article">' +
        '<header class="article-header">' +
          '<span class="eyebrow">' + esc(post.category) + " &middot; " + esc(post.readTime) + "</span>" +
          "<h1>" + esc(post.title) + "</h1>" +
          '<p class="article-meta"><time datetime="' + esc(post.date) + '">' + esc(formatDate(post.date)) + "</time> &middot; By the WizKitchor team</p>" +
        "</header>" +
        '<div class="article-cover"><img src="' + esc(post.cover) + '" alt=""></div>' +
        '<div class="article-body">' + post.content + "</div>" +
        '<footer class="article-footer"><a class="btn btn-ghost" href="blog.html">&#8592; Back to all articles</a></footer>' +
      "</article>";
  }

  function initReveal() {
    const elements = $$(".reveal");
    if (!("IntersectionObserver" in window) || !elements.length) {
      elements.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    window.WizReveal = {
      observeNew: function (root) {
        $$(".reveal", root).forEach(function (el) { observer.observe(el); });
      }
    };
    elements.forEach(function (el) { observer.observe(el); });
  }

  function init() {
    fillContact();
    setYear();
    initNavigation();
    renderFeaturedProducts();
    renderLatestPosts();
    renderProductsPage();
    renderBlogPage();
    renderProductDetail();
    renderPostDetail();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
