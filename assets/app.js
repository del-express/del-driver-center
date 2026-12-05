/* Renders every page from assets/content.js and assets/config.js. */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var LANG_KEY = "del-driver-lang";

  if (!app) return;

  if (!window.DEL_CONFIG || !window.DEL_CONTENT) {
    app.textContent = "Missing assets/config.js or assets/content.js";
    return;
  }

  var lang = initLang();

  function initLang() {
    var params = new URLSearchParams(location.search);
    var q = params.get("lang");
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

  function rich(value) {
    var html = esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    var href = waHref((cfg().support || {}).whatsapp);
    if (!href) return html;
    ["WhatsApp Support", "Soporte de WhatsApp", "WhatsApp 客服"].forEach(function (phrase) {
      var safe = esc(phrase);
      html = html.split(safe).join(
        '<a class="wa-inline" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + safe + "</a>"
      );
    });
    return html;
  }

  function trim(value) {
    return String(value == null ? "" : value).trim();
  }

  function stepCfg(id) {
    var steps = cfg().steps || {};
    return steps[id] || {};
  }

  function youtubeId(url) {
    var raw = trim(url);
    if (!raw) return "";
    var match = raw.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{6,})/);
    if (match) return match[1];
    var query = raw.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
    return query ? query[1] : "";
  }

  function photoPath(id) {
    return trim(stepCfg(id).photo);
  }

  var svgAttr = 'viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  function waSvg(size) {
    var s = size || 28;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="12" fill="#25D366"/>' +
      '<path fill="#ffffff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>' +
      "</svg>";
  }

  var ICONS = {
    pickup: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M12 3.2 20 7.3v9.4L12 20.8 4 16.7V7.3L12 3.2Z"/><path d="M12 12.2 20 7.5M12 12.2 4 7.5M12 12.2v8.4"/></svg>'
    },
    returns: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M8.2 6.2A5 5 0 0 1 16 7.2"/><path d="M15.2 3.6v3.6h-3.4"/><path d="M4.5 10.2h15v8.2l-7.5 2.2-7.5-2.2v-8.2Z"/><path d="M4.5 13.4h15"/></svg>'
    },
    pod: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M4 8.2h3.1l1.5-2.2h6.8L16.9 8.2H20v9.6H4V8.2Z"/><circle cx="12" cy="13" r="2.7"/></svg>'
    },
    missing: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M3.8 8.2 12 4.2l8.2 4-8.2 4-8.2-4Z"/><path d="M3.8 8.2v7.6L12 19.8l8.2-4V8.2"/><path d="M12 12.2v7.6"/><path d="M16.2 6.2 19.5 4"/></svg>'
    },
    unable: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M3 8h10.5v7.2H3V8Z"/><path d="M13.5 11h3.4L20 13.6v1.6h-6.5"/><circle cx="6.6" cy="17.4" r="1.5"/><circle cx="16.4" cy="17.4" r="1.5"/></svg>'
    },
    payment: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2"/></svg>'
    },
    schedule: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2M8 13h3.2M8 16h6"/></svg>'
    },
    support: {
      bg: "transparent",
      fg: "#ffffff",
      svg: waSvg(48)
    },
    start: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2c.8-2.8 3.2-4.2 6.5-4.2s5.7 1.4 6.5 4.2"/></svg>'
    },
    signoff: {
      bg: "#f3f4f6",
      fg: "#111111",
      svg: '<svg ' + svgAttr + '><path d="M7 4.5h8.2L19 8.2V19.5H7z"/><path d="M15 4.6V8.4h3.6"/><path d="M9 13.2h6M9 16.2h4"/></svg>'
    }
  };

  function chevron() {
    return '<span class="chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>';
  }

  function iconWrap(name) {
    var icon = ICONS[name] || ICONS.pickup;
    var style = icon.bg === "transparent" ? "" : ' style="background:' + icon.bg + ';color:' + icon.fg + '"';
    return '<span class="icon"' + style + ">" + icon.svg + "</span>";
  }

  function mediaHtml(id, label, mark, badge) {
    var path = photoPath(id);
    if (!path) return "";
    var img = '<img class="step-photo" src="' + esc(path) + '" alt="' + esc(label || "") + '">';
    if (!mark && !badge) return img;
    var overlay = "";
    if (badge) overlay += '<span class="photo-badge">' + esc(badge) + "</span>";
    if (mark === "good") overlay += '<span class="mark mark-good" aria-hidden="true">✓</span>';
    return '<div class="shot">' + img + overlay + "</div>";
  }

  function videoHtml(id) {
    var raw = trim(stepCfg(id).video);
    if (!raw) return "";
    var yt = youtubeId(raw);
    if (!yt) return '<p class="video-bad">' + esc(C().videoBad) + "</p>";
    return '<div class="video" data-yt="' + esc(yt) + '">' +
      '<button type="button" class="video-play">' +
      '<span class="play-tri" aria-hidden="true"></span>' +
      "<span>" + esc(C().playVideo) + "</span></button></div>";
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
        if (index === 3) {
          html += '<div class="dots">⋮</div><div class="cell cell-last">' + n + "</div>";
        } else {
          html += '<div class="cell">' + n + "</div>";
        }
      });
      html += "</div>";
    });
    html += "</div>";
    html += '<p class="diagram-note">' + esc(C().diagramNote) + "</p></figure>";
    return html;
  }

  function kicker(block) {
    if (block.title) return block.title;
    var tone = block.tone;
    if (tone === "important") return C().mostImportant;
    if (tone === "fine") return C().fineLabel;
    if (tone === "safety") return C().safetyLabel;
    return "";
  }

  function renderBanner(block) {
    var tone = block.tone || "info";
    var kick = kicker(block);
    return '<aside class="banner banner-' + esc(tone) + '">' +
      (kick ? '<p class="kicker">' + esc(kick) + "</p>" : "") +
      '<p class="banner-text">' + rich(block.text) + "</p></aside>";
  }

  function stepNumHtml(block, index, total) {
    if (block && block.heading) return '<p class="step-heading">' + esc(block.heading) + "</p>";
    if (!index || !total || total < 2) return "";
    var label = String(C().stepLabel || "Step {i} / {n}")
      .replace("{i}", String(index))
      .replace("{n}", String(total));
    return '<p class="step-num">' + esc(label) + "</p>";
  }

  function renderStep(block, index, total) {
    var tone = block.tone || "";
    var cls = "step step-row" + (tone ? " step-" + tone : "") + (index === total ? " is-last" : "");
    var shorts = C().stepShort || {};
    var title = block.heading || block.short || shorts[block.id] || "";
    var diagram = block.diagram ? diagramHtml() : "";
    var hasPhoto = !!photoPath(block.id);
    var media = hasPhoto ? mediaHtml(block.id, block.photo || "", block.mark, block.badge) : "";
    var kick = tone ? kicker(block) : "";
    return '<article class="' + cls + '">' +
      '<div class="step-index" aria-hidden="true">' + index + "</div>" +
      '<div class="step-copy">' +
      (kick ? '<p class="kicker">' + esc(kick) + "</p>" : "") +
      (title ? '<p class="step-title">' + esc(title) + "</p>" : "") +
      '<p class="step-text">' + rich(block.text) + "</p>" +
      diagram + videoHtml(block.id) + media +
      "</div></article>";
  }

  function renderGallery(block) {
    var items = (block.items || []).map(function (item) {
      return '<figure class="bad-shot">' +
        '<div class="bad-frame">' +
        '<img src="' + esc(item.src) + '" alt="' + esc(item.text) + '" loading="lazy">' +
        '<span class="mark mark-bad" aria-hidden="true">✕</span></div>' +
        "<figcaption>" + esc(item.text) + "</figcaption></figure>";
    }).join("");
    return '<section class="bad-grid">' +
      "<h2>" + esc(block.title || "") + "</h2>" +
      (block.note ? "<p>" + rich(block.note) + "</p>" : "") +
      '<div class="bad-grid-items">' + items + "</div></section>";
  }

  function renderList(block, checks) {
    var tone = block.tone || "info";
    var items = block.items || [];
    var lis = items.map(function (item, index) {
      if (checks) {
        return '<li class="check-row"><span class="tick" aria-hidden="true">✓</span><span>' + rich(item) + "</span></li>";
      }
      if (block.type === "ol") {
        return '<li class="ol-row"><span class="num" aria-hidden="true">' + (index + 1) + "</span><span>" + rich(item) + "</span></li>";
      }
      return "<li>" + rich(item) + "</li>";
    }).join("");
    var tag = "ul";
    return '<section class="panel panel-' + esc(tone) + '">' +
      (block.title ? "<h2>" + esc(block.title) + "</h2>" : "") +
      "<" + tag + ">" + lis + "</" + tag + "></section>";
  }

  function renderHours(block) {
    var cards = (block.items || []).map(function (item, index) {
      var kind = item.kind || (index === 0 ? "morning" : "evening");
      return '<article class="hour-card hour-card-' + esc(kind) + '">' +
        '<p class="hour-label">' + esc(item.label) + "</p>" +
        '<p class="hour-time">' + rich(item.time) + "</p>" +
        '<p class="hour-line">' + rich(item.text) + "</p></article>";
    }).join("");
    return '<div class="hours">' + cards + "</div>";
  }

  function renderLinks(block) {
    var cards = (block.items || []).map(function (item) {
      return '<a class="home-card" href="' + esc(item.href) + '">' +
        '<span class="home-card-text"><span class="home-card-title">' + esc(item.title) + "</span>" +
        (item.sub ? '<span class="home-card-sub">' + esc(item.sub) + "</span>" : "") +
        "</span>" + chevron() + "</a>";
    }).join("");
    return '<nav class="also" aria-label="' + esc(block.title || C().alsoSee) + '">' +
      "<h2>" + esc(block.title || C().alsoSee) + "</h2>" +
      '<div class="also-list">' + cards + "</div></nav>";
  }

  function phoneHref(value) {
    var tel = trim(value).replace(/[^\d+]/g, "");
    if (tel.replace(/\D/g, "").length < 7) return "";
    return "tel:" + tel;
  }

  function smsHref(value) {
    var tel = trim(value).replace(/[^\d+]/g, "");
    if (tel.replace(/\D/g, "").length < 7) return "";
    return "sms:" + tel;
  }

  function waHref(value) {
    var raw = trim(value);
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    var digits = raw.replace(/\D/g, "");
    if (digits.length < 8) return "";
    return "https://wa.me/" + digits;
  }

  function contactButton(href, label, detail, external, wa) {
    var extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    var cls = "contact-btn" + (wa ? " contact-btn-wa" : "");
    var icon = wa ? waSvg(40) : ICONS.support.svg;
    return '<a class="' + cls + '" href="' + esc(href) + '"' + extra + ">" +
      '<span class="contact-ico" aria-hidden="true">' + icon + "</span>" +
      "<span><strong>" + esc(label) + "</strong><small>" + esc(detail) + "</small></span></a>";
  }

  function contactBlock() {
    var support = cfg().support || {};
    var phone = phoneHref(support.phone);
    var wa = waHref(support.whatsapp);
    var sms = smsHref(support.sms);
    var html = "";
    if (phone) html += contactButton(phone, C().call, trim(support.phone), false);
    if (wa) html += contactButton(wa, C().whatsapp, "wa.me/15558754974", true, true);
    if (sms) html += contactButton(sms, C().textMsg, trim(support.sms), false);
    if (!html) {
      return '<section class="panel panel-info"><p>' + esc(C().askManager) + "</p></section>";
    }
    return html;
  }

  function paydayBlock() {
    var payday = cfg().payday || {};
    var text = trim(payday[lang]);
    if (!text) return "";
    return '<section class="panel panel-info"><h2>' + esc(C().paydayHeading) + "</h2><p>" + rich(text) + "</p></section>";
  }

  function paymentUrl() {
    return lang === "es" ? (cfg().paymentFormUrlEs || cfg().paymentFormUrl) : cfg().paymentFormUrl;
  }

  function bankButton(extraClass) {
    var url = paymentUrl();
    var cls = "btn btn-secondary" + (extraClass ? " " + extraClass : "");
    return '<a class="' + cls + '" href="' + esc(url) + '">' + esc(C().openForm) + "</a>";
  }

  function payBlock(block) {
    var url = paymentUrl();
    var pretty = esc(url).replace(/([/?])/g, "$1<wbr>");
    return '<p class="prose">' + rich(block.text) + "</p>" +
      bankButton() +
      '<p class="url-note">' + pretty + "</p>" +
      (block.note ? '<p class="prose">' + rich(block.note) + "</p>" : "") +
      paydayBlock();
  }

  function bankBlock() {
    return '<p class="prose">' + esc(C().bankStep) + "</p>" + bankButton();
  }

  function renderBlock(block) {
    if (!block || !block.type) return "";
    if (block.type === "banner") return renderBanner(block);
    if (block.type === "step") return renderStep(block);
    if (block.type === "list" || block.type === "checks" || block.type === "ol") return renderList(block, block.type === "checks");
    if (block.type === "links") return renderLinks(block);
    if (block.type === "contact") return contactBlock();
    if (block.type === "pay") return payBlock(block);
    if (block.type === "prose") return '<p class="prose">' + rich(block.text) + "</p>";
    if (block.type === "gallery") return renderGallery(block);
    if (block.type === "hours") return renderHours(block);
    if (block.type === "bank") return bankBlock();
    return "";
  }

  function renderBlocks(blocks) {
    var list = blocks || [];
    var total = 0;
    list.forEach(function (block) {
      if (block && block.type === "step") total += 1;
    });
    var index = 0;
    return list.map(function (block) {
      if (block && block.type === "step") {
        index += 1;
        return renderStep(block, index, total);
      }
      return renderBlock(block);
    }).join("");
  }

  function langBar() {
    function btn(code, shortName, fullName) {
      var on = lang === code;
      return '<button type="button" class="lang' + (on ? " is-on" : "") + '" data-set-lang="' + code + '" aria-label="' + esc(fullName) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        shortName + "</button>";
    }
    return '<div class="lang-bar" role="group" aria-label="' + esc(C().langLabel) + '">' +
      btn("en", "EN", "English") + btn("es", "ES", "Español") + btn("zh", "中", "中文") + "</div>";
  }

  function header(isHome) {
    var dict = C();
    var inner = '<span class="brand-logo-wrap"><img class="brand-logo" src="assets/speedx-logo.svg" alt="SpeedX" width="72" height="16"></span>' +
      '<span class="brand-center">' + esc(dict.center) + "</span>";
    var brand = isHome
      ? '<h1 class="brand">' + inner + "</h1>"
      : '<a class="brand" href="index.html">' + inner + "</a>";
    return '<header class="site-header">' + brand + langBar() + "</header>";
  }

  function waHomeCard() {
    var href = waHref((cfg().support || {}).whatsapp);
    if (!href) return "";
    return contactButton(href, C().whatsapp, "wa.me/15558754974", true, true);
  }

  function bankQuietLink() {
    return '<p class="bank-quiet"><a href="' + esc(paymentUrl()) + '">' + esc(C().openForm) + "</a></p>";
  }

  function cardByHref(href) {
    var cards = (C().home && C().home.cards) || [];
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].href === href) return cards[i];
    }
    return null;
  }

  function hoursCard() {
    var page = (C().pages || {}).pickup || {};
    var blocks = page.blocks || [];
    var hours = null;
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i] && blocks[i].type === "hours") hours = blocks[i];
    }
    if (!hours) return "";
    var rows = (hours.items || []).map(function (item) {
      return '<div class="hours-row"><span>' + esc(item.label) + "</span><strong>" + esc(item.time) + "</strong></div>";
    }).join("");
    return '<section class="home-block"><h2>' + esc(C().hoursTitle) + "</h2>" +
      '<div class="hours-card">' + rows + "</div></section>";
  }

  function tileHtml(card) {
    if (!card) return "";
    return '<a class="quick-tile" href="' + esc(card.href) + '">' +
      iconWrap(card.icon) +
      '<span class="quick-title">' + esc(card.title) + "</span>" +
      '<span class="quick-sub">' + esc(card.sub) + "</span></a>";
  }

  function listRow(card) {
    if (!card) return "";
    var waCard = card.icon === "support" ? " home-card-wa" : "";
    return '<a class="home-card' + waCard + '" href="' + esc(card.href) + '">' +
      iconWrap(card.icon) +
      '<span class="home-card-text"><span class="home-card-title">' + esc(card.title) + "</span>" +
      '<span class="home-card-sub">' + esc(card.sub) + "</span></span>" +
      chevron() + "</a>";
  }

  function renderHome() {
    var quick = ["pickup.html", "schedule.html", "pod.html", "finish.html", "returns.html", "payment.html"];
    var rest = ["onboarding.html", "unable-to-finish.html", "missing.html", "support.html"];
    var tiles = quick.map(function (href) { return tileHtml(cardByHref(href)); }).join("");
    var rows = rest.map(function (href) { return listRow(cardByHref(href)); }).join("");
    return waHomeCard() +
      hoursCard() +
      '<section class="home-block"><h2>' + esc(C().quickTitle) + "</h2>" +
      '<nav class="quick-grid" aria-label="' + esc(C().quickTitle) + '">' + tiles + "</nav></section>" +
      '<nav class="home-list" aria-label="' + esc(C().home.prompt) + '">' + rows + "</nav>" +
      '<section class="home-block"><h2 class="reminder-label">' + esc(C().reminderTitle) + "</h2>" +
      '<p class="reminder">' + esc(C().reminder) + "</p></section>" +
      bankQuietLink();
  }

  function weekSlot(slot) {
    slot = slot || {};
    var url = String(slot.url || "").trim();
    if (!/^https:\/\//i.test(url)) url = "";
    return { url: url, label: String(slot.label || "").trim() };
  }

  function weekButton(slot, title) {
    var data = weekSlot(slot);
    var name = "<strong>" + esc(title) + "</strong>";
    var range = data.label ? '<span class="week-range">' + esc(data.label) + "</span>" : "";
    if (!data.url) {
      return '<div class="week-btn is-closed">' + name + range +
        "<p>" + rich(C().weekClosed) + "</p></div>";
    }
    return '<a class="week-btn" href="' + esc(data.url) + '" target="_blank" rel="noopener noreferrer">' +
      name + range + "</a>";
  }

  function scheduleFormsHtml() {
    if ((document.body.getAttribute("data-page") || "") !== "schedule") return "";
    var links = window.DEL_SCHEDULE_LINKS || {};
    return '<section class="week-forms" aria-label="' + esc(C().thisWeek + " / " + C().nextWeek) + '">' +
      weekButton(links.thisWeek, C().thisWeek) +
      weekButton(links.nextWeek, C().nextWeek) +
      "</section>";
  }

  function renderPage(page) {
    var blocks = renderBlocks(page.blocks);
    return '<a class="back" href="index.html">‹ ' + esc(C().back) + "</a>" +
      '<div class="page-intro"><h1>' + esc(page.title) + "</h1>" +
      (page.lede ? '<p class="lede">' + esc(page.lede) + "</p>" : "") +
      "</div>" + scheduleFormsHtml() + blocks + pager();
  }

  function pager() {
    var flow = ["schedule", "pickup", "pod", "finish", "unable-to-finish", "returns", "missing", "payment", "support"];
    var pageId = document.body.getAttribute("data-page") || "";
    var index = flow.indexOf(pageId);
    var label = esc(C().pagerLabel);
    if (index < 0) {
      return '<nav class="pager" aria-label="' + label + '">' +
        '<a class="pager-btn pager-next" href="index.html">' + esc(C().back) + "</a></nav>";
    }
    var prev = index === 0 ? "index.html" : flow[index - 1] + ".html";
    var html = '<nav class="pager" aria-label="' + label + '">' +
      '<a class="pager-btn pager-back" href="' + esc(prev) + '">' + esc(C().backBtn) + "</a>";
    if (index < flow.length - 1) {
      html += '<a class="pager-btn pager-next" href="' + esc(flow[index + 1] + ".html") + '">' + esc(C().nextBtn) + "</a>";
    } else {
      html += '<a class="pager-btn pager-next" href="index.html">' + esc(C().back) + "</a>";
    }
    return html + "</nav>";
  }

  function tabIcon(name) {
    var paths = {
      home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"/>',
      guide: '<path d="M6 4.5h9.2L19 8.2V19.5H6z"/><path d="M15 4.6V8.4h3.6M8.5 12.5h7M8.5 16h5"/>',
      schedule: '<rect x="4" y="5.2" width="16" height="14.6" rx="2"/><path d="M4 9.6h16M8 3.6v3.2M16 3.6v3.2"/>',
      support: '<path d="M4.5 13a7.5 7.5 0 0 1 15 0"/><path d="M4 13.2h3.2v5.2H4zM16.8 13.2H20v5.2h-3.2z"/>'
    };
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || "") + "</svg>";
  }

  function tabBar(pageId) {
    var guide = { pickup: 1, pod: 1, finish: 1, "unable-to-finish": 1, returns: 1, missing: 1, onboarding: 1 };
    function tab(href, id, label, icon) {
      var on = id === "home" ? pageId === "home" :
        id === "guide" ? !!guide[pageId] :
        id === "schedule" ? pageId === "schedule" :
        pageId === "support";
      return '<a class="tab' + (on ? " is-on" : "") + '" href="' + href + '">' +
        tabIcon(icon) + "<span>" + esc(label) + "</span></a>";
    }
    return '<nav class="tabbar" aria-label="' + esc(C().pagerLabel) + '">' +
      tab("index.html", "home", C().back, "home") +
      tab("pickup.html", "guide", C().navGuide, "guide") +
      tab("schedule.html", "schedule", C().navSchedule, "schedule") +
      tab("support.html", "support", C().navSupport, "support") +
      "</nav>";
  }

  function footerHtml(dict) {
    var href = waHref((cfg().support || {}).whatsapp);
    var wa = href
      ? '<a class="footer-wa" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + waSvg(18) + "<span>" + esc(dict.waFooter) + "</span></a>"
      : "";
    return '<footer class="footer">' + wa + "<p>" + esc(dict.footer) + "</p></footer>";
  }

  function render() {
    var y = window.scrollY || 0;
    var pageId = document.body.getAttribute("data-page") || "home";
    var dict = C();
    document.documentElement.lang = lang === "es" ? "es" : (lang === "zh" ? "zh-Hans" : "en");
    var isHome = pageId === "home";
    var page = isHome ? dict.home : (dict.pages && dict.pages[pageId]);
    var main;
    if (!page) {
      main = '<p class="prose">This page is missing from assets/content.js (' + esc(pageId) + ").</p>";
      document.title = "DEL × SpeedX FAY";
    } else if (isHome) {
      main = renderHome();
      document.title = dict.center + " · DEL × SpeedX";
    } else {
      main = renderPage(page);
      document.title = page.title + " · DEL × SpeedX FAY";
    }
    app.innerHTML = header(isHome) + "<main>" + main + "</main>" + footerHtml(dict) + tabBar(pageId);
    if (y) window.scrollTo(0, y);
  }

  app.addEventListener("click", function (event) {
    var langBtn = event.target.closest("[data-set-lang]");
    if (langBtn) {
      event.preventDefault();
      setLang(langBtn.getAttribute("data-set-lang"));
      return;
    }
    var play = event.target.closest(".video-play");
    if (!play) return;
    var box = play.closest(".video");
    if (!box) return;
    var id = box.getAttribute("data-yt");
    if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) return;
    box.innerHTML = '<div class="video-frame"><iframe title="' + esc(C().playVideo) +
      '" src="https://www.youtube-nocookie.com/embed/' + id +
      '?rel=0&modestbranding=1&playsinline=1&autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  });

  render();
})();
