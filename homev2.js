/* Palaestra home v2 (homev2.js) — 03/12/2026, validated by Florent on the mockup ("Go", all weeks open).
   Seven blocks instead of twenty: hero, the eight 2027 weeks (compact, each opens the booking path), video + one review,
   three steps, a tailor-made banner, four questions, the final call. The removed sections stay in the HTML, hidden.
   Week data comes from book.js (window.PAL_WEEKS), so places left and prices live in one place. */
(function () {
  if (location.pathname !== "/" || window.__palHome) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function hide(el) { if (el) el.style.display = "none"; }
  function sectionWith(re) { return $$("section").filter(function (s) { var h = s.querySelector("h2,.ph-eyebrow,p"); return re.test(s.innerText.slice(0, 120)); })[0]; }
  function text(el, t) { if (el) el.textContent = t; }

  function css() {
    var s = document.createElement("style");
    s.textContent = ".pv2-list{display:flex;flex-direction:column;gap:10px;margin-top:22px}" +
      ".pv2-wk{display:grid;grid-template-columns:76px 1fr auto;gap:12px;align-items:center;background:#fff;border:1px solid #dcd8cc;border-radius:16px;padding:10px;color:#14281d;text-decoration:none;text-align:left}" +
      ".pv2-wk img{width:76px;height:76px;border-radius:12px;object-fit:cover;display:block}.pv2-wk .g{min-width:0}.pv2-wk b{display:block;font-size:17px;font-weight:700}" +
      ".pv2-wk small{display:block;color:#5d6b62;font-size:13.5px;line-height:1.35}.pv2-pill{display:inline-block;margin-top:5px;background:#a8862a;color:#fff;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-radius:99px;padding:2px 8px}" +
      ".pv2-wk .r{text-align:right}.pv2-wk .pr{font-family:'Coolvetica Condensed','Arial Narrow',sans-serif;font-size:24px;display:block;line-height:1}" +
      ".pv2-wk .go{display:inline-block;margin-top:6px;background:#d6f25a;color:#14281d;font-weight:700;font-size:13px;border-radius:99px;padding:7px 12px}" +
      ".pv2-note{font-size:14.5px;opacity:.85;margin:14px 0 0}.pv2-note a{font-weight:700;color:inherit}" +
      ".pv2-tm{background:#1b3a2a;color:#f2f0ea;border-radius:20px;padding:26px 22px;max-width:760px;margin:0 auto}.pv2-tm h2{color:#fff;margin:6px 0 10px}.pv2-tm p{color:#d5ddd6;margin:0 0 16px}" +
      ".pv2-tm a{display:inline-block;background:#d6f25a!important;color:#14281d!important;font-weight:700;border-radius:99px;padding:14px 22px;text-decoration:none}" +
      "#intro .hux-hint{display:none!important}" +
      "@media (min-width:768px){.pv2-list{display:grid;grid-template-columns:1fr 1fr}}";
    document.head.appendChild(s);
  }

  function run() {
    var W = window.PAL_WEEKS, top = $("#top"), intro = $("#intro");
    if (!W || !top || !intro || window.__palHome) return false;
    window.__palHome = 1; css();
    var ph = top.parentElement;

    // 1. The calendar right under the hero, all eight weeks, compact.
    ph.insertBefore(intro, top.nextSibling);
    var head = $(".ph-head", intro);
    if (head) {
      var p = $$("p", head).filter(function (x) { return x.textContent.length > 60; })[0];
      text(p, "All eight 2027 weeks are open. Reserve with a €500 deposit, fully refundable if the group is not right for you, or build a tailor-made week on your dates.");
      var h = $("h2", head); if (h && /calendar/i.test(h.textContent)) h.textContent = "The 2027 calendar";
    }
    var grid = $(".ph-weeks-grid", intro);
    if (grid) {
      var list = document.createElement("div"); list.className = "pv2-list";
      list.innerHTML = W.map(function (w) {
        return '<a class="pv2-wk" href="#book-' + w.id + '"><img src="' + w.img + '" alt="' + w.city + '" loading="lazy"><div class="g"><b>' + w.city + "</b><small>" + w.dates.replace(/ 2027$/, "") + " · " + w.days + " days</small>" +
          (w.left ? '<em class="pv2-pill">' + w.left + " places left</em>" : "") + '</div><div class="r"><span class="pr">' + (w.cur || "€") + w.price.toLocaleString("en-GB") + '</span><span class="go">Reserve</span></div></a>';
      }).join("");
      grid.parentNode.insertBefore(list, grid); hide(grid);
      $$("p,div,span", intro).forEach(function (x) { if (/^\s*Swipe to see/i.test(x.textContent) && x.textContent.length < 60) hide(x); });
      var note = document.createElement("p"); note.className = "pv2-note";
      note.innerHTML = 'Coming with friends? −10% each for two, −15% each for three. <a href="/weeks-2027">Details of every week →</a>';
      list.parentNode.insertBefore(note, list.nextSibling);
    }

    // 2. Video then one review, right after the calendar.
    var video = $("#proof-video"), reviews = $("#reviews");
    if (video) ph.insertBefore(video, intro.nextSibling);
    if (reviews) { ph.insertBefore(reviews, (video || intro).nextSibling); $$(".ph-rv", reviews).slice(1).forEach(hide); }

    // 3. Three steps, aligned with the booking path.
    var steps = sectionWith(/HOW IT WORKS/i);
    if (steps) {
      ph.insertBefore(steps, (reviews || video || intro).nextSibling);
      var hh = $$("h2,p", steps).filter(function (x) { return /application\s*to your first session/i.test(x.textContent); })[0]; text(hh, "Three steps to your week");
      var S = [["Your player card, 2 minutes", "Your level, your game in real situations, your goals. It decides your group."],
               ["Reserve with €500", "Fully refundable if the group is not right for you. One deposit covers your whole group."],
               ["A week built around your game", "The coach plays as the fourth player, video every day, and the Palaestra app keeps you going after."]];
      $$(".ph-step", steps).forEach(function (st, i) { if (i > 2) return hide(st); text($("h3", st), S[i][0]); text($("p", st), S[i][1]); });
      $$("a", steps).forEach(function (a) { if (/priority list|apply|qualify|find my week/i.test(a.textContent)) { var b = a.cloneNode(true); b.className = b.className.replace("js-apply", ""); b.setAttribute("href", "#intro"); b.textContent = "Find my week →"; a.parentNode.replaceChild(b, a); } });
    }

    // 4. Tailor-made: one banner instead of two long sections.
    var tm = $("#tailor-made");
    if (tm) {
      hide(tm);
      var ban = document.createElement("section"); ban.className = "ph-sec ph-paper";
      ban.innerHTML = '<div class="ph-wrap"><div class="pv2-tm"><p class="ph-eyebrow">Tailor-made</p><h2 class="ph-display">Your dates. Your group.</h2><p>Friends, family, company or club: the full Palaestra week on your dates, from one player to twelve.</p><a href="/tailor-made#build">Build your week →</a></div></div>';
      ph.insertBefore(ban, (steps || reviews || intro).nextSibling);
    }

    // 5. Four questions, then the final call.
    var faq = $("#faq");
    if (faq) {
      ph.insertBefore(faq, (ban || steps || intro).nextSibling);
      var keep = [/sure I will play with people at my level/i, /coming alone/i, /flight and/i, /can.t make my week/i];
      $$("details", faq).forEach(function (d) { var q = (d.querySelector("summary") || d).textContent; if (!keep.some(function (r) { return r.test(q); })) hide(d); });
      var c = $(".ph-faq-contact", faq); if (c && !c.querySelector(".pv2-all")) c.insertAdjacentHTML("afterbegin", '<a class="pv2-all" href="/faq" style="color:inherit;font-weight:700">All questions →</a><br>');
    }

    // 6. Hidden: method, "is this for you", the app, stories, the programme-by-email form.
    [sectionWith(/THE PALAESTRA METHOD/i), sectionWith(/IS THIS FOR YOU/i), $("#app"), sectionWith(/PADEL STORIES/i)].forEach(hide);
    $$(".wrap_flex").forEach(function (b) { if (/RECEIVE THE FULL PROGRAM/i.test(b.innerText)) hide(b.closest("section") || b); });

    // 7. Final call: all weeks are open.
    var fin = $(".ph-final");
    if (fin) {
      text($(".ph-eyebrow", fin), "All eight 2027 weeks are open · or your own dates");
      var lead = $(".ph-lead", fin); text(lead, "Reserve with a €500 deposit, fully refundable. Florent replies personally within one working day.");
      $$("a", fin).forEach(function (a) { if (/#apply|qualify|priority/i.test(a.getAttribute("href") + a.textContent)) { var b = a.cloneNode(true); b.className = b.className.replace("js-apply", ""); b.setAttribute("href", "#intro"); if (/qualify|priority/i.test(b.textContent)) b.textContent = "Find my week →"; a.parentNode.replaceChild(b, a); } });
    }
    return true;
  }
  var n = 0, t = setInterval(function () { if (run() || ++n > 40) clearInterval(t); }, 150);
})();
