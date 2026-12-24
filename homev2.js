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
      ".pv2-blog{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:2px}.pv2-blog li{border-top:1px solid #dcd8cc}.pv2-blog li:last-child{border-bottom:1px solid #dcd8cc}.pv2-blog a{display:block;padding:14px 0;color:inherit;font-weight:600;text-decoration:none}" +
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
      text(p, "All eight 2027 weeks are open. Reserve with a free 15-minute call with Florent, nothing to pay at this stage, or build a tailor-made week on your dates.");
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

    // 2. Video then the Google reviews, right after the calendar.
    var video = $("#proof-video"), reviews = $("#reviews");
    if (video) ph.insertBefore(video, intro.nextSibling);
    if (reviews) ph.insertBefore(reviews, (video || intro).nextSibling); // all Google reviews stay (Florent, 03/12)

    // 2b. The method stays: it says what happens during the week (Florent, 03/12: everything needed to book).
    var method = sectionWith(/THE PALAESTRA METHOD/i);
    if (method) ph.insertBefore(method, (reviews || video || intro).nextSibling);
    // 3. Three steps, aligned with the booking path.
    var steps = sectionWith(/HOW IT WORKS/i);
    if (steps) {
      ph.insertBefore(steps, (method || reviews || video || intro).nextSibling);
      var hh = $$("h2,p", steps).filter(function (x) { return /application\s*to your first session/i.test(x.textContent); })[0]; text(hh, "Three steps to your week");
      var S = [["Your player card, 2 minutes", "Your level, your game in real situations, your goals. It decides your group."],
               ["A free call with Florent, 15 minutes", "He confirms your place and your group after the call. Nothing to pay before. One call covers your whole group."],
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

    // 5. The full FAQ plus three booking questions, then the final call.
    var faq = $("#faq");
    if (faq) {
      ph.insertBefore(faq, (ban || steps || intro).nextSibling);
      var first = $("details", faq);
      if (first && !faq.querySelector(".pv2-q")) {
        var add = [["Do I pay anything to reserve?", "No. You reserve by booking a free 15-minute call with Florent, one call for your whole group. Your place is confirmed after the call, and Florent then sends you the payment details for your week. If your plans change, your place moves to any other 2027 week."],
                   ["Is there a price for friends or couples?", "Yes. Two players booking together get 10% off each, three players get 15% off each, and you train in the same group. One call with Florent covers all of you."],
                   ["How do I pay?", "Once Florent confirms your place after the call, you pay by card, Apple Pay or Google Pay through Stripe, a secure payment page. Prices are in euros; the Miami week is priced in US dollars."]];
        add.forEach(function (q) {
          var d = first.cloneNode(true); d.classList.add("pv2-q"); d.removeAttribute("open");
          var sm = d.querySelector("summary"), body = [].slice.call(d.children).filter(function (x) { return x !== sm; });
          var qn = sm.querySelector("span,h3,div") || sm; if (qn === sm) sm.textContent = q[0]; else qn.textContent = q[0];
          if (body.length) { body[0].textContent = q[1]; body.slice(1).forEach(function (x) { x.remove(); }); } else d.insertAdjacentHTML("beforeend", "<p>" + q[1] + "</p>");
          first.parentNode.insertBefore(d, first);
        });
      }
      var fix = [[/sure I will play with people at my level/i, "Your player card, two minutes before you book, tells us your level, how you play in real situations and your goals. We build groups of three players per coach from it, nine players maximum, and your coach confirms the group on day 1."],
                 [/included in the price/i, "Palaestra weeks are coaching only: the padel programme, four hours on court a day, courts, daily video analysis and recovery, and the Palaestra app. Per person: €2,300 for the five-day weeks (Dubai, Bangkok), €2,500 for the seven-day weeks (Bali, Koh Samui, Phuket, Da Nang), $3,990 for Miami. Groups of two or three get 10% or 15% off each. Tailor-made weeks are quoted within 24 hours."]];
      $$("details", faq).forEach(function (d) {
        var sm = d.querySelector("summary"); if (!sm) return;
        fix.forEach(function (f) { if (f[0].test(sm.textContent)) { var b = [].slice.call(d.children).filter(function (x) { return x !== sm; }); if (b.length) { b[0].textContent = f[1]; b.slice(1).forEach(function (x) { x.remove(); }); } } });
      });
      $$("h2", faq).forEach(function (h) { if (/before you apply/i.test(h.textContent)) h.textContent = "Before you book"; });
      var c = $(".ph-faq-contact", faq); if (c && !c.querySelector(".pv2-all")) c.insertAdjacentHTML("afterbegin", '<a class="pv2-all" href="/faq" style="color:inherit;font-weight:700">All questions →</a><br>');
    }

    // 6. Hidden: method, "is this for you", the app, stories, the programme-by-email form.
    [sectionWith(/IS THIS FOR YOU/i), $("#app")].forEach(hide);
    // Stories stay for SEO (internal links to the articles), as a compact list instead of large image cards.
    var stories = sectionWith(/PADEL STORIES/i);
    if (stories) {
      var links = $$('a[href*="/blog/"]', stories).filter(function (a, i, arr) { return arr.findIndex(function (b) { return b.getAttribute("href") === a.getAttribute("href"); }) === i; });
      var box = document.createElement("section"); box.className = "ph-sec ph-paper";
      box.innerHTML = '<div class="ph-wrap"><p class="ph-eyebrow">Padel stories</p><h2 class="ph-display" style="margin-bottom:14px">From the court</h2><ul class="pv2-blog">' +
        links.map(function (a) { var h = a.querySelector("h3,h4") || a; var t = h.textContent.replace(/Read\s*→/i, "").replace(/^[A-Z ]+·[^A-Z]*\d{4}\s*/, "").trim(); return '<li><a href="' + a.getAttribute("href") + '">' + t + " →</a></li>"; }).join("") +
        '</ul><p class="pv2-note"><a href="/blog/blog">All articles on the blog →</a></p></div>';
      hide(stories); ph.insertBefore(box, faq || null);
    }
    $$(".wrap_flex").forEach(function (b) { if (/RECEIVE THE FULL PROGRAM/i.test(b.innerText)) hide(b.closest("section") || b); });

    // 7. Final call: all weeks are open.
    var fin = $(".ph-final");
    if (fin) {
      text($(".ph-eyebrow", fin), "All eight 2027 weeks are open · or your own dates");
      var lead = $(".ph-lead", fin); text(lead, "Book a free 15-minute call with Florent to reserve your place. Nothing to pay at this stage.");
      $$("a", fin).forEach(function (a) { if (/#apply|qualify|priority/i.test(a.getAttribute("href") + a.textContent)) { var b = a.cloneNode(true); b.className = b.className.replace("js-apply", ""); b.setAttribute("href", "#intro"); if (/qualify|priority/i.test(b.textContent)) b.textContent = "Find my week →"; a.parentNode.replaceChild(b, a); } });
    }
    return true;
  }
  var n = 0, t = setInterval(function () { if (run() || ++n > 40) clearInterval(t); }, 150);
})();
