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
    if (P === "/weeks-2027") walk({ "Private week for your group": "Tailor-made week for your group" });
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
    if (P === "/form/thank-you-form") thanks();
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  setTimeout(run, 1800); setTimeout(run, 4000); // cards and modals built later by other scripts
})();
