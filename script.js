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
    wTitle: "Wedding Invitation",
    wAmp: "&amp;",
    wOpen: "Open Invitation",
    wHint: "👆 Tap to open the invitation",
    rsvpTitle: "॥ Kindly RSVP ॥",
    rsvpSub: "Please let us know if you will be joining us — it helps us plan.",
    rsvpName: "Your name",
    rsvpPhone: "Mobile number (optional)",
    rsvpComing: "Will you be attending?",
    rsvpYes: "Yes, I'll be there",
    rsvpNo: "Sorry, can't make it",
    rsvpMsg: "Wishes for the couple (optional)",
    rsvpSend: "Send",
    rsvpCtaNote: "Will you be joining us? Please let us know.",
    rsvpCta: "RSVP",
    rsvpBack: "Back",
    rsvpBackInvite: "Back to the invitation",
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
    const contactLink = (shownName, number) => {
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
      return a;
    };
    if (contactsEl) {
      contactsEl.textContent = "";
      W.contacts.forEach((c, i) => {
        const { name, number } = typeof c === "string" ? { number: c } : c;
        const shownName = en && D.contactNames ? D.contactNames[i] || name : name;
        if (i) contactsEl.append(" / ");
        contactsEl.appendChild(contactLink(shownName, number));
      });
    }
    // प्रमुख निमंत्रक: its own line under the contacts
    const miEl = document.getElementById("main-inviter");
    const miTitle = document.getElementById("main-inviter-title");
    if (miEl && W.mainInviter && W.mainInviter.number) {
      const mi = Object.assign({}, W.mainInviter, (en && W.en && W.en.mainInviter) || {});
      miTitle.textContent = mi.title || "";
      miEl.textContent = "";
      miEl.appendChild(contactLink(mi.name, W.mainInviter.number));
    } else if (miEl) miEl.parentElement.remove();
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

  // RSVP switched off in config.js → remove the button and the page completely
  if (!W.showRsvp) $$(".rsvp-cta-wrap, #rsvp").forEach((el) => el.remove());

  // ---------- RSVP page: shown when the address ends in #rsvp ----------
  const rsvpPage = document.getElementById("rsvp");
  if (rsvpPage) {
    const syncRsvp = () => {
      const open = location.hash === "#rsvp";
      document.body.classList.toggle("rsvp-open", open);
      rsvpPage.setAttribute("aria-hidden", String(!open));
      if (open) {
        rsvpPage.scrollTop = 0;
        track("open_rsvp");
      }
    };
    window.addEventListener("hashchange", syncRsvp);
    syncRsvp();
    $$("[data-rsvp-close]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        if (history.state && history.state.rsvp) history.back();
        else { history.replaceState(null, "", location.pathname + location.search); syncRsvp(); }
      })
    );
    $$('a[href="#rsvp"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        history.pushState({ rsvp: true }, "", "#rsvp");
        syncRsvp();
      })
    );
    window.addEventListener("popstate", syncRsvp);
  }

  // ---------- RSVP form → Firestore (REST API, no SDK needed) ----------
  const RSVP_TEXT = {
    mr: {
      needName: "कृपया आपले नाव लिहा.",
      badPhone: "कृपया १० अंकी मोबाईल नंबर लिहा (किंवा रिकामा ठेवा).",
      sending: "पाठवत आहोत…",
      thanksYes: "धन्यवाद! आपली उपस्थिती नोंदवली आहे. आपली वाट पाहत आहोत. 🙏",
      thanksNo: "धन्यवाद! आपल्या शुभेच्छा आमच्यापर्यंत पोहोचल्या. 🙏",
      fail: "पाठवता आले नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा.",
    },
    en: {
      needName: "Please enter your name.",
      badPhone: "Please enter a 10-digit mobile number (or leave it empty).",
      sending: "Sending…",
      thanksYes: "Thank you! Your RSVP is saved. We look forward to seeing you. 🙏",
      thanksNo: "Thank you! Your wishes have reached us. 🙏",
      fail: "Could not send. Please check your internet and try again.",
    },
  };
  const form = document.getElementById("rsvp-form");
  if (form && !W.firestoreProjectId) form.remove();
  if (form && W.firestoreProjectId) {
    const status = form.querySelector(".rsvp-status");
    const sendBtn = form.querySelector(".rsvp-send");
    const say = (key, cls) => {
      status.dataset.key = key;
      status.className = "rsvp-status " + (cls || "");
      status.textContent = RSVP_TEXT[lang][key];
    };
    // keep the status message in the chosen language
    $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
      if (status.dataset.key) status.textContent = RSVP_TEXT[lang][status.dataset.key];
    }));

    form.elements.phone.addEventListener("input", (e) => (e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10)));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const attending = form.elements.attending.value !== "no";
      const message = form.elements.message.value.trim();
      form.elements.name.classList.toggle("invalid", !name);
      form.elements.phone.classList.toggle("invalid", !!phone && phone.length !== 10);
      if (!name) { say("needName", "err"); form.elements.name.focus(); return; }
      if (phone && phone.length !== 10) { say("badPhone", "err"); form.elements.phone.focus(); return; }

      sendBtn.disabled = true;
      say("sending");
      const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(W.firestoreProjectId) +
        "/databases/(default)/documents/rsvps" +
        (W.firebaseApiKey ? "?key=" + encodeURIComponent(W.firebaseApiKey) : "");
      const body = {
        fields: {
          name: { stringValue: name.slice(0, 80) },
          phone: { stringValue: phone },
          attending: { booleanValue: attending },
          guests: { integerValue: attending ? "1" : "0" }, // kept so the published Firestore rules still accept it
          message: { stringValue: message.slice(0, 500) },
          lang: { stringValue: lang },
          createdAt: { timestampValue: new Date().toISOString() },
        },
      };
      try {
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (!res.ok) throw new Error("HTTP " + res.status);
        say(attending ? "thanksYes" : "thanksNo", "ok");
        form.classList.add("done");
        track("rsvp_submit", { attending: attending ? "yes" : "no" });
      } catch (err) {
        console.warn("RSVP failed:", err);
        say("fail", "err");
      } finally {
        sendBtn.disabled = false;
      }
    });
  }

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
      window.scrollTo(0, 0);
      startMusic();
      track("open_invitation");
    })
  );
})();
