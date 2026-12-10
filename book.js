/* Palaestra booking path (book.js) — 03/12/2026.
   Week + group -> details (the lead is created here, v4 06/12) -> player card (level in words, real-game situations, shot ratings, goals) -> reserve (one €500 deposit
   for the whole group, partners' WhatsApp) or a call with Florent. Beginner and Advanced always go to a call.
   Opens over any page: clicks on the deposit Stripe links, links to #book or #book-<week>, [data-pal-book="<week>"].
   The lead goes to the Webflow form "Weeks 2027" (ingested by the funnel), then to the Stripe deposit link. */
(function () {
  if (window.__palBook) return; window.__palBook = 1;
  var SITE = "688093368e313e020c265a67", FORM = { name: "Weeks 2027", pageId: "6aea93d44d56279d94e1ea84", elementId: "fcbe17f3-24e1-7f88-276a-21cb5be139f1" };
  var CAL = "https://calendly.com/contact-palaestra/30min";
  var IMG = "https://cdn.prod.website-files.com/688093368e313e020c265a67/";
  // All eight 2027 weeks are open (Florent, 03/12/2026). "left" only where Florent gave the number.
  var WEEKS = [
    { id: "dxb1", city: "Dubai", dates: "25–29 January 2027", label: "Dubai, 25-29 Jan 2027", days: 5, club: "Padel One", price: 2300, left: 3, dep: "https://book.stripe.com/fZucN68TReSqf0xfJI5EY0N", img: IMG + "6aea900670bb620bbe0bc27d_card-dubai.webp" },
    { id: "bali", city: "Bali", dates: "21–28 February 2027", label: "Bali, 21-28 Feb 2027", days: 7, club: "Oasis", price: 2500, left: 4, dep: "https://book.stripe.com/7sY7sM5HF39I6u12WW5EY0O", img: IMG + "6aea900575990bdd5f8517fb_card-bali.webp" },
    { id: "samui", city: "Koh Samui", dates: "11–17 March 2027", label: "Koh Samui, 11-17 Mar 2027", days: 7, price: 2500, dep: "https://buy.stripe.com/aFa4gAda7bGe2dLbts5EY15", img: IMG + "6aea90064641cbf9682b6ea1_card-samui.webp" },
    { id: "phuket", city: "Phuket", dates: "4–10 April 2027", label: "Phuket, 4-10 Apr 2027", days: 7, price: 2500, dep: "https://buy.stripe.com/00w5kE7PN25E3hP4105EY16", img: IMG + "6aea9006e5a2130979c2d6dd_card-phuket.webp" },
    { id: "miami", city: "Miami", dates: "12–16 April 2027", label: "Miami, 12-16 Apr 2027", days: 5, price: 3990, cur: "$", dep: "https://buy.stripe.com/bJe3cw3zx6lUf0xfJI5EY17", img: IMG + "6aea9006bc0a19cfed1cca96_card-miami.webp" },
    { id: "bkk", city: "Bangkok", dates: "13–17 May 2027", label: "Bangkok, 13-17 May 2027", days: 5, price: 2300, dep: "https://buy.stripe.com/dRm8wQ4DB4dMg4B7dc5EY18", img: IMG + "6aea900575990bdd5f851813_card-bangkok.webp" },
    { id: "danang", city: "Da Nang", dates: "14–20 June 2027", label: "Da Nang, 14-20 Jun 2027", days: 7, price: 2500, dep: "https://buy.stripe.com/cNibJ22vt39Ig4Bapo5EY19", img: IMG + "6aea90053f8d23da0e31f8bc_card-danang.webp" },
    { id: "dxb9", city: "Dubai", dates: "13–17 September 2027", label: "Dubai, 13-17 Sep 2027", days: 5, club: "Padel One", price: 2300, left: 6, dep: "https://book.stripe.com/00w28s4DBfWucSpcxw5EY0R", img: IMG + "6aea900670bb620bbe0bc27d_card-dubai.webp" }];
  window.PAL_WEEKS = WEEKS;
  var LINKID = { fZucN68TReSqf0xfJI5EY0N: "dxb1", "14AdRa4DBcKi7y58hg5EY0Q": "dxb1", "7sY7sM5HF39I6u12WW5EY0O": "bali", "00w28s4DBfWucSpcxw5EY0R": "dxb9" };
  var PARTY = [{ n: 1, l: "Just me", s: "We match you with players of your level", d: 0 }, { n: 2, l: "Me and a partner", s: "Same group, same court, you train as a pair", d: 0.10 }, { n: 3, l: "Three of us", s: "Your own court and your own coach all week", d: 0.15 }];
  var LV = [{ l: "Beginner", d: "I am learning the basics and the walls" }, { l: "Low intermediate", d: "I rally, the walls and the net are still hard" }, { l: "Intermediate", d: "I hold rallies and use the glass, the overheads come and go" }, { l: "High intermediate", d: "I build points, play bandeja and vibora, I compete at club level" }, { l: "Advanced", d: "I win club tournaments and play regional or national events" }];
  // Built from 123 Palaestra assessments: most players lose on their own errors or cannot finish; weakest shots are chiquita, smash, bandeja.
  var QS = [
    { k: "yrs", t: "How long have you played padel?", o: ["Under 1 year", "1–2 years", "2–5 years", "5+ years"] },
    { k: "freq", t: "How often do you play?", o: ["Once a week or less", "2–3 times a week", "4+ times a week"] },
    { k: "lose", t: "When you lose a point, it is mostly because…", h: "The honest answer, not the one you would like.", o: ["I make the error", "I cannot finish, the ball keeps coming back", "I am in the wrong place", "They push me back from the net", "My legs go late in the match"] },
    { k: "glass", t: "A deep ball comes off the back glass. What usually happens?", o: ["I hit it late or let it go", "I get it back, often short", "I return it deep and stay in the point", "I turn it into an attack"] },
    { k: "lob", t: "You are at the net and they lob you. You usually…", o: ["Run back and hope", "Let it hit the glass and defend", "Play a bandeja to keep the net", "Choose bandeja, vibora or smash to finish"] }];
  var SHOTS = ["Volley at the net", "Bandeja / vibora", "Smash", "Chiquita (soft ball to their feet)", "Defence off the glass", "Reading the game with my partner"];
  var RATE = ["Weak", "OK", "Solid", "Weapon"];
  var GOALS = ["Finish points instead of waiting for errors", "Overheads I trust", "Fewer unforced errors", "Calm off the glass", "Play as a real pair", "Win my club tournaments and Americanos", "Move up a level"];
  var PAT = [
    { n: "The Wall Player", pc: 38, d: "You defend well and keep the ball in, then the error comes from your side when the rally gets long or the pressure rises.", w: "Shot selection under pressure, and when to stop defending and take the net." },
    { n: "The Defender Who Cannot Close", pc: 17, d: "You build the point well and get to the net, but the ball keeps coming back.", w: "Overheads that end points: bandeja to keep the net, vibora and smash to finish." },
    { n: "The Solo Player", pc: 11, d: "Your shots are there, but you and your partner are not always in the same place at the same time.", w: "Positioning as a pair, moving together, calling the ball." },
    { n: "The Front-Court Rusher", pc: 5, d: "You love the net, but lobs push you back and you lose the position you worked for.", w: "Reading the lob early and the bandeja that keeps you at the net." },
    { n: "The Third-Set Fade", pc: 6, d: "Your level is there for an hour, then the legs and the decisions drop.", w: "Footwork economy and simple patterns for the end of the match." }];

  var st, root, body, barMeta, barBtn, bar, prog, stepLbl;
  function reset(week, join) { st = { step: join ? 1 : 0, week: week || null, party: 1, lv: null, ans: {}, shots: {}, goals: [], next: null, join: join || null, sent: false }; }
  function W() { for (var i = 0; i < WEEKS.length; i++) if (WEEKS[i].id === st.week) return WEEKS[i]; return null; }
  function disc() { return PARTY[st.party - 1].d; }
  function eur(n, c) { return (c || "€") + Math.round(n).toLocaleString("en-GB"); }
  function cur() { var w = W(); return w && w.cur; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function track(ev, d) { try { window.gtag && gtag("event", ev, d || {}); } catch (e) {} }
  function fb(ev, d) { try { window.fbq && fbq("track", ev, d || {}); } catch (e) {} }
  function totals() { var w = W(), pp = Math.round(w.price * (1 - disc())); return { pp: pp, base: pp * st.party, save: (w.price - pp) * st.party }; }
  function level() { // internal estimate, never shown: situations 55% + shot ratings 45%
    var a = st.ans, sit = (a.yrs / 3 + a.freq / 2 + a.glass / 3 + a.lob / 3) / 4, sh = 0;
    for (var i = 0; i < SHOTS.length; i++) sh += st.shots[i]; sh /= SHOTS.length * 3;
    return Math.round((1.5 + (sit * 0.55 + sh * 0.45) * 4) * 2) / 2;
  }
  function card() {
    var r = SHOTS.map(function (s, i) { return { s: s, v: st.shots[i] }; });
    var hi = r.slice().sort(function (a, b) { return b.v - a.v; }).filter(function (x) { return x.v >= 2; }).slice(0, 2);
    var lo = r.slice().sort(function (a, b) { return a.v - b.v; }).filter(function (x) { return hi.indexOf(x) < 0; }).slice(0, 2);
    if (!hi.length) hi = [{ s: "Still being built: your coach finds your base shot on day 1", v: 0 }];
    return { hi: hi, lo: lo, pat: PAT[st.ans.lose] };
  }
  function complete() { for (var i = 0; i < QS.length; i++) if (st.ans[QS[i].k] == null) return false; for (i = 0; i < SHOTS.length; i++) if (st.shots[i] == null) return false; return st.goals.length > 0; }
  function cardText() {
    var c = card(); return "Level: " + LV[st.lv].l + " (estimate " + level().toFixed(1) + ") | Profile: " + c.pat.n + " | Strengths: " + c.hi.map(function (x) { return x.s; }).join(", ") +
      " | To work on: " + c.lo.map(function (x) { return x.s; }).join(", ") + " | Goals: " + st.goals.map(function (g) { return GOALS[g]; }).join(", ") +
      " | Answers: " + QS.map(function (q) { return q.k + "=" + q.o[st.ans[q.k]]; }).join("; ") + "; shots=" + SHOTS.map(function (s, i) { return s.split(" ")[0] + ":" + RATE[st.shots[i]]; }).join(", ");
  }
  function calUrl(extra) {
    var w = W(), a1 = (w ? w.label + ", group of " + st.party + ". " : "") + (st.lv != null ? "Level: " + LV[st.lv].l + ". " : "") + (complete() ? "Profile: " + card().pat.n + ". Goals: " + st.goals.map(function (g) { return GOALS[g]; }).join(", ") + "." : "") + (extra || "");
    return CAL + "?a1=" + encodeURIComponent(a1.slice(0, 900));
  }

  // ---------- styles ----------
  function css() {
    var h = document.querySelector("h1,h2"), disp = h ? getComputedStyle(h).fontFamily : "Impact,sans-serif", txt = getComputedStyle(document.body).fontFamily;
    var s = document.createElement("style");
    s.textContent = "#pb{--bg:#f2f0ea;--card:#fff;--fg:#14281d;--mut:#5d6b62;--line:#dcd8cc;--forest:#1b3a2a;--onf:#f2f0ea;--lime:#d6f25a;--gold:#a8862a;--chip:#e8e5db;--disp:" + disp + ";position:fixed;inset:0;z-index:2147483000;background:var(--bg);color:var(--fg);font:16px/1.5 " + txt + ";overflow-y:auto;-webkit-overflow-scrolling:touch}" +
      "#pb *{box-sizing:border-box}#pb .w{max-width:480px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-right)) 140px max(16px,env(safe-area-inset-left))}" +
      "#pb header{position:sticky;top:0;background:var(--bg);z-index:3;padding:calc(12px + env(safe-area-inset-top)) 0 10px}" +
      "#pb .top{display:flex;justify-content:space-between;align-items:center;gap:10px}#pb .brand{font-family:var(--disp);font-size:22px;letter-spacing:.06em}#pb .lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}" +
      "#pb .x{border:0;background:none;font-size:26px;line-height:1;color:var(--fg);cursor:pointer;padding:4px 6px}" +
      "#pb .prog{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}#pb .prog i{height:4px;border-radius:4px;background:var(--line)}#pb .prog i.on{background:var(--forest)}" +
      "#pb h1,#pb h2{font-family:var(--disp);font-weight:400;line-height:1.02;text-transform:uppercase;margin:16px 0 8px;letter-spacing:.01em}#pb h1{font-size:38px}#pb h2{font-size:30px}" +
      "#pb .lede{color:var(--mut);margin:0 0 16px}#pb .eb{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);font-weight:700;margin:20px 0 8px}" +
      "#pb .st{display:flex;flex-direction:column;gap:10px}#pb .opt{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:14px;color:var(--fg);font:inherit;cursor:pointer}" +
      "#pb .opt.sel{border-color:var(--forest);box-shadow:inset 0 0 0 1px var(--forest)}#pb .opt img{width:60px;height:60px;border-radius:10px;object-fit:cover;flex:none}#pb .g{flex:1;min-width:0}#pb .opt b{display:block}#pb .opt span{font-size:14px;color:var(--mut)}" +
      "#pb .pr{font-family:var(--disp);font-size:22px;white-space:nowrap;text-align:right}#pb .pr s{font-size:14px;opacity:.5;display:block}" +
      "#pb .pill{display:inline-block;margin-top:4px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:var(--gold);color:#fff;border-radius:99px;padding:2px 8px}" +
      "#pb .q{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:12px}#pb .q h3{margin:0 0 4px;font-size:17px;font-family:inherit;text-transform:none;letter-spacing:0}#pb .q p{margin:0 0 12px;font-size:14px;color:var(--mut)}" +
      "#pb .honest{background:var(--forest);color:var(--onf);border:0}#pb .honest p{color:var(--onf);opacity:.9;margin:0}" +
      "#pb .chips{display:flex;flex-wrap:wrap;gap:8px}#pb .chip{border:1.5px solid var(--line);background:var(--bg);color:var(--fg);border-radius:99px;padding:9px 14px;font:inherit;font-size:14px;cursor:pointer}#pb .chip.sel{background:var(--forest);border-color:var(--forest);color:var(--onf)}" +
      "#pb .rate{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:6px}#pb .rate .chip{border-radius:10px;padding:9px 0;text-align:center;font-size:13px}#pb .sh{margin:10px 0 4px;font-weight:600;font-size:15px}" +
      "#pb .pc{border-radius:18px;overflow:hidden;border:1px solid var(--line);background:var(--card)}#pb .pch{background:var(--forest);color:var(--onf);padding:18px}#pb .pch p{margin:4px 0 0;font-size:14px;opacity:.9}#pb .pcl{font-family:var(--disp);font-size:42px;line-height:1;text-transform:uppercase;margin-top:4px}" +
      "#pb .pcb{padding:12px 18px 16px}#pb .row{padding:10px 0;border-top:1px solid var(--line)}#pb .row span{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:700}#pb .row b{font-weight:600}" +
      "#pb .sum{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin-top:14px;font-variant-numeric:tabular-nums}#pb .sum div{display:flex;justify-content:space-between;gap:12px;font-size:14px;padding:3px 0}#pb .sum .t{border-top:1px solid var(--line);margin-top:6px;padding-top:8px;font-weight:700;font-size:16px}" +
      "#pb label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}#pb input{width:100%;padding:13px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--fg);font:inherit;font-size:16px}#pb .two{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}" +
      "#pb .bar{position:fixed;left:0;right:0;bottom:0;background:var(--bg);border-top:1px solid var(--line);padding:12px max(16px,env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));z-index:4}" +
      "#pb .bi{max-width:480px;margin:0 auto;display:flex;gap:10px;align-items:center}#pb .bm{flex:1;min-width:0;font-size:13px;color:var(--mut);line-height:1.3}#pb .bm b{display:block;color:var(--fg);font-size:16px}" +
      "#pb .btn{border:0;border-radius:99px;padding:15px 22px;font:inherit;font-weight:700;cursor:pointer;background:var(--lime);color:#14281d;white-space:nowrap;text-decoration:none;display:inline-block;text-align:center}#pb .btn[disabled]{opacity:.4;cursor:not-allowed}#pb .blk{display:block;width:100%;margin-top:14px}" +
      "#pb .back{background:none;border:0;color:var(--mut);font:inherit;font-size:14px;padding:8px 0;cursor:pointer}#pb .fine{font-size:13px;color:var(--mut);margin-top:12px}#pb .err{color:#9a3b1f;font-size:14px;margin-top:10px}" +
      "#pb button:focus-visible,#pb a:focus-visible,#pb input:focus-visible{outline:3px solid var(--gold);outline-offset:2px}";
    document.head.appendChild(s);
  }

  // ---------- shell ----------
  function open(week, join) {
    reset(week, join);
    if (!root) {
      css(); root = document.createElement("div"); root.id = "pb"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Book your Palaestra week");
      root.innerHTML = '<div class="w"><header><div class="top"><span class="brand">PALAESTRA</span><span class="lbl" id="pb-l"></span><button class="x" type="button" aria-label="Close">×</button></div><div class="prog" id="pb-p"><i></i><i></i><i></i><i></i></div></header><main id="pb-b"></main></div><div class="bar"><div class="bi"><div class="bm" id="pb-m"></div><button class="btn" id="pb-n" type="button"></button></div></div>';
      document.body.appendChild(root);
      body = root.querySelector("#pb-b"); barMeta = root.querySelector("#pb-m"); barBtn = root.querySelector("#pb-n"); bar = root.querySelector(".bar"); prog = root.querySelector("#pb-p"); stepLbl = root.querySelector("#pb-l");
      root.querySelector(".x").onclick = close;
    }
    if (week && !join && W()) st.step = 5; // week already chosen: straight to the details, one screen less
    root.style.display = "block"; document.documentElement.style.overflow = "hidden";
    track("book_open", { week: week || "none", join: !!join }); fb("ViewContent", { content_name: "book_open" });
    render();
  }
  function openGift() { open(null); st.gift = { week: "any" }; st.step = 6; render(); track("gift_open"); }
  function close() { root.style.display = "none"; document.documentElement.style.overflow = ""; if (/^#(book|join|gift)/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search); }
  function setBar(meta, label, ok, fn) { bar.style.display = label ? "" : "none"; barMeta.innerHTML = meta; barBtn.textContent = label; barBtn.disabled = !ok; barBtn.onclick = fn; }
  function go(n) { st.step = n; render(); }
  function render() {
    var steps = st.join ? 3 : 4, idx = st.join ? Math.max(0, st.step - 1) : [0, 2, 3, 3, 3, 1][st.step];
    [].forEach.call(prog.children, function (e, i) { e.classList.toggle("on", i <= idx); e.style.display = i < steps ? "" : "none"; });
    prog.style.gridTemplateColumns = "repeat(" + steps + ",1fr)";
    stepLbl.textContent = st.step === 5 ? "Free · 1 minute" : st.step === 1 && !st.join ? "Optional" : st.step !== 4 ? "Step " + (idx + 1) + " of " + steps : "";
    [s0, s1, s2, s3, s4, s5, s6][st.step](); root.scrollTop = 0;
    if (st.gift) { prog.style.display = "none"; stepLbl.textContent = "A gift"; } else prog.style.display = "";
  }
  function keep(fn) { return function () { var y = root.scrollTop; fn(this); [s0, s1, s2, s3, s4, s5, s6][st.step](); root.scrollTop = y; }; }
  function on(sel, fn) { [].forEach.call(body.querySelectorAll(sel), function (b) { b.onclick = keep(fn); }); }

  // ---------- step 0: week and group ----------
  function s0() {
    var d = disc();
    body.innerHTML = '<p class="eb">Your week</p><h1>Pick your week</h1><p class="lede">All eight 2027 weeks are open. Nine players maximum per week, three per coach, groups built by level.</p><div class="st">' +
      WEEKS.map(function (w) { var p = Math.round(w.price * (1 - d)); return '<button class="opt ' + (st.week === w.id ? "sel" : "") + '" data-w="' + w.id + '" type="button"><img src="' + w.img + '" alt=""><div class="g"><b>' + w.city + "</b><span>" + w.dates + " · " + w.days + " days" + (w.club ? " · " + w.club : "") + "</span>" + (w.left ? '<br><em class="pill">' + w.left + " places left</em>" : "") + '</div><div class="pr">' + (d ? "<s>" + eur(w.price, w.cur) + "</s>" : "") + eur(p, w.cur) + "</div></button>"; }).join("") +
      '</div><p class="eb">Who is coming?</p><div class="st">' +
      PARTY.map(function (p) { return '<button class="opt ' + (st.party === p.n ? "sel" : "") + '" data-p="' + p.n + '" type="button"><div class="g"><b>' + p.l + "</b><span>" + p.s + "</span></div>" + (p.d ? '<em class="pill" style="background:var(--forest)">-' + p.d * 100 + "% each</em>" : "") + "</button>"; }).join("") +
      '</div><p class="fine">Not sure about the dates? <a href="https://www.palaestra.fr/tailor-made" style="color:inherit">Build a tailor-made week</a>.</p>';
    on("[data-w]", function (b) { st.week = b.dataset.w; });
    on("[data-p]", function (b) { st.party = +b.dataset.p; });
    var w = W(); setBar(w ? "<b>" + w.city + ", " + w.dates.replace(/ 20\d\d$/, "") + "</b>" + st.party + " player" + (st.party > 1 ? "s" : "") : "Choose a week to continue", "Next: my details", !!w, function () { go(5); });
  }

  // ---------- step 1: player card questions ----------
  function s1() {
    var cut = st.lv === 0 || st.lv === 4, nQ = 0, nS = 0, i;
    for (i = 0; i < QS.length; i++) if (st.ans[QS[i].k] != null) nQ++;
    for (i = 0; i < SHOTS.length; i++) if (st.shots[i] != null) nS++;
    var tot = QS.length + SHOTS.length + 2, n = nQ + nS + (st.goals.length ? 1 : 0) + (st.lv != null ? 1 : 0);
    body.innerHTML = (st.join ? "" : '<button class="back" type="button" id="pb-bk">← My details</button>') +
      '' + (st.join ? "" : '<p class="fine" style="margin:0 0 10px">Your place is held, Florent has your details. <a href="#" id="pb-skip" style="color:inherit;font-weight:700">Skip the card, Florent will ask me</a></p>') + '<p class="eb">Your player card · 2 minutes, optional</p><h1>' + (st.join ? "Your place is held. Tell us how you play" : "Tell us how you really play") + "</h1>" +
      '<div class="q honest"><h3>Why honesty matters here</h3><p>Your answers decide your group of three and your coach\'s plan for day 1. A player who says intermediate and plays intermediate progresses far more than one who rounds up and spends the week chasing. Your coach checks on court and moves you if needed.' + (st.party > 1 && !st.join ? " Answer for yourself; your partners fill in their own card." : "") + "</p></div>" +
      '<p class="eb">1 · Your level today</p><div class="st">' + LV.map(function (v, i) { return '<button class="opt ' + (st.lv === i ? "sel" : "") + '" data-lv="' + i + '" type="button"><div class="g"><b>' + v.l + "</b><span>" + v.d + "</span></div></button>"; }).join("") + "</div>" +
      (cut ? "" :
        '<p class="eb">2 · Your game in real situations</p>' + QS.map(function (q) { return '<div class="q"><h3>' + q.t + "</h3>" + (q.h ? "<p>" + q.h + "</p>" : "") + '<div class="chips">' + q.o.map(function (o, i) { return '<button class="chip ' + (st.ans[q.k] === i ? "sel" : "") + '" data-k="' + q.k + '" data-v="' + i + '" type="button">' + o + "</button>"; }).join("") + "</div></div>"; }).join("") +
        '<p class="eb">3 · Your shots, honestly</p><div class="q"><p>Rate each one as it is in a real match, not on a good day.</p>' + SHOTS.map(function (s, i) { return '<div class="sh">' + s + '</div><div class="rate">' + RATE.map(function (r, j) { return '<button class="chip ' + (st.shots[i] === j ? "sel" : "") + '" data-s="' + i + '" data-v="' + j + '" type="button">' + r + "</button>"; }).join("") + "</div>"; }).join("") + "</div>" +
        '<p class="eb">4 · What would make this week a success?</p><div class="q"><p>Pick up to two. Your coach builds the week around them.</p><div class="chips">' + GOALS.map(function (g, i) { return '<button class="chip ' + (st.goals.indexOf(i) > -1 ? "sel" : "") + '" data-g="' + i + '" type="button">' + g + "</button>"; }).join("") + "</div></div>");
    var bk = body.querySelector("#pb-bk"); if (bk) bk.onclick = function () { go(st.join ? 0 : 5); };
    var sk = body.querySelector("#pb-skip"); if (sk) sk.onclick = function (ev) { ev.preventDefault(); st.skip = true; track("book_card_skip", { week: W() ? W().label : "none" }); go(4); };
    on("[data-lv]", function (b) { st.lv = +b.dataset.lv; });
    on("[data-k]", function (b) { st.ans[b.dataset.k] = +b.dataset.v; });
    on("[data-s]", function (b) { st.shots[b.dataset.s] = +b.dataset.v; });
    on("[data-g]", function (b) { var g = +b.dataset.g, i = st.goals.indexOf(g); if (i > -1) st.goals.splice(i, 1); else { st.goals.push(g); if (st.goals.length > 2) st.goals.shift(); } });
    if (cut) return setBar("<b>" + LV[st.lv].l + "</b>Your week is built with Florent", "Continue", true, function () { go(2); });
    setBar("<b>" + n + " of " + tot + " answered</b>Your player card comes next", "See my player card", n === tot, function () { track("book_card", { level: LV[st.lv].l }); go(2); });
  }

  // ---------- step 2: player card + book or call ----------
  function s2() {
    var bk = '<button class="back" type="button" id="pb-bk">← Questions</button>';
    if (st.lv === 0 || st.lv === 4) {
      body.innerHTML = bk + '<div class="pc"><div class="pch"><p class="eb" style="color:var(--lime);margin:0">' + LV[st.lv].l + '</p><h2 style="color:var(--onf);margin-top:6px">Let\'s build your week together</h2>' +
        "<p>We want to guarantee the best possible week for every player. That only works when each group has several players of the same level, so every rally is useful for all three.</p>" +
        '<p style="margin-top:10px">' + (st.lv === 0 ? "For players starting out, Florent first checks which week will have a group at your level, or builds a tailor-made week with more one-to-one time." : "For advanced players, Florent puts together a group that will push you, with a coach used to your level.") + "</p></div></div>" +
        '<a class="btn blk" href="' + calUrl() + '" target="_blank" rel="noopener" id="pb-cal">Book my 15-minute call</a><p class="fine">With Florent, founder of Palaestra. No payment at this stage. Prefer WhatsApp? <a href="https://wa.me/33783011408" style="color:inherit">+33 7 83 01 14 08</a></p>';
      body.querySelector("#pb-bk").onclick = function () { go(1); };
      body.querySelector("#pb-cal").onclick = function () { track("book_call", { level: LV[st.lv].l }); fb("Contact", { content_name: "book_call" }); };
      return setBar("", "", false, null);
    }
    var c = card(), t = totals(), w = W();
    var row = function (k, v) { return '<div class="row"><span>' + k + "</span><b>" + v + "</b></div>"; };
    body.innerHTML = bk + '<div class="pc"><div class="pch"><p class="eb" style="color:var(--lime);margin:0">Your player card</p><div class="pcl">' + LV[st.lv].l + "</div><p>" + c.pat.n + " · " + c.pat.pc + "% of players share this profile</p></div>" +
      '<div class="pcb"><p style="margin:0 0 8px">' + c.pat.d + "</p>" + row("Strengths", c.hi.map(function (x) { return x.s; }).join(", ")) + row("To work on", c.lo.map(function (x) { return x.s; }).join(", ")) +
      row("Your goals", st.goals.map(function (g) { return GOALS[g]; }).join(", ")) + row("Coach's focus for your week", c.pat.w) + '<p class="fine" style="margin-top:8px">Your group: ' + LV[st.lv].l + ", three players per coach. Your coach confirms it on day 1.</p></div></div>" +
      (st.join ? "" :
        '<p class="eb">Your place is unlocked</p><h2>What would you like to do?</h2><div class="st">' +
        '<button class="opt ' + (st.next === "book" ? "sel" : "") + '" data-n="book" type="button"><div class="g"><b>Reserve my place</b><span>€500 deposit' + (st.party > 1 ? " for the whole group" : "") + ", fully refundable if the group is not right for you. Balance 45 days before the week.</span></div></button>" +
        '<button class="opt ' + (st.next === "call" ? "sel" : "") + '" data-n="call" type="button"><div class="g"><b>Talk to Florent first</b><span>A 15-minute call about the week, the group and your goals. No payment at this stage.</span></div></button></div>' +
        (st.next === "book" ? '<div class="sum"><div><span>' + w.city + ", " + w.dates.replace(/ 20\d\d$/, "") + (st.party > 1 ? " × " + st.party : "") + "</span><span>" + eur(t.base + t.save, cur()) + "</span></div>" + (t.save ? "<div><span>Group discount -" + disc() * 100 + "%</span><span>-" + eur(t.save, cur()) + "</span></div>" : "") + "<div><span>Total for the week</span><span>" + eur(t.base, cur()) + '</span></div><div class="t"><span>Due today</span><span>€500</span></div></div>' : "") +
        (st.next === "call" ? '<a class="btn blk" href="' + calUrl() + '" target="_blank" rel="noopener" id="pb-cal">Pick a time with Florent</a><p class="fine">Your player card goes to Florent, so the call starts from your game.</p>' : ""));
    body.querySelector("#pb-bk").onclick = function () { go(1); };
    on("[data-n]", function (b) { st.next = b.dataset.n; });
    var cal = body.querySelector("#pb-cal"); if (cal) cal.onclick = function () { track("book_call", { level: LV[st.lv].l }); fb("Contact", { content_name: "book_call" }); };
    if (st.join) return setBar("<b>Last step</b>So Florent can reach you", "Continue", true, function () { go(3); });
    if (st.next === "book") return setBar("<b>€500 today</b>Secure payment by Stripe", "Pay €500", true, pay);
    setBar(st.next === "call" ? "" : "<b>Choose an option</b>Reserve now or talk first", st.next === "call" ? "" : "Continue", false, null);
  }

  // ---------- step 3: details, partners, pay ----------
  function s3() {
    var w = W(), t = totals(), n = st.join ? 0 : st.party - 1, i, parts = "";
    for (i = 0; i < n; i++) parts += '<div class="two"><div><label for="pb-pf' + i + '">First name</label><input id="pb-pf' + i + '" autocomplete="off"></div><div><label for="pb-pw' + i + '">WhatsApp</label><input id="pb-pw' + i + '" type="tel" autocomplete="off" placeholder="+44 7700 900123"></div></div>';
    body.innerHTML = '<button class="back" type="button" id="pb-bk">← Player card</button><p class="eb">Last step</p><h1>' + (st.join ? "Where can Florent reach you?" : "Where do we send your confirmation?") + '</h1><p class="lede">Florent messages you on WhatsApp within one working day to introduce your coach and your group.</p>' +
      '<form id="pb-f" novalidate><label for="pb-fn">First name</label><input id="pb-fn" autocomplete="given-name" required><label for="pb-em">Email</label><input id="pb-em" type="email" autocomplete="email" required><label for="pb-wa">WhatsApp</label><input id="pb-wa" type="tel" autocomplete="tel" placeholder="+971 50 123 4567" required>' +
      (n ? '<p class="eb">Your partner' + (n > 1 ? "s" : "") + '</p><p class="lede" style="margin:0 0 4px;font-size:14px">They get a WhatsApp from Florent with their own player card to fill in. Nothing to pay for them today.</p>' + parts : "") +
      (st.join ? "" : '<div class="sum"><div><span>' + w.city + ", " + w.dates + "</span><span>" + st.party + " player" + (st.party > 1 ? "s" : "") + "</span></div><div><span>Group</span><span>" + LV[st.lv].l + "</span></div>" + (t.save ? "<div><span>Group discount</span><span>-" + eur(t.save, cur()) + "</span></div>" : "") + "<div><span>Total for the week</span><span>" + eur(t.base, cur()) + "</span></div><div><span>Balance, 45 days before</span><span>" + (cur() ? "the rest, in dollars" : eur(t.base - 500)) + '</span></div><div class="t"><span>Due today' + (st.party > 1 ? " for the group" : "") + "</span><span>€500</span></div></div>" +
        '<p class="fine">Secure payment by Stripe: card, Apple Pay, Google Pay. Deposit fully refundable if the group is not right for you, and it moves to any 2027 week.</p>') +
      '<p class="err" id="pb-e" hidden></p></form>';
    body.querySelector("#pb-bk").onclick = function () { go(2); };
    setBar(st.join ? "<b>Send my player card</b>No payment" : "<b>€500 today</b>Secure payment", st.join ? "Send my card" : "Pay €500", true, submit);
  }
  function val(id) { var e = body.querySelector("#" + id); return e ? e.value.trim() : ""; }
  function submit() {
    var e = body.querySelector("#pb-e"), fn = val("pb-fn"), em = val("pb-em"), wa = val("pb-wa");
    if (!fn || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || wa.replace(/\D/g, "").length < 7) { e.hidden = false; e.textContent = "Please add your first name, a valid email and your WhatsApp number."; return; }
    var partners = [], i;
    for (i = 0; i < st.party - 1 && !st.join; i++) { var pf = val("pb-pf" + i), pw = val("pb-pw" + i); if (pw.replace(/\D/g, "").length < 7) { e.hidden = false; e.textContent = "Please add the WhatsApp number of each partner, so Florent can send them their player card."; return; } partners.push((pf || "Partner") + " " + pw); }
    var w = W(), a = {}; try { a = JSON.parse(sessionStorage.getItem("pal_attr")) || {}; } catch (x) {}
    var goals = st.join ? "Partner player card (group booked by " + st.join + ") | " + cardText()
      : "Deposit checkout started (/book) | Group of " + st.party + (st.party > 1 ? " (-" + disc() * 100 + "%, total " + eur(totals().base, cur()) + ")" : "") + (partners.length ? " | Partners: " + partners.join("; ") : "") + " | " + cardText();
    var F = { Week: w.label, "First name": fn, Email: em, WhatsApp: wa, Level: LV[st.lv].l, Frequency: QS[1].o[st.ans.freq], Goals: goals.slice(0, 2500) };
    for (var k in a) if (k !== "captured") F[k] = String(a[k]).slice(0, 255);
    barBtn.disabled = true; barBtn.textContent = "One moment…";
    if (st.join) { fb("Lead", { content_name: "partner_card" }); track("generate_lead", { step: "partner_card", week: w.label }); }
    else { fb("InitiateCheckout", { content_name: w.label, value: 500, currency: "EUR", num_items: st.party }); fb("Lead", { content_name: w.label }); track("begin_checkout", { week: w.label, value: 500, currency: "EUR", party: st.party }); track("generate_lead", { step: "book", week: w.label }); }
    var done = false, next = function () {
      if (done) return; done = true;
      if (st.join) { st.sent = true; go(4); return; }
      location.href = w.dep + "?prefilled_email=" + encodeURIComponent(em) + "&client_reference_id=" + encodeURIComponent(("book_" + w.id + "_" + st.party + "p").slice(0, 200));
    };
    setTimeout(next, 5000);
    var body_ = new URLSearchParams(); body_.append("name", FORM.name); body_.append("pageId", FORM.pageId); body_.append("elementId", FORM.elementId); body_.append("domain", location.hostname); body_.append("source", location.href); body_.append("test", "false"); body_.append("dolphin", "false");
    for (k in F) body_.append("fields[" + k + "]", F[k]);
    fetch("https://webflow.com/api/v1/form/" + SITE, { method: "POST", body: body_, headers: { Accept: "application/json" } }).then(next, next);
  }

  // ---------- step 5 (shown second): details first, so a player who stops later is still a lead ----------
  function s5() {
    var n = st.party - 1, c = st.c || { p: [] }, i, parts = "";
    for (i = 0; i < n; i++) parts += '<div class="two"><div><label for="pb-pf' + i + '">First name</label><input id="pb-pf' + i + '" autocomplete="off" value="' + esc((c.pf || [])[i] || "") + '"></div><div><label for="pb-pw' + i + '">WhatsApp</label><input id="pb-pw' + i + '" type="tel" autocomplete="off" placeholder="+44 7700 900123" value="' + esc((c.pw || [])[i] || "") + '"></div></div>';
    body.innerHTML = '<button class="back" type="button" id="pb-bk">← Week</button><p class="eb">Your details</p><h1>Where can Florent reach you?</h1><p class="lede"><b>' + esc(W().city) + ", " + esc(W().dates) + '</b> · ' + eur(Math.round(W().price * (1 - disc())), W().cur) + (st.party > 1 ? " each, " + st.party + " players" : "") + ' <a href="#" id="pb-cw" style="color:inherit;font-size:13px">change</a><br>Florent messages you on WhatsApp within one working day. Free, no payment, no commitment.</p>' +
      '<form id="pb-f" novalidate><label for="pb-fn">First name</label><input id="pb-fn" autocomplete="given-name" required value="' + esc(c.fn || "") + '"><label for="pb-em">Email</label><input id="pb-em" type="email" autocomplete="email" required value="' + esc(c.em || "") + '"><label for="pb-wa">WhatsApp</label><input id="pb-wa" type="tel" autocomplete="tel" placeholder="+971 50 123 4567" required value="' + esc(c.wa || "") + '">' +
      (n ? '<p class="eb">Your partner' + (n > 1 ? "s" : "") + '</p><p class="lede" style="margin:0 0 4px;font-size:14px">They get a WhatsApp from Florent with their own player card to fill in. Nothing to pay for them today.</p>' + parts : "") +
      '<p class="err" id="pb-e" hidden></p></form><p class="fine">Prefer to talk first? <a id="pb-wa2" href="https://wa.me/33783011408?text=' + encodeURIComponent("Hi Florent, I am interested in the " + W().label + " Palaestra week. Could you tell me more?") + '" target="_blank" rel="noopener" style="color:inherit;font-weight:700">Message Florent on WhatsApp</a></p>';
    body.querySelector("#pb-bk").onclick = function () { go(0); };
    body.querySelector("#pb-cw").onclick = function (ev) { ev.preventDefault(); go(0); };
    body.querySelector("#pb-wa2").onclick = function () { fb("Contact", { content_name: "whatsapp_book" }); track("whatsapp_click", { from: "book", week: W().label }); };
    setBar("<b>Free, no payment</b>Florent replies within one working day", "Hold my place", true, details);
  }
  function post(F, cb, retry) {
    var a = {}; try { a = JSON.parse(sessionStorage.getItem("pal_attr")) || {}; } catch (x) {}
    for (var k in a) if (k !== "captured" && F[k] == null) F[k] = String(a[k]).slice(0, 255);
    var b = new URLSearchParams(); b.append("name", FORM.name); b.append("pageId", FORM.pageId); b.append("elementId", FORM.elementId); b.append("domain", location.hostname); b.append("source", location.href); b.append("test", "false"); b.append("dolphin", "false");
    for (k in F) b.append("fields[" + k + "]", F[k]);
    fetch("https://webflow.com/api/v1/form/" + SITE, { method: "POST", body: b, headers: { Accept: "application/json" }, keepalive: true })
      .then(function (r) { if (!r.ok) throw 0; if (cb) cb(true); })
      .catch(function () { if (!retry) return setTimeout(function () { post(F, cb, 1); }, 1500); try { localStorage.setItem("pal_unsent", JSON.stringify(F)); } catch (x) {} if (cb) cb(false); });
  }
  function groupText() { var c = st.c; return "Deposit checkout started (/book) | Group of " + st.party + (st.party > 1 ? " (-" + disc() * 100 + "%, total " + eur(totals().base, cur()) + ")" : "") + (c.p.length ? " | Partners: " + c.p.join("; ") : ""); }
  function details() {
    var e = body.querySelector("#pb-e"), fn = val("pb-fn"), em = val("pb-em"), wa = val("pb-wa"), pf = [], pw = [], p = [], i;
    if (!fn || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || wa.replace(/\D/g, "").length < 7) { e.hidden = false; e.textContent = "Please add your first name, a valid email and your WhatsApp number."; return; }
    for (i = 0; i < st.party - 1; i++) { pf.push(val("pb-pf" + i)); pw.push(val("pb-pw" + i)); if (pw[i].replace(/\D/g, "").length < 7) { e.hidden = false; e.textContent = "Please add the WhatsApp number of each partner, so Florent can send them their player card."; return; } p.push((pf[i] || "Partner") + " " + pw[i]); }
    var first = !st.c || st.c.em !== em;
    st.c = { fn: fn, em: em, wa: wa, pf: pf, pw: pw, p: p };
    if (first) { // the lead exists from here, whatever happens next
      var w = W(); post({ Week: w.label, "First name": fn, Email: em, WhatsApp: wa, Goals: groupText() });
      fb("Lead", { content_name: w.label }); track("generate_lead", { step: "book_details", week: w.label, party: st.party });
    }
    go(1);
  }
  function pay() {
    var w = W(), c = st.c;
    barBtn.disabled = true; barBtn.textContent = "One moment…";
    fb("InitiateCheckout", { content_name: w.label, value: 500, currency: "EUR", num_items: st.party }); track("begin_checkout", { week: w.label, value: 500, currency: "EUR", party: st.party });
    var done = false, next = function () { if (done) return; done = true; location.href = w.dep + "?prefilled_email=" + encodeURIComponent(c.em) + "&client_reference_id=" + encodeURIComponent(("book_" + w.id + "_" + st.party + "p").slice(0, 200)); };
    setTimeout(next, 3000);
    post({ Week: w.label, "First name": c.fn, Email: c.em, WhatsApp: c.wa, Level: LV[st.lv].l, Frequency: QS[1].o[st.ans.freq], Goals: (groupText() + " | " + cardText()).slice(0, 2500) }, next);
  }


  // ---------- step 6: offer a week (gift, 07/12/2026). Lead only, Florent closes on WhatsApp ----------
  var GIFT_OFF = 0.10, GIFT_END = new Date("2026-12-25T00:00:00+07:00"); // -10% on gifts until 24/12 (Florent, 07/12)
  function gp(w) { return new Date() < GIFT_END ? Math.round(w.price * (1 - GIFT_OFF)) : w.price; }
  function s6() {
    var g = st.gift, opts = '<button class="opt ' + (g.week === "any" ? "sel" : "") + '" data-gw="any" type="button"><div class="g"><b>Let them choose</b><span>A voucher for any 2027 week</span></div></button>' + WEEKS.map(function (w) { return '<button class="opt ' + (g.week === w.id ? "sel" : "") + '" data-gw="' + w.id + '" type="button"><img src="' + w.img + '" alt=""><div class="g"><b>' + w.city + "</b><span>" + w.dates + " · " + w.days + " days</span></div><div class=\"pr\">" + (gp(w) < w.price ? "<s>" + eur(w.price, w.cur) + "</s>" : "") + eur(gp(w), w.cur) + "</div></button>"; }).join("");
    body.innerHTML = '<p class="eb">Give a padel week</p><h1>A week that changes their game</h1><p class="lede">1. A one-hour assessment with a coach at their own club, logged in the Palaestra app, so our coaches know their game before day one.<br>2. Their place in the week you choose: four hours on court a day, three players per coach.<br>3. The full Palaestra kit in a gift box. A personal voucher, ready to print for Christmas.' + (new Date() < GIFT_END ? ' <b>-10% on every gift until 24 December.</b>' : '') + '</p>' +
      '<p class="eb">1 · Your details</p><form id="pb-f" novalidate><label for="pb-gf">Who is it for? (optional)</label><input id="pb-gf" autocomplete="off" value="' + esc(g.to || "") + '"><label for="pb-gc">Their club and city (for the assessment hour)</label><input id="pb-gc" autocomplete="off" placeholder="e.g. Padel Social Club, London" value="' + esc(g.club || "") + '">' +
      '<label for="pb-fn">Your first name</label><input id="pb-fn" autocomplete="given-name" value="' + esc(g.fn || "") + '"><label for="pb-em">Your email</label><input id="pb-em" type="email" autocomplete="email" value="' + esc(g.em || "") + '"><label for="pb-wa">Your WhatsApp</label><input id="pb-wa" type="tel" autocomplete="tel" placeholder="+44 7700 900123" value="' + esc(g.wa || "") + '">' +
      '<p class="fine">No payment now. Florent messages you on WhatsApp within one working day to settle the week, the payment and the voucher. If they cannot make the dates, the gift moves to any other 2027 week, free.</p><p class="err" id="pb-e" hidden></p></form>' +
      '<p class="eb">2 · Which week? (you can decide later)</p><div class="st">' + opts + "</div>";
    var keepF = function () { g.to = val("pb-gf"); g.club = val("pb-gc"); g.fn = val("pb-fn"); g.em = val("pb-em"); g.wa = val("pb-wa"); };
    [].forEach.call(body.querySelectorAll("[data-gw]"), function (b) { b.onclick = function () { keepF(); var y = root.scrollTop; g.week = b.dataset.gw; s6(); root.scrollTop = y; }; });
    if (g.sent) { body.innerHTML = '<p class="eb">Thank you</p><h1>Your gift is on its way</h1><p class="lede">Florent messages you on WhatsApp within one working day to settle the week, the payment and the personal voucher' + (g.to ? ' for ' + esc(g.to) : '') + '. A confirmation is in your inbox.</p><button class="btn blk" type="button" id="pb-c">Back to the site</button>'; body.querySelector("#pb-c").onclick = close; return setBar("", "", false, null); }
    setBar(g.week ? "<b>" + (g.week === "any" ? "Any 2027 week" : WEEKS.filter(function (w) { return w.id === g.week; })[0].label) + "</b>No payment now" : "Choose a week or let them choose", "Send my gift request", true, function () {
      keepF(); var e = body.querySelector("#pb-e"), miss = !g.fn ? "pb-fn" : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g.em) ? "pb-em" : g.wa.replace(/\D/g, "").length < 7 ? "pb-wa" : null;
      if (miss) { e.hidden = false; e.textContent = "Please add your first name, a valid email and your WhatsApp number, so Florent can send the voucher."; var m = body.querySelector("#" + miss); m.scrollIntoView({ block: "center", behavior: "smooth" }); m.focus({ preventScroll: true }); return; }
      g.week = g.week || "any";
      var wk = g.week === "any" ? null : WEEKS.filter(function (w) { return w.id === g.week; })[0], label = "Gift · " + (wk ? wk.label : "any week 2027");
      barBtn.disabled = true; barBtn.textContent = "One moment…";
      fb("Lead", { content_name: "gift" }); track("generate_lead", { step: "gift", week: label });
      post({ Week: label, "First name": g.fn, Email: g.em, WhatsApp: g.wa, Goals: "Gift request | For: " + (g.to || "") + " | Club: " + (g.club || "to ask") + " | " + (wk ? wk.label + " (" + eur(gp(wk), wk.cur) + (gp(wk) < wk.price ? ", -10% gift offer" : "") + ")" : "Voucher, they choose the week" + (new Date() < GIFT_END ? ", -10% gift offer" : "")) }, function (ok) { if (ok) { g.sent = true; return s6(); } barBtn.disabled = false; barBtn.textContent = "Send my gift request"; e.hidden = false; e.innerHTML = 'Your request did not go through. <a href="https://wa.me/33783011408?text=' + encodeURIComponent("Hi Florent, I would like to offer a Palaestra week (" + label + ") to " + (g.to || "a friend") + ". " + g.fn + ", " + g.em) + '" target="_blank" rel="noopener">Send it to Florent on WhatsApp</a>.'; });
    });
  }

  // ---------- step 4: partner done ----------
  function s4() {
    body.innerHTML = '<p class="eb">Done</p><h1>' + (st.skip ? "Your place is held" : "Your player card is with your coach") + '</h1><p class="lede">Florent messages you on WhatsApp within one working day to introduce your coach and your group.</p><button class="btn blk" type="button" id="pb-c">Back to the site</button>';
    body.querySelector("#pb-c").onclick = close; setBar("", "", false, null);
  }

  // ---------- triggers ----------
  function weekFromLabel(t) { t = (t || "").toLowerCase(); for (var i = 0; i < WEEKS.length; i++) if (t.indexOf(WEEKS[i].city.toLowerCase()) === 0 && (WEEKS[i].city !== "Dubai" || (/sep/.test(t) ? WEEKS[i].id === "dxb9" : WEEKS[i].id === "dxb1"))) return WEEKS[i].id; return null; }
  function decorate() { // "Join" rows of /weeks-2027 and home cards become "Reserve"
    [].forEach.call(document.querySelectorAll("button.w27-row[data-week]"), function (b) {
      if (b.dataset.pb || !weekFromLabel(b.getAttribute("data-week"))) return; b.dataset.pb = 1;
      var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null), n; while ((n = w.nextNode())) if (n.nodeValue.trim() === "Join") n.nodeValue = "Reserve";
    });
  }
  decorate(); setTimeout(decorate, 1500); setTimeout(decorate, 4000);
  function weekFromHref(h) { for (var id in LINKID) if (h.indexOf(id) > -1) return LINKID[id]; return null; }
  window.addEventListener("click", function (e) {
    var r = e.target.closest && e.target.closest("button.w27-row[data-week], article.ph-wk a.js-apply[data-week]");
    if (r && weekFromLabel(r.getAttribute("data-week"))) { e.preventDefault(); e.stopPropagation(); open(weekFromLabel(r.getAttribute("data-week"))); return; }
    var gl = e.target.closest && e.target.closest('a[href$="#gift"],[data-pal-gift]'); if (gl) { e.preventDefault(); e.stopPropagation(); openGift(); return; }
    var a = e.target.closest && e.target.closest('a[href*="book.stripe.com"],a[href*="#book"],[data-pal-book]'); if (!a) return;
    var wk = a.hasAttribute("data-pal-book") ? a.getAttribute("data-pal-book") || null : /#book/.test(a.getAttribute("href") || "") ? (a.getAttribute("href").split("#book-")[1] || null) : weekFromHref(a.href);
    if (a.href && /book\.stripe\.com/.test(a.href) && !wk) return; // other Stripe links stay as they are
    e.preventDefault(); e.stopPropagation(); open(wk);
  }, true);
  function fromHash(ev) {
    // cold traffic (prospecting ads) lands on the page itself: video, reviews and format first, the booking opens on their click
    if (!ev && /^#book/.test(location.hash) && /(_LAL|THRUPLAY|USCA)/i.test(location.search)) { try { history.replaceState(null, "", location.href.split("#")[0]); } catch (x) {} track("book_autoopen_skipped", { hash: location.hash }); return; }
    if (/^#gift$/.test(location.hash)) return openGift();
    var m = location.hash.match(/^#book(?:-(\w+))?$/); if (m) return open(m[1] || null);
    var j = location.hash.match(/^#join-(\w+)-(\d)(?:-(.+))?$/); // #join-bali-3-Alex : partner of a booked group
    if (j) { open(j[1], decodeURIComponent(j[3] || "your partner").replace(/[^\w \-']/g, "")); st.party = +j[2]; render(); }
  }
  window.addEventListener("hashchange", fromHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { fromHash(); }); else fromHash();
  window.palBook = open; window.palGift = openGift;
})();
