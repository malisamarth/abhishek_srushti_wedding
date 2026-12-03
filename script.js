/*
 * Shared invitation logic. Reads window.WEDDING (config.js) and fills the page.
 * Page hooks:
 *   [data-w="key"]                 text from config
 *   <template data-w-text="key">   replaced by plain text (no wrapper element)
 *   #event-list + <template id="event-tpl">  with [data-e="number|tag|title|text|time"], [data-e-art] (SVG from art.js)
 *   #contacts                      tap-to-call numbers
 *   [data-maps]                    opens the Google Maps link
 *   [data-cd="days|hours|mins|secs"]  countdown (add data-digits="mr" on a parent for Marathi digits)
 *   [data-open]                    "open invitation" button
 *   .toran                         filled with marigold garland drops
 *   .reveal                        fades in when scrolled into view
 *   CSS var --hero-img             set from config.heroImage
 */
(function () {
  const W = window.WEDDING;
  const MR_DIGITS = "०१२३४५६७८९";
  const toMarathi = (n) => String(n).replace(/\d/g, (d) => MR_DIGITS[d]);
  const $$ = (s, root = document) => root.querySelectorAll(s);

  // English text for the fixed parts of the page ([data-t] keys). Marathi stays in index.html.
  const EN = {
    script: "“Shubh Mangal Saavdhan”",
    and: "and",
    scroll: "Scroll down ↓",
    inviteEyebrow: "॥ A Warm Invitation ॥",
    inviteTitle: "Your presence,<br /><span>is our blessing</span>",
    greet: "Warm greetings!",
    p1: "With great joy and pride, our family wishes to celebrate this special moment with you.",
    leadIn: "Our beloved",
    p2: "We warmly request you and your family to grace the wedding ceremony with your presence and bless the couple.",
    brideSide: "Bride's Side",
    groomSide: "Groom's Side",
    cdEyebrow: "The happy moments are drawing near",
    cdTitle: "Time <span>Remaining</span>",
    days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    cdNote: "We eagerly await your presence and blessings.",
    evEyebrow: "Moments of the Celebration",
    evTitle: "Wedding <span>Schedule</span>",
    evIntro: "Be a part of every moment of this auspicious celebration.",
    venueEyebrow: "We await your arrival",
    venueTitle: "The <span>Venue</span>",
    thanks: '<span aria-hidden="true">✿</span> Your presence is the most precious gift to us <span aria-hidden="true">✿</span>',
    ribbon: "Cordially Invited By",
    amp: "&amp;",
    contact: "Contact",
    blessing: "॥ Best Wishes ॥",
  };
  // remember the Marathi originals so we can switch back
  $$("[data-t]").forEach((el) => (el.dataset.mr = el.innerHTML));

  const list = document.getElementById("event-list");
  const tpl = document.getElementById("event-tpl");
  const contactsEl = document.getElementById("contacts");
  let lang = "mr";

  // Reveal-on-scroll observer (also used for events re-rendered on language switch)
  const revealIO =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                revealIO.unobserve(e.target);
              }
            }),
          { threshold: 0.15 }
        )
      : null;

  function render(next) {
    lang = next;
    const en = lang === "en";
    const D = en ? Object.assign({}, W, W.en || {}) : W;
    const digits = (n) => (en ? String(n) : toMarathi(n));
    document.documentElement.lang = en ? "en" : "mr";
    document.body.classList.toggle("lang-en", en);

    // Text fields
    $$("[data-w]").forEach((el) => (el.textContent = D[el.dataset.w] ?? ""));
    $$("[data-t]").forEach((el) => (el.innerHTML = en ? EN[el.dataset.t] ?? el.dataset.mr : el.dataset.mr));
    document.title = en ? `Wedding | ${D.brideShortName} & ${D.groomShortName}` : `शुभविवाह | ${W.brideShortName}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", en ? `Wedding invitation of ${D.bride} & ${D.groom}` : `${W.brideShortName}च्या शुभविवाहाचे सस्नेह निमंत्रण`);
    $$("[data-lang-toggle]").forEach((b) => {
      b.textContent = en ? "मराठी" : "English";
      b.setAttribute("aria-label", en ? "मराठीत पाहा" : "View in English");
    });

    // Events
    if (list && tpl) {
      const seen = list.children.length > 0;
      list.textContent = "";
      W.events.forEach((base, i) => {
        const ev = Object.assign({}, base, (en && D.events && D.events[i]) || {});
        const node = tpl.content.cloneNode(true);
        const set = (k, v) => $$(`[data-e="${k}"]`, node).forEach((e) => (e.textContent = v));
        set("number", digits(String(i + 1).padStart(2, "0")));
        set("number-en", String(i + 1).padStart(2, "0"));
        set("tag", ev.tag);
        set("title", ev.title);
        set("text", ev.text);
        set("time", ev.time);
        $$("[data-e-art]", node).forEach((el) => {
          const svg = (window.EVENT_ART || {})[ev.art];
          if (ev.image) {
            const frame = document.createElement("div");
            frame.className = "art-photo";
            const img = document.createElement("img");
            img.src = ev.image;
            img.alt = ev.title;
            img.loading = "lazy";
            frame.appendChild(img);
            el.appendChild(frame);
            el.classList.add("has-photo");
          } else if (svg) el.innerHTML = svg;
          else el.remove();
        });
        list.appendChild(node);
      });
      $$(".reveal", list).forEach((el) => (seen || !revealIO ? el.classList.add("in") : revealIO.observe(el)));
    }

    // Contacts: each is "9876543210" or { name: "...", number: "9876543210" }
    if (contactsEl) {
      contactsEl.textContent = "";
      W.contacts.forEach((c, i) => {
        const { name, number } = typeof c === "string" ? { number: c } : c;
        const shownName = en && D.contactNames ? D.contactNames[i] || name : name;
        if (i) contactsEl.append(" / ");
        const a = document.createElement("a");
        a.href = "tel:+91" + number;
        if (shownName) {
          const n = document.createElement("span");
          n.className = "c-name";
          n.textContent = shownName;
          const sep = document.createElement("span");
          sep.className = "c-sep";
          sep.textContent = " – ";
          a.append(n, sep);
        }
        const num = document.createElement("span");
        num.className = "c-num";
        num.textContent = digits(number);
        a.appendChild(num);
        contactsEl.appendChild(a);
      });
    }
    if (window.__weddingTick) window.__weddingTick();
  }

  // Hero image
  if (W.heroImage) document.documentElement.style.setProperty("--hero-img", `url("${W.heroImage}")`);

  // Language: ?lang=en in the link, else the visitor's last choice, else Marathi
  const qs = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("wedding-lang"); } catch (e) {}
  render(qs === "en" || qs === "mr" ? qs : saved === "en" ? "en" : "mr");
  $$("[data-lang-toggle]").forEach((b) =>
    b.addEventListener("click", () => {
      render(lang === "en" ? "mr" : "en");
      try { localStorage.setItem("wedding-lang", lang); } catch (e) {}
    })
  );

  // ---------- Visitor analytics (Firebase / Google Analytics 4) ----------
  // Page visits, device, city and language are counted automatically; taps are sent as events.
  const track = (name, params) => {
    if (typeof window.gtag === "function") window.gtag("event", name, Object.assign({ language: lang }, params || {}));
  };
  if (W.analyticsId && /^G-[A-Z0-9]+$/i.test(W.analyticsId)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", W.analyticsId, { page_title: "Wedding invitation", site_language: lang });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(W.analyticsId);
    document.head.appendChild(s);
  }
  // taps: Google Maps, calling a contact, switching language
  $$("[data-maps]").forEach((b) => b.addEventListener("click", () => track("open_maps")));
  document.addEventListener("click", (e) => {
    const call = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (call) track("call_contact", { contact: (call.querySelector(".c-name") || call).textContent.trim() });
  });
  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => track("switch_language", { to: lang })));

  // Maps
  $$("[data-maps]").forEach((b) =>
    b.addEventListener("click", () => window.open(W.mapsLink, "_blank", "noopener,noreferrer"))
  );

  // Countdown
  const target = new Date(W.date).getTime();
  const cdEls = { days: $$('[data-cd="days"]'), hours: $$('[data-cd="hours"]'), mins: $$('[data-cd="mins"]'), secs: $$('[data-cd="secs"]') };
  function tick() {
    const t = Math.max(0, target - Date.now());
    const vals = {
      days: Math.floor(t / 864e5),
      hours: Math.floor((t % 864e5) / 36e5),
      mins: Math.floor((t % 36e5) / 6e4),
      secs: Math.floor((t % 6e4) / 1e3),
    };
    for (const k in cdEls) {
      cdEls[k].forEach((el) => {
        const s = String(vals[k]).padStart(2, "0");
        el.textContent = el.closest('[data-digits="mr"]') && lang !== "en" ? toMarathi(s) : s;
      });
    }
  }
  window.__weddingTick = tick;
  tick();
  setInterval(tick, 1000);

  // Marigold garland
  $$(".toran").forEach((t) => {
    const n = Number(t.dataset.count || 21);
    for (let i = 0; i < n; i++) {
      const d = document.createElement("span");
      d.style.setProperty("--i", i);
      t.appendChild(d);
    }
  });

  // Reveal on scroll
  $$(".reveal").forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add("in")));

  // ---------- Background music (always on) ----------
  // We try to play straight away. Phones and most browsers block sound until the visitor's
  // first tap/click/key press, so if the first try is blocked we start on that first gesture.
  const audio = document.getElementById("wedding-background-music");
  let playing = false;
  const GESTURES = ["click", "touchend", "pointerup", "keydown", "mousedown"];

  function startMusic() {
    if (!audio || playing) return;
    audio.volume = 0.35;
    const p = audio.play();
    if (p && p.then) p.then(onPlaying).catch(() => {});
  }
  function onPlaying() {
    if (playing) return;
    playing = true;
    GESTURES.forEach((t) => document.removeEventListener(t, startMusic, true));
  }

  if (audio) {
    audio.src = W.music;
    audio.loop = true;
    audio.preload = "auto";
    audio.addEventListener("playing", onPlaying);
    // if a browser ignores loop, restart the song when it ends
    audio.addEventListener("ended", () => {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    });

    GESTURES.forEach((t) => document.addEventListener(t, startMusic, true));
    startMusic(); // works right away wherever the browser allows it
    window.addEventListener("load", startMusic);
    window.addEventListener("pageshow", startMusic);

    // pause while the phone is locked / app switched, carry on when they come back
    document.addEventListener("visibilitychange", () => {
      if (!playing) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    });
  }

  // "open invitation" buttons, if a design has one
  $$("[data-open]").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.body.classList.add("invitation-open");
      $$(".site-content").forEach((el) => el.classList.add("visible"));
      startMusic();
    })
  );
})();
