/* Style F preview. Renders home and pickup from assets/content.js.
   Live pages keep using assets/app.js. */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var LANG_KEY = "del-driver-lang";
  var PREVIEW = { "index.html": 1, "pickup.html": 1 };
  var FLOW = ["schedule", "pickup", "pod", "finish", "unable-to-finish", "returns", "missing", "payment", "support"];

  if (!app || !window.DEL_CONFIG || !window.DEL_CONTENT) return;

  var lang = initLang();

  function initLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q) q = String(q).toLowerCase();
    if (q === "es" || q === "en" || q === "zh") {
      saveLang(q);
      return q;
    }
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "es" || saved === "en" || saved === "zh") return saved;
    } catch (err) { /* private mode */ }
    return "en";
  }

  function saveLang(value) {
    try { localStorage.setItem(LANG_KEY, value); } catch (err) { /* ignore */ }
  }

  function setLang(next) {
    if (next !== "en" && next !== "es" && next !== "zh") return;
    lang = next;
    saveLang(next);
    var url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    render();
  }

  function C() { return window.DEL_CONTENT[lang] || window.DEL_CONTENT.en; }
  function cfg() { return window.DEL_CONFIG; }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function waHref() {
    var raw = String(((cfg().support || {}).whatsapp) || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    var digits = raw.replace(/\D/g, "");
    if (digits.length < 8) return "";
    return "https://wa.me/" + digits;
  }

  function rich(value) {
    var html = esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    var href = waHref();
    if (!href) return html;
    ["WhatsApp Support", "Soporte de WhatsApp", "WhatsApp 客服"].forEach(function (phrase) {
      html = html.split(esc(phrase)).join(
        '<a class="wa-inline" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(phrase) + "</a>"
      );
    });
    return html;
  }

  function pageHref(file) {
    var name = String(file || "").replace(/^\.\//, "");
    if (PREVIEW[name]) return name;
    return "../" + name;
  }

  function paymentUrl() {
    return lang === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
  }

  function waSvg() {
    return '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path fill="#ffffff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  }

  function waCard() {
    var href = waHref();
    if (!href) return "";
    return '<a class="wa-card" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="wa-icon">' + waSvg() + "</span>" +
      '<span class="wa-text"><strong>' + esc(C().whatsapp) + "</strong><span>wa.me/15558754974</span></span></a>";
  }

  var ICONS = {
    start: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2a6.5 6.5 0 0 1 13 0"/></svg>',
    schedule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3.5V7M16 3.5V7M3.5 10h17"/></svg>',
    pickup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3z"/><path d="M12 12 4.5 7.5M12 12l7.5-4.5M12 12v9"/></svg>',
    pod: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h4l2-2h4l2 2h4v11H4V8z"/><circle cx="12" cy="13.5" r="3.2"/></svg>',
    signoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5h8.5L20 8v12.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M15 3.5V8h5M8.5 13.5l2 2 5-5"/></svg>',
    unable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h11v8H3z"/><path d="M14 11h3.5L20 14v2h-6v-5z"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/></svg>',
    returns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7 4 11l4 4"/><path d="M4 11h11a5 5 0 1 1 0 10H9"/></svg>',
    missing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>',
    payment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    support: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><path d="M4 13.5h3v5H4zM17 13.5h3v5h-3z"/></svg>'
  };

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>';

  function headerHtml() {
    var dict = C();
    function btn(code, shortName, fullName) {
      var on = lang === code ? " is-on" : "";
      return '<button type="button" class="lang-btn' + on + '" data-set-lang="' + code + '" aria-label="' + esc(fullName) + '" aria-pressed="' + (on ? "true" : "false") + '">' + shortName + "</button>";
    }
    var logo = '<span class="brand-logo-wrap"><img class="brand-logo" src="../assets/speedx-logo.svg" alt="SpeedX" width="72" height="16"></span>';
    return '<header class="top"><a class="brand" href="index.html">' + logo +
      '<span class="center">' + esc(dict.center) + "</span></a>" +
      '<div class="lang" role="group" aria-label="' + esc(dict.langLabel) + '">' +
      btn("en", "EN", "English") + btn("es", "ES", "Español") + btn("zh", "中", "中文") + "</div></header>";
  }

  function footerHtml() {
    var href = waHref();
    var wa = href
      ? '<a class="footer-wa" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + waSvg() + "<span>" + esc(C().waFooter) + "</span></a>"
      : "";
    return '<footer class="footer">' + wa + "<p>" + esc(C().footer) + "</p></footer>";
  }

  function homeHtml() {
    var home = C().home;
    var cards = (home.cards || []).map(function (card) {
      var icon = ICONS[card.icon] || ICONS.pickup;
      var prom = card.prominent ? " prom" : "";
      return '<a class="card' + prom + '" href="' + esc(pageHref(card.href)) + '">' +
        '<span class="ico tile-' + esc(card.icon || "pickup") + '">' + icon + "</span>" +
        "<span><h2>" + esc(card.title) + "</h2><p>" + esc(card.sub) + "</p></span>" +
        '<span class="chev" aria-hidden="true">›</span></a>';
    }).join("");
    return waCard() +
      "<h1>" + esc(C().tagline) + "</h1>" +
      '<p class="prompt">' + esc(home.prompt) + "</p>" +
      '<nav class="cards" aria-label="' + esc(home.prompt) + '">' + cards + "</nav>" +
      '<p class="bank-quiet"><a href="' + esc(paymentUrl()) + '">' + esc(C().openForm) + "</a></p>";
  }

  function hoursHtml(block) {
    var cards = (block.items || []).map(function (item, index) {
      var kind = item.kind || (index === 0 ? "morning" : "evening");
      var icon = kind === "evening" ? MOON : SUN;
      return '<article class="hour ' + esc(kind) + '">' +
        '<div class="ico">' + icon + "</div>" +
        "<div><div class=\"k\">" + esc(item.label) + "</div>" +
        '<div class="t">' + esc(item.time) + "</div></div>" +
        "<p>" + rich(item.text) + "</p></article>";
    }).join("");
    return '<section class="hours">' + cards + "</section>";
  }

  function isLeaveWarning(block) {
    return block && block.type === "banner" && block.tone === "important" && /\$65|⚠️/.test(String(block.text || ""));
  }

  function bannerHtml(block) {
    if (isLeaveWarning(block)) {
      var text = rich(block.text).replace(/\$65/g, "<em>$65</em>");
      return '<aside class="warn" role="alert"><p>' + text + "</p></aside>";
    }
    var tone = block.tone || "info";
    var title = block.title ? "<h2>" + esc(block.title) + "</h2>" : "";
    return '<section class="panel panel-' + esc(tone) + '">' + title + "<p>" + rich(block.text) + "</p></section>";
  }

  function stepLabel(index, total) {
    return String(C().stepLabel || "Step {i} / {n}").replace("{i}", String(index)).replace("{n}", String(total));
  }

  function diagramHtml() {
    var cols = [
      ["1–10", ["1", "2", "3", "10"]],
      ["11–20", ["11", "12", "13", "20"]],
      ["21–30", ["21", "22", "23", "30"]],
      null,
      ["91–100", ["91", "92", "93", "100"]]
    ];
    var html = '<figure class="diagram"><figcaption class="diagram-title">' + esc(C().diagramTitle) + "</figcaption>";
    html += '<div class="cols" role="img" aria-label="' + esc(C().diagramAria) + '">';
    cols.forEach(function (col) {
      if (!col) {
        html += '<div class="col-gap" aria-hidden="true">…</div>';
        return;
      }
      html += '<div class="col" aria-hidden="true"><span class="col-range">' + col[0] + "</span>";
      col[1].forEach(function (n, index) {
        if (index === 3) html += '<div class="dots">⋮</div><div class="cell cell-last">' + n + "</div>";
        else html += '<div class="cell">' + n + "</div>";
      });
      html += "</div>";
    });
    return html + "</div><p class=\"diagram-note\">" + esc(C().diagramNote) + "</p></figure>";
  }

  function listHtml(block) {
    var items = (block.items || []).map(function (item) {
      return "<li>" + rich(item) + "</li>";
    }).join("");
    var title = block.title ? "<h2>" + esc(block.title) + "</h2>" : "";
    return '<section class="panel panel-' + esc(block.tone || "info") + '">' + title + "<ul>" + items + "</ul></section>";
  }

  function linksHtml(block) {
    var cards = (block.items || []).map(function (item) {
      return '<a class="card card-link" href="' + esc(pageHref(item.href)) + '">' +
        "<span><h2>" + esc(item.title) + "</h2>" +
        (item.sub ? "<p>" + esc(item.sub) + "</p>" : "") +
        "</span>" + '<span class="chev" aria-hidden="true">›</span></a>';
    }).join("");
    var title = block.title || C().alsoSee;
    return '<section class="cards" aria-label="' + esc(title) + '">' + cards + "</section>";
  }

  function blocksHtml(blocks) {
    var list = blocks || [];
    var total = 0;
    list.forEach(function (block) {
      if (block && block.type === "step") total += 1;
    });
    var index = 0;
    return list.map(function (block) {
      if (!block || !block.type) return "";
      if (block.type === "banner") return bannerHtml(block);
      if (block.type === "hours") return hoursHtml(block);
      if (block.type === "list" || block.type === "checks" || block.type === "ol") return listHtml(block);
      if (block.type === "links") return linksHtml(block);
      if (block.type === "step") {
        index += 1;
        return '<article class="step"><div class="step-num">' + esc(stepLabel(index, total)) + "</div><p>" +
          rich(block.text) + "</p>" + (block.diagram ? diagramHtml() : "") + "</article>";
      }
      return "";
    }).join("");
  }

  function pagerHtml(pageId) {
    var index = FLOW.indexOf(pageId);
    if (index < 0) return "";
    var prev = index === 0 ? "index.html" : FLOW[index - 1] + ".html";
    var next = index < FLOW.length - 1 ? FLOW[index + 1] + ".html" : "index.html";
    return '<nav class="pager" aria-label="' + esc(C().pagerLabel) + '">' +
      '<a class="pager-btn pager-back" href="' + esc(pageHref(prev)) + '">' + esc(C().backBtn) + "</a>" +
      '<a class="pager-btn pager-next" href="' + esc(pageHref(next)) + '">' + esc(C().nextBtn) + "</a></nav>";
  }

  function render() {
    var pageId = document.body.getAttribute("data-page") || "home";
    var dict = C();
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    var main;
    if (pageId === "home") {
      main = homeHtml();
      document.title = dict.center + " · DEL × SpeedX";
    } else {
      var page = (dict.pages || {})[pageId];
      if (!page) {
        main = "<p>Missing page.</p>";
      } else {
        main = "<h1>" + esc(page.title) + "</h1>" +
          (page.lede ? '<p class="lede">' + esc(page.lede) + "</p>" : "") +
          blocksHtml(page.blocks) + pagerHtml(pageId);
        document.title = page.title + " · DEL × SpeedX FAY";
      }
    }
    app.innerHTML = headerHtml() + '<main class="main">' + main + "</main>" + footerHtml();
  }

  app.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set-lang]");
    if (!button) return;
    event.preventDefault();
    setLang(button.getAttribute("data-set-lang"));
  });

  render();
})();
