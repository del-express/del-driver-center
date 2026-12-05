/* Weekly Availability — native page in the Driver Center.
   Reads the week, open/closed state and options from the Apps Script doGet,
   so dates change every week with no GitHub redeploy. Sends JSON as text/plain
   (CORS simple request, same as the payment-info page). No token in this file. */
(function () {
  "use strict";
  var KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var T = {
    en: {
      kicker: "DEL × SpeedX · FAY", title: "Weekly Availability", sub: "Select how many packages you can deliver each day",
      name: "Full Name", nameHint: "The name you used at onboarding", phone: "Phone Number", pin: "Driver PIN",
      pinHint: "Only if the warehouse gave you a PIN", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      weekend: "Delivering on weekends boosts your Tier priority.", submit: "Submit availability", sending: "Sending…",
      openUntil: "Open · closes {t}", closedNext: "Not open yet · opens {t}", closed: "Submissions are closed for this week.",
      loading: "Loading this week…", notConnected: "Weekly availability is not connected yet. Contact WhatsApp Support for this week's schedule.",
      loadFail: "Could not load this week. Check your connection and try again.", retry: "Try again",
      pickAll: "Choose an option for every day.", needName: "Enter your full name.", needPhone: "Enter a 10-digit US phone number.",
      netFail: "Could not send. Check your connection and try again.", done: "Submitted", doneSub: "Your availability for {w} is saved.",
      conf: "Confirmation", at: "Submitted", workingDays: "Days you can deliver", replaced: "This replaces your earlier submission.",
      again: "Change and submit again", home: "Back to home", backup: "Having trouble? Use the backup form",
      packages: "packages", wa: "WhatsApp Support"
    },
    es: {
      kicker: "DEL × SpeedX · FAY", title: "Disponibilidad semanal", sub: "Seleccione cuántos paquetes puede entregar cada día",
      name: "Nombre completo", nameHint: "El nombre que usó en el registro", phone: "Número de teléfono", pin: "PIN de conductor",
      pinHint: "Solo si el almacén le dio un PIN", days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
      weekend: "Repartir los fines de semana sube su prioridad de nivel (Tier).", submit: "Enviar disponibilidad", sending: "Enviando…",
      openUntil: "Abierto · cierra {t}", closedNext: "Aún no abre · abre {t}", closed: "El envío está cerrado para esta semana.",
      loading: "Cargando esta semana…", notConnected: "La disponibilidad semanal aún no está conectada. Contacte al Soporte de WhatsApp para el horario de esta semana.",
      loadFail: "No se pudo cargar esta semana. Revise su conexión e intente otra vez.", retry: "Intentar otra vez",
      pickAll: "Elija una opción para cada día.", needName: "Escriba su nombre completo.", needPhone: "Escriba un número de EE. UU. de 10 dígitos.",
      netFail: "No se pudo enviar. Revise su conexión e intente otra vez.", done: "Enviado", doneSub: "Su disponibilidad para {w} quedó guardada.",
      conf: "Confirmación", at: "Enviado", workingDays: "Días que puede repartir", replaced: "Esto reemplaza su envío anterior.",
      again: "Cambiar y enviar otra vez", home: "Volver al inicio", backup: "¿Problemas? Use el formulario de respaldo",
      packages: "paquetes", wa: "Soporte de WhatsApp"
    },
    zh: {
      kicker: "DEL × SpeedX · FAY", title: "每周排班", sub: "选择你每天能送多少件",
      name: "全名", nameHint: "填入职时用的名字", phone: "电话号码", pin: "司机 PIN",
      pinHint: "仓库给过你 PIN 才需要填", days: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      weekend: "周末出勤可以提高你的等级优先权。", submit: "提交排班", sending: "正在提交…",
      openUntil: "开放中 · {t} 截止", closedNext: "还没开放 · {t} 开放提交", closed: "本周排班已经截止。",
      loading: "正在读取本周排班…", notConnected: "每周排班还没接通。本周排班请联系 WhatsApp 客服。",
      loadFail: "读取失败，请检查网络后再试。", retry: "重试",
      pickAll: "每天都要选一个件数。", needName: "请填写全名。", needPhone: "请填写 10 位美国电话号码。",
      netFail: "提交失败，请检查网络后再试。", done: "提交成功", doneSub: "{w} 的排班已保存。",
      conf: "确认编号", at: "提交时间", workingDays: "能出勤的天数", replaced: "这次提交会替换你之前的提交。",
      again: "修改后重新提交", home: "回到首页", backup: "提交有问题？用备用表单",
      packages: "件", wa: "WhatsApp 客服"
    }
  };
  // Server error codes → localized text. The server's generic identity message is
  // deliberately the same for every identity failure (no hint whether a phone exists).
  var ERR = {
    en: { verify: "We could not verify your details. Use the full name and phone number you gave at onboarding. If it still fails, contact WhatsApp Support.",
      locked: "Too many attempts. Try again in 15 minutes or contact WhatsApp Support.", rate: "Too many submissions. Try again later.",
      wrong_week: "This page was out of date. It has been refreshed; check your answers and submit again.", busy: "Busy. Try again in a moment.",
      error: "Could not save. Try again." },
    es: { verify: "No pudimos verificar sus datos. Use el nombre completo y el teléfono que dio en el registro. Si sigue fallando, contacte al Soporte de WhatsApp.",
      locked: "Demasiados intentos. Intente en 15 minutos o contacte al Soporte de WhatsApp.", rate: "Demasiados envíos. Intente más tarde.",
      wrong_week: "La página estaba desactualizada. Ya se actualizó; revise sus respuestas y envíe otra vez.", busy: "Ocupado. Intente en un momento.",
      error: "No se pudo guardar. Intente otra vez." },
    zh: { verify: "无法核实你的信息。请用入职时填的全名和电话号码。还是不行就联系 WhatsApp 客服。",
      locked: "尝试次数太多，请 15 分钟后再试，或联系 WhatsApp 客服。", rate: "提交次数太多，请稍后再试。",
      wrong_week: "页面已过期，已经刷新。请检查后重新提交。", busy: "系统忙，请稍后再试。", error: "保存失败，请再试一次。" }
  };

  var S = { lang: "en", week: null, load: "idle", picks: {}, name: "", phone: "", pin: "", err: "", missing: {}, sending: false, done: null };
  var root = null;

  function cfg() { return window.DEL_AVAILABILITY_CONFIG || {}; }
  function t() { return T[S.lang] || T.en; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mockMode() { var m = /[?&]mock=(open|closed|verify)/.exec(location.search); return m ? m[1] : ""; }
  function waLink() {
    var raw = String(((window.DEL_CONFIG || {}).support || {}).whatsapp || "").trim();
    if (/^https?:\/\//i.test(raw)) return raw;
    var d = raw.replace(/\D/g, ""); return d.length >= 8 ? "https://wa.me/" + d : "";
  }
  function waText(s) { var h = waLink(); var w = t().wa; return h ? esc(s).split(esc(w)).join('<a href="' + esc(h) + '" target="_blank" rel="noopener">' + esc(w) + "</a>") : esc(s); }
  function when(iso, withDay) {
    if (!iso) return "";
    var loc = S.lang === "zh" ? "zh-CN" : (S.lang === "es" ? "es-US" : "en-US");
    var o = { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" };
    if (withDay) o.weekday = "short";
    return new Intl.DateTimeFormat(loc, o).format(new Date(iso)) + " ET";
  }
  function weekLabel(w) {
    var loc = S.lang === "zh" ? "zh-CN" : (S.lang === "es" ? "es-US" : "en-US");
    var f = new Intl.DateTimeFormat(loc, { month: "short", day: "numeric", timeZone: "UTC" });
    return f.format(new Date(w.dates[0].iso + "T12:00:00Z")) + " – " + f.format(new Date(w.dates[6].iso + "T12:00:00Z"));
  }

  // ---------------------------------------------------------------- data
  function mockWeek(kind) {
    var dates = KEYS.map(function (k, i) { var iso = "2026-12-" + (14 + i); return { key: k, iso: iso, md: "12/" + (14 + i) }; });
    return { ok: true, weekId: "2026-12-14", label: "Dec 14 – Dec 20", dates: dates, options: ["0", "100+", "150+", "200+"],
      open: kind !== "closed", reason: kind === "closed" ? "not_open_yet" : "open", opensAt: "2026-12-10T00:00:00-05:00",
      closesAt: "2026-12-12T23:59:59-05:00", nextOpensAt: kind === "closed" ? "2026-12-10T00:00:00-05:00" : "", pin: "off", backupFormUrl: "" };
  }
  function load() {
    var mm = mockMode();
    if (mm) { S.week = mockWeek(mm); S.load = "ok"; draw(); return; }
    var url = String(cfg().execUrl || "").trim();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(url)) { S.load = "none"; draw(); return; }
    S.load = "loading"; draw();
    fetch(url + "?t=" + Date.now(), { method: "GET", redirect: "follow", cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error("bad"); S.week = j; S.load = "ok"; draw(); })
      .catch(function () { S.load = "fail"; draw(); });
  }
  function send() {
    var w = S.week, x = t();
    S.err = ""; S.missing = {};
    var name = S.name.replace(/\s+/g, " ").trim(), digits = S.phone.replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
    if (!name) { S.err = x.needName; return draw(); }
    if (digits.length !== 10) { S.err = x.needPhone; return draw(); }
    KEYS.forEach(function (k) { if (!S.picks[k]) S.missing[k] = true; });
    if (Object.keys(S.missing).length) { S.err = x.pickAll; return draw(); }
    var hp = root.querySelector('input[name="company"]');
    var body = { weekId: w.weekId, fullName: name, phone: S.phone, pin: S.pin, days: S.picks, company: hp ? hp.value : "" };
    S.sending = true; draw();
    var mm = mockMode();
    var p = mm ? new Promise(function (res) { setTimeout(function () { res(mockSubmit(body, mm)); }, 400); })
      : fetch(cfg().execUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
        .then(function (r) { return r.json(); });
    p.then(function (r) {
      S.sending = false;
      if (r && r.ok) { S.done = r; window.scrollTo(0, 0); return draw(); }
      var code = (r && r.code) || "error";
      if ((code === "closed" || code === "wrong_week") && r.week) S.week = r.week;
      if (code === "invalid") S.err = r.field === "phone" ? x.needPhone : (r.field === "fullName" ? x.needName : x.pickAll);
      else if (code === "closed") S.err = x.closed;
      else S.err = (ERR[S.lang] || ERR.en)[code] || (ERR[S.lang] || ERR.en).error;
      draw();
    }).catch(function () { S.sending = false; S.err = x.netFail; draw(); });
  }
  function mockSubmit(b, mm) {
    if (mm === "verify") return { ok: false, code: "verify" };
    var wd = 0, vol = 0, V = { "0": 0, "100+": 100, "150+": 150, "200+": 200 };
    KEYS.forEach(function (k) { if (b.days[k] !== "0") wd++; vol += V[b.days[k]]; });
    return { ok: true, confirmationId: "WA1214-7KQ2XD", weekId: b.weekId, label: S.week.label, dates: S.week.dates,
      submittedAt: new Date().toISOString(), days: b.days, workingDays: wd, expectedVolume: vol, replaced: false };
  }

  // ---------------------------------------------------------------- views
  function header(w) {
    var x = t();
    return '<p class="wa-kicker">' + esc(x.kicker) + '</p><h2 class="wa-title">' + esc(x.title) + "</h2>" +
      (w ? '<p class="wa-week">' + esc(weekLabel(w)) + "</p>" : "");
  }
  function stateLine(w) {
    var x = t();
    if (w.open) return '<p class="wa-state is-open"><span class="wa-dot"></span>' + esc(x.openUntil.replace("{t}", when(w.closesAt, true))) + "</p>";
    var txt = w.nextOpensAt ? x.closedNext.replace("{t}", when(w.nextOpensAt, true)) : x.closed;
    return '<p class="wa-state is-closed"><span class="wa-dot"></span>' + esc(txt) + "</p>";
  }
  function backupLink(w) {
    var u = String((w && w.backupFormUrl) || "").trim();
    return /^https:\/\//.test(u) ? '<p class="wa-backup"><a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t().backup) + "</a></p>" : "";
  }
  function formView(w) {
    var x = t(), html = header(w) + '<p class="wa-sub">' + esc(x.sub) + "</p>" + stateLine(w);
    if (!w.open) return html + backupLink(w);
    html += '<form class="wa-form" novalidate autocomplete="on">' +
      '<label class="wa-field">' + esc(x.name) + '<input name="fullName" autocomplete="name" maxlength="80" value="' + esc(S.name) + '"><span class="wa-hint">' + esc(x.nameHint) + "</span></label>" +
      '<label class="wa-field">' + esc(x.phone) + '<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="' + esc(S.phone) + '"></label>' +
      (w.pin && w.pin !== "off" ? '<label class="wa-field">' + esc(x.pin) + '<input name="pin" inputmode="numeric" maxlength="8" value="' + esc(S.pin) + '">' +
        (w.pin === "if_set" ? '<span class="wa-hint">' + esc(x.pinHint) + "</span>" : "") + "</label>" : "") +
      '<div class="wa-hp" aria-hidden="true"><label>Company<input name="company" tabindex="-1" autocomplete="off"></label></div>';
    w.dates.forEach(function (d, i) {
      var k = KEYS[i];
      html += '<div class="wa-day' + (S.missing[k] ? " is-missing" : "") + '" role="group" aria-label="' + esc(x.days[i]) + '">' +
        '<div class="wa-day-head"><span class="wa-day-name">' + esc(x.days[i]) + '</span><span class="wa-day-date">' + esc(d.md) + "</span></div>" +
        (i >= 5 ? '<p class="wa-day-note">' + esc(x.weekend) + "</p>" : "") + '<div class="wa-opts">' +
        w.options.map(function (o) {
          return '<button type="button" class="wa-opt" data-day="' + k + '" data-val="' + esc(o) + '" aria-pressed="' + (S.picks[k] === o) + '">' + esc(o) + "</button>";
        }).join("") + "</div></div>";
    });
    html += (S.err ? '<p class="wa-err" role="alert">' + waText(S.err) + "</p>" : "") +
      '<button class="wa-submit" type="submit"' + (S.sending ? " disabled" : "") + ">" + esc(S.sending ? x.sending : x.submit) + "</button></form>" + backupLink(w);
    return html;
  }
  function doneView(r) {
    var x = t(), w = S.week;
    var rows = KEYS.map(function (k, i) {
      var v = r.days[k], z = v === "0";
      return "<tr><td>" + esc(x.days[i]) + " · " + esc((r.dates || w.dates)[i].md) + '</td><td class="' + (z ? "is-zero" : "") + '">' + esc(v) + "</td></tr>";
    }).join("");
    return '<div class="wa-done-icon" aria-hidden="true">✓</div>' + header(w) +
      '<p class="wa-sub"><strong>' + esc(x.done) + "</strong> · " + esc(x.doneSub.replace("{w}", weekLabel(w))) + "</p>" +
      '<div class="wa-conf">' + esc(x.conf) + ": <b>" + esc(r.confirmationId) + "</b><br>" + esc(x.at) + ": " + esc(when(r.submittedAt, true)) +
      (r.replaced ? "<br>" + esc(x.replaced) : "") + "</div>" +
      '<table class="wa-table">' + rows + "<tr><td>" + esc(x.workingDays) + "</td><td>" + esc(r.workingDays) + "</td></tr></table>" +
      '<div class="wa-actions"><button type="button" class="wa-btn2" data-wa="again">' + esc(x.again) + '</button>' +
      '<a class="wa-btn2" href="index.html">' + esc(x.home) + "</a></div>";
  }
  function draw() {
    if (!root) return;
    var x = t(), body;
    if (S.load === "none") body = header(null) + '<p class="wa-sub">' + waText(x.notConnected) + "</p>";
    else if (S.load === "loading" || S.load === "idle") body = header(null) + '<p class="wa-sub">' + esc(x.loading) + "</p>";
    else if (S.load === "fail") body = header(null) + '<p class="wa-err">' + esc(x.loadFail) + '</p><div class="wa-actions"><button type="button" class="wa-btn2" data-wa="retry">' + esc(x.retry) + "</button></div>";
    else if (S.done) body = doneView(S.done);
    else body = formView(S.week);
    root.innerHTML = '<section class="wa-card" aria-live="polite">' + body + "</section>";
  }
  function bind() {
    root.addEventListener("click", function (e) {
      var opt = e.target.closest(".wa-opt");
      if (opt) { S.picks[opt.getAttribute("data-day")] = opt.getAttribute("data-val"); delete S.missing[opt.getAttribute("data-day")]; draw(); return; }
      var a = e.target.closest("[data-wa]");
      if (!a) return;
      if (a.getAttribute("data-wa") === "again") { S.done = null; S.err = ""; load(); }
      if (a.getAttribute("data-wa") === "retry") load();
    });
    root.addEventListener("input", function (e) {
      var n = e.target.name;
      if (n === "fullName") S.name = e.target.value; else if (n === "phone") S.phone = e.target.value; else if (n === "pin") S.pin = e.target.value;
    });
    root.addEventListener("submit", function (e) { e.preventDefault(); if (!S.sending) send(); });
  }

  window.DEL_AVAILABILITY = {
    mount: function (el, lang) {
      if (!el) return;
      S.lang = T[lang] ? lang : "en";
      root = el; bind();
      if (S.load === "idle") load(); else draw();
    }
  };
})();
