/* Betavivess Steel — site betiği (bağımlılıksız) */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---- Ayarları bağla (telefon, WhatsApp, e-posta, Instagram) ---- */
  if (C.phoneIntl) $$(".js-tel").forEach(function (a) { a.href = "tel:" + C.phoneIntl; });
  if (C.phoneDisplay) $$(".js-phone").forEach(function (el) { el.textContent = C.phoneDisplay; });
  if (C.whatsappNumber) {
    var wa = "https://wa.me/" + C.whatsappNumber + (C.whatsappMessage ? "?text=" + encodeURIComponent(C.whatsappMessage) : "");
    $$(".js-wa").forEach(function (a) { a.href = wa; });
  }
  if (C.email) $$(".js-email").forEach(function (a) { a.href = "mailto:" + C.email; a.textContent = C.email; });
  if (C.instagram) $$(".js-ig").forEach(function (a) { a.href = C.instagram; });
  if (C.instagramHandle) $$(".js-ig-handle").forEach(function (a) { a.textContent = C.instagramHandle; });
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Üst menü ---- */
  var hdr = $(".hdr"), burger = $("#burger"), nav = $("#nav");
  function onScroll() {
    hdr.classList.toggle("is-solid", window.scrollY > 20);
    if (window.scrollY < 300) $$("#nav a").forEach(function (a) { a.classList.remove("is-active"); });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function closeNav() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Menüyü aç"); }
  burger.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    hdr.classList.add("is-solid");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });

  /* Aktif bölüm vurgusu */
  if ("IntersectionObserver" in window) {
    var links = {};
    $$("a", nav).forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          $$("a", nav).forEach(function (a) { a.classList.remove("is-active"); });
          links[e.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { so.observe(s); });
  }

  /* ---- Galeri ---- */
  var CATS = window.GALLERY_CATEGORIES || {};
  var ITEMS = window.GALLERY || [];
  var gal = $("#gallery"), filters = $("#filters");

  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function igCard() {
    var href = C.instagram || "https://www.instagram.com/demircankardeslerferforje/";
    var handle = C.instagramHandle || "@demircankardeslerferforje";
    return '<a class="gal__item gal__item--ig js-ig" href="' + esc(href) + '" target="_blank" rel="noopener">' +
      '<span class="gal__ig-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg><i></i></span>' +
      '<b>Daha fazlası Instagram\'da</b>' +
      '<small>' + esc(handle) + '</small></a>';
  }

  function render(cat) {
    if (!gal) return;
    var list = ITEMS.filter(function (it) { return it.src && (cat === "all" || it.category === cat); });
    var html = list.map(function (it, i) {
      var label = CATS[it.category] || "";
      return '<figure class="gal__item" style="animation-delay:' + (i * 40) + 'ms">' +
        '<img src="' + esc(it.src) + '" alt="' + esc(it.alt || it.title) + '" loading="lazy" decoding="async">' +
        '<button type="button" data-src="' + esc(it.src) + '" data-cap="' + esc(it.title) + '" aria-label="' + esc(it.title) + ' — büyüt"></button>' +
        '<figcaption class="gal__cap"><b>' + esc(it.title) + '</b><small>' + esc(label) + '</small></figcaption></figure>';
    }).join("");
    gal.innerHTML = html + igCard();
    $$("img", gal).forEach(function (img) {
      img.addEventListener("error", function () {
        var fig = img.closest(".gal__item");
        if (fig) fig.remove();
      });
    });
  }
  if (filters) {
    var used = {}; ITEMS.forEach(function (it) { if (it.src) used[it.category] = 1; });
    var keys = ["all"].concat(Object.keys(CATS).filter(function (k) { return used[k]; }));
    filters.innerHTML = keys.map(function (k, i) {
      return '<button type="button" data-cat="' + k + '" aria-pressed="' + (i === 0) + '">' + (k === "all" ? "Tümü" : esc(CATS[k])) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", filters).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render(b.getAttribute("data-cat"));
    });
  }
  render("all");

  /* Lightbox */
  var lb = $("#lightbox");
  var lbIndex = 0;
  var lbList = [];

  function photoButtons() {
    return $$(".gal__item:not(.gal__item--ig) button[data-src]", gal);
  }
  function showLb(i) {
    if (!lbList.length) return;
    lbIndex = (i + lbList.length) % lbList.length;
    var it = lbList[lbIndex];
    var img = $("#lbImg");
    img.src = it.src;
    img.alt = it.alt || it.cap;
    $("#lbCap").textContent = it.cap;
    var cnt = $("#lbCount");
    if (cnt) cnt.textContent = (lbIndex + 1) + " / " + lbList.length;
    var prev = $("#lbPrev"), next = $("#lbNext");
    var many = lbList.length > 1;
    if (prev) prev.hidden = !many;
    if (next) next.hidden = !many;
    if (lb.showModal && !lb.open) lb.showModal();
  }
  function openLbAt(btn) {
    var buttons = photoButtons();
    lbList = buttons.map(function (b) {
      return { src: b.getAttribute("data-src"), cap: b.getAttribute("data-cap"), alt: b.getAttribute("aria-label") };
    });
    showLb(Math.max(0, buttons.indexOf(btn)));
  }
  if (lb && gal) {
    gal.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-src]"); if (!b) return;
      openLbAt(b);
    });
    $("#lbClose").addEventListener("click", function () { lb.close(); });
    var prev = $("#lbPrev"), next = $("#lbNext");
    if (prev) prev.addEventListener("click", function (e) { e.stopPropagation(); showLb(lbIndex - 1); });
    if (next) next.addEventListener("click", function (e) { e.stopPropagation(); showLb(lbIndex + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
    if (!lb || !lb.open) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); showLb(lbIndex - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showLb(lbIndex + 1); }
  });

  /* ---- Hizmet kartından teklif formuna ---- */
  var sel = $("#q-hizmet");
  $$("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      var v = a.getAttribute("data-service").replace(/&amp;/g, "&");
      if (sel) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === v) sel.selectedIndex = i;
    });
  });

  /* ---- Teklif formu: WhatsApp / e-posta (arka uç yok) ---- */
  var form = $("#qform"), msg = $("#qform-msg"), via = "wa";
  if (form) {
    $$("button[type=submit]", form).forEach(function (b) {
      b.addEventListener("click", function () { via = b.getAttribute("data-via"); });
    });
    var baseNote = msg ? msg.textContent : "";
    function bad(id, on) {
      var el = $("#" + id), box = el.closest(".field"), er = $("#" + id + "-e");
      if (box) box.classList.toggle("is-bad", on);
      if (er) er.hidden = !on;
      el.setAttribute("aria-invalid", on ? "true" : "false");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var ad = f.ad.value.trim(), tel = f.tel.value.trim();
      var okAd = ad.length >= 2, okTel = tel.replace(/\D/g, "").length >= 10;
      bad("q-ad", !okAd); bad("q-tel", !okTel);
      if (!okAd || !okTel) { (okAd ? f.tel : f.ad).focus(); if (msg) { msg.classList.remove("ok"); msg.textContent = "Lütfen işaretli alanları kontrol edin."; } return; }
      var il = f.il.value.trim(), hz = f.hizmet.value, ac = f.aciklama.value.trim();
      var lines = ["Merhaba, Betavivess Steel'den fiyat teklifi almak istiyorum.", "",
        "Ad soyad / firma: " + ad, "Telefon: " + tel];
      if (il) lines.push("İl: " + il);
      if (hz) lines.push("Hizmet türü: " + hz);
      if (ac) lines.push("", "Açıklama:", ac);
      var text = lines.join("\n");
      if (via === "mail") {
        var subject = "Teklif talebi" + (hz ? " — " + hz : "") + (il ? " (" + il + ")" : "");
        window.location.href = "mailto:" + (C.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      } else {
        var url = "https://wa.me/" + (C.whatsappNumber || "") + "?text=" + encodeURIComponent(text);
        var a = document.createElement("a");
        a.href = url; a.target = "_blank"; a.rel = "noopener";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      }
      if (msg) { msg.classList.add("ok"); msg.textContent = "Mesajınız " + (via === "mail" ? "e-posta" : "WhatsApp") + " uygulamasında hazırlandı. Göndermeyi unutmayın."; }
    });
    ["q-ad", "q-tel"].forEach(function (id) {
      $("#" + id).addEventListener("input", function () { bad(id, false); });
    });
  }

  /* ---- Görünür olunca beliren öğeler ---- */
  var rv = $$(".card, .why__list li, .step, .proj__photo, .proj__info, .contact__list li, .sec__head, .qform");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    rv.forEach(function (el) { el.classList.add("rv"); });
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) {
          var sib = Array.prototype.indexOf.call(e.target.parentNode.children, e.target);
          e.target.style.transitionDelay = Math.min(sib, 6) * 60 + "ms";
          e.target.classList.add("in"); io.unobserve(e.target);
          setTimeout(function (t) { t.style.transitionDelay = ""; }, 1300, e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  }
})();
