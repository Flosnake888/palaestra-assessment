/* Palaestra site coherence fixes (sitefix.js) — 03/12/2026. One script, applied page by page, acting on the path.
   Baseline "Play with purpose" (since 02/12), "Tailor-made" instead of "Private", CTAs that go where they say,
   on-brand thank-you page. */
(function () {
  var P = location.pathname.replace(/\/$/, "") || "/";
  function walk(map) { // replace text in text nodes, keeps elements and listeners
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, k;
    while ((n = w.nextNode())) { var v = n.nodeValue, o = v; for (k in map) if (v.indexOf(k) > -1) v = v.split(k).join(map[k]); if (v !== o) n.nodeValue = v; }
  }
  function relink(sel, href, label, test) { // replaces the element to drop old click handlers (old qualify modal)
    [].forEach.call(document.querySelectorAll(sel), function (a) {
      if (test && !test(a)) return;
      var b = a.cloneNode(true); b.setAttribute("href", href); b.classList.remove("js-apply"); if (label) b.textContent = label; a.parentNode.replaceChild(b, a);
    });
  }
  var BASE = { "Live like a pro": "Play with purpose", "LIVE LIKE A PRO": "PLAY WITH PURPOSE", "Live Like A Pro": "Play With Purpose" };

  function run() {
    walk(BASE);
    if (P === "/") {
      // Hero "Find my week" opened the old "check if I qualify" form: it now goes to the 2027 calendar.
      relink(".ph-cta-row a.js-apply, a.js-apply:not(article a)", "#intro", null, function (a) { return !a.closest("article"); });
      relink("#pal-sticky a", "#intro", "Find my week →"); // the sticky bar clicked the old hero button
      [].forEach.call(document.querySelectorAll('a[href="#intro"]'), function (a) { if (a._pg) return; a._pg = 1; a.addEventListener("click", function (e) { var t = document.getElementById("intro"); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); } }); });
      walk({ "Check if I qualify": "Join the priority list", "CHECK IF I QUALIFY": "JOIN THE PRIORITY LIST", "2027 EXPERIENCES": "2027 WEEKS", "2027 experiences": "2027 weeks" });
    }
    if (P === "/weeks-2027") walk({ "Private week for your group": "Tailor-made week for your group" }), progLinks();
    if (P === "/about-us") relink('a[href="/#apply"]', "/weeks-2027", null);
    if (P === "/tailor-made") [].forEach.call(document.querySelectorAll('a[href="#apply"]'), function (a) { a.setAttribute("href", "#build"); });
    if (P === "/programme-dubai") relink('a[href="#apply"]', "#book-dxb1", null, function (a) { return /qualify/i.test(a.textContent); }), walk({ "Check if I qualify": "Check my level" });
    if (P === "/dubai-day-by-day") relink('a[href*="programme-dubai"][href*="#apply"]', "https://www.palaestra.fr/weeks-2027#book-dxb1", "Reserve your place →");
    if (P === "/bali-day-by-day") {
      walk({ "10–17 OCTOBER 2026": "21–28 FEBRUARY 2027", "10–17 October 2026": "21–28 February 2027", "10 to 17 October 2026": "21 to 28 February 2027" });
      relink('a[href*="programme-bali"]', "https://www.palaestra.fr/weeks-2027#book-bali", "Reserve your place →");
      document.title = "Palaestra Bali · The padel programme · February 2027";
    }
    if (P === "/404") walk({ "© 2025": "© 2026" });
    if (P === "/faq") faq();
    if (P === "/form/thank-you-form") thanks();
  }

  function progLinks() { // 24/12/2026 (go Florent): each week with a programme page gets a visible link under its row
    if (document.querySelector(".w27-prog")) return;
    var M = { "Dubai": "/programme-dubai", "Bali": "/programme-bali", "Koh Samui": "/programme-samui", "Phuket": "/padel-week-phuket", "Miami": "/padel-week-miami", "Bangkok": "/padel-week-bangkok", "Da Nang": "/padel-week-danang" };
    var st = document.createElement("style");
    st.textContent = ".w27-prog{display:inline-block;margin:6px 0 2px 14px;font-size:14px;font-weight:600;color:#1b3a2a;text-decoration:underline;text-underline-offset:3px}.w27-prog:hover{color:#a8862a}";
    document.head.appendChild(st);
    [].forEach.call(document.querySelectorAll(".w27-list > li > .w27-row"), function (r) {
      var u = M[(r.getAttribute("data-week") || "").split(",")[0]];
      if (!u) return;
      var a = document.createElement("a");
      a.className = "w27-prog"; a.href = u; a.textContent = "Programme, club and daily schedule \u2192";
      r.parentNode.appendChild(a);
    });
  }

  function thanks() {
    if (document.getElementById("pt")) return;
    var disp = '"Coolvetica Condensed","Arial Narrow",sans-serif';
    var s = document.createElement("style");
    s.textContent = "body>*:not(#pt):not(script):not(style){display:none!important}body{background:#f2f0ea!important;margin:0}" +
      "#pt{min-height:100vh;background:#f2f0ea;color:#14281d;font-family:inherit;padding:0 max(18px,env(safe-area-inset-right)) 48px max(18px,env(safe-area-inset-left))}" +
      "#pt .in{max-width:560px;margin:0 auto}#pt .top{padding:28px 0 8px;display:flex;justify-content:space-between;align-items:center}#pt .brand{font-family:" + disp + ";font-size:24px;letter-spacing:.06em;color:#1b3a2a;text-decoration:none}" +
      "#pt .eb{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#a8862a;font-weight:700;margin:40px 0 10px}" +
      "#pt h1{font-family:" + disp + ";font-weight:400;font-size:44px;line-height:1;text-transform:uppercase;margin:0 0 14px;color:#14281d}" +
      "#pt .lede{font-size:17px;line-height:1.55;color:#4c5a51;margin:0 0 26px}#pt ol{list-style:none;padding:0;margin:0 0 28px;display:flex;flex-direction:column;gap:10px;counter-reset:s}" +
      "#pt li{background:#fff;border:1px solid #dcd8cc;border-radius:14px;padding:14px 16px 14px 54px;position:relative;font-size:15px;line-height:1.45;counter-increment:s}" +
      "#pt li:before{content:counter(s);position:absolute;left:16px;top:13px;width:26px;height:26px;border-radius:50%;background:#1b3a2a;color:#f2f0ea;display:grid;place-items:center;font-size:13px;font-weight:700}#pt li b{display:block;margin-bottom:2px}" +
      "#pt .btn{display:block;text-align:center;border-radius:99px;padding:16px 20px;font-weight:700;text-decoration:none;margin-bottom:10px}#pt .lime{background:#d6f25a;color:#14281d}#pt .dark{background:#1b3a2a;color:#f2f0ea}#pt .ghost{color:#1b3a2a;border:1.5px solid #1b3a2a}" +
      "#pt .fine{font-size:13px;color:#5d6b62;margin-top:22px;text-align:center}";
    document.head.appendChild(s);
    var d = document.createElement("div"); d.id = "pt";
    d.innerHTML = '<div class="in"><div class="top"><a class="brand" href="/">PALAESTRA</a></div>' +
      '<p class="eb">Request received</p><h1>Thank you. Florent replies within one working day.</h1>' +
      '<p class="lede">Your request is with us. Here is what happens next.</p>' +
      "<ol><li><b>Florent reads your request today</b>Your level, your dates and your group.</li>" +
      "<li><b>You hear from him on WhatsApp or by email</b>With the right week for your level, or a plan and a quote for your own dates.</li>" +
      "<li><b>A 15-minute call if you want one</b>To shape the week around your game before anything is booked.</li></ol>" +
      '<a class="btn lime" href="https://wa.me/33783011408?text=' + encodeURIComponent("Hi Florent, I just sent my request on palaestra.fr. My question: ") + '">WhatsApp Florent now</a>' +
      '<a class="btn dark" href="https://calendly.com/contact-palaestra/30min?utm_source=thank_you">Book a 15-minute call</a>' +
      '<a class="btn ghost" href="/weeks-2027">See the 2027 weeks</a>' +
      '<p class="fine">Palaestra · Play with purpose · contact@palaestra.fr</p></div>';
    document.body.appendChild(d); window.scrollTo(0, 0);
  }


  var FAQ_UPD = {"How much does a Palaestra padel experience cost?": "Group weeks are priced per person, coaching only: €2,300 for the five-day weeks (Dubai, Bangkok), €2,500 for the seven-day weeks (Bali, Koh Samui, Phuket, Da Nang) and $3,990 in Miami. Two players booking together get 10% off each, three get 15% off each. Tailor-made experiences start from €2,100 per person: the tailor-made page gives you an indicative price in one minute, and a firm quote follows within 24 hours of a short call.", "Where and when are the 2027 Palaestra weeks?": "Dubai, 25 to 29 January (5 days). Bali, 21 to 28 February (7 days). Koh Samui, 11 to 17 March (7 days). Phuket, 4 to 10 April (7 days). Miami, 12 to 16 April (5 days). Bangkok, 13 to 17 May (5 days). Da Nang, Vietnam, 14 to 20 June (7 days). Dubai, 13 to 17 September (5 days). All eight weeks are open: book a free 15-minute call with Florent to reserve your place, with nothing to pay at this stage.", "What level do I need to join a Palaestra experience?": "The group weeks are built for low intermediate to high intermediate players. Your player card, two minutes before you book, places you in a balanced group of three players per coach, and your coach confirms it on day 1. Beginners and advanced players: Florent builds the right group or a tailor-made week with you on a short call.", "How do I book a place?": "Three steps: (1) pick your week and fill in your player card, two minutes; (2) book a free 15-minute call with Florent about the week, your group and your goals; (3) Florent confirms your place after the call, sends you the payment details and introduces your coach and your group on WhatsApp. Nothing to pay before the call.", "What if I can't make my week?": "You never lose your place. If your plans change, your place moves to any other 2027 week, free of charge. Tell us as early as you can so we can rebalance the groups."};
  var FAQ_NEW = [["Do I pay anything to reserve?", "No. You reserve by booking a free 15-minute call with Florent, one call for your whole group. Your place is confirmed after the call, and Florent then sends you the payment details for your week. If your plans change, your place moves to any other 2027 week."], ["Is there a price for friends or couples?", "Yes. Two players booking together get 10% off each, three players get 15% off each, and you train in the same group. One call with Florent covers all of you."], ["How do I pay?", "Once Florent confirms your place after the call, you pay by card, Apple Pay or Google Pay through Stripe, a secure payment page. Prices are in euros; the Miami week is priced in US dollars."]];
  function faq() { // aligned with the booking path (03/12/2026; 24/12/2026: deposit removed, call with Florent); the JSON-LD is updated in the page settings
    var ds = [].slice.call(document.querySelectorAll("details")), book = null;
    ds.forEach(function (d) {
      var sm = d.querySelector("summary"); if (!sm) return; var q = sm.textContent.trim().replace(/’/g, "'"); var a = FAQ_UPD[q];
      if (q === "How do I book a place?") book = d;
      if (a) { var b = [].slice.call(d.children).filter(function (x) { return x !== sm; }); if (b.length) { b[0].textContent = a; b.slice(1).forEach(function (x) { x.remove(); }); } }
    });
    if (book && !document.querySelector(".pv2-q")) {
      var after = book;
      FAQ_NEW.forEach(function (q) {
        var d = book.cloneNode(true); d.classList.add("pv2-q"); d.removeAttribute("open");
        var sm = d.querySelector("summary"), b = [].slice.call(d.children).filter(function (x) { return x !== sm; });
        var qn = sm.querySelector("span,h2,h3,div") || sm; qn.textContent = q[0];
        if (b.length) { b[0].textContent = q[1]; b.slice(1).forEach(function (x) { x.remove(); }); }
        after.parentNode.insertBefore(d, after.nextSibling); after = d;
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  setTimeout(run, 1800); setTimeout(run, 4000); // cards and modals built later by other scripts
})();
