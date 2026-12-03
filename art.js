/*
 * Original vector illustrations for the event cards.
 * Pick one per event in config.js with  art: "rings" | "haldi" | "wedding"
 */
window.EVENT_ART = {
  /* ---------- साखरपुडा: interlocked gold rings ---------- */
  rings: `
<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="साखरपुड्याच्या अंगठ्या">
  <defs>
    <radialGradient id="rg-halo"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient>
    <linearGradient id="rg-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff3c0"/><stop offset=".3" stop-color="#f2c14e"/><stop offset=".62" stop-color="#b8731f"/><stop offset=".85" stop-color="#e9b544"/><stop offset="1" stop-color="#fff0b0"/>
    </linearGradient>
    <linearGradient id="rg-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d6f1ff"/><stop offset="1" stop-color="#8cc6e6"/></linearGradient>
    <clipPath id="rg-clip"><rect x="104" y="64" width="38" height="40"/></clipPath>
    <path id="rg-star" d="M0-10L2.2-2.2 10 0 2.2 2.2 0 10-2.2 2.2-10 0-2.2-2.2Z"/>
  </defs>
  <circle cx="120" cy="108" r="96" fill="url(#rg-halo)"/>
  <ellipse cx="120" cy="178" rx="78" ry="7" fill="#b8731f" opacity=".16"/>
  <g fill="none">
    <ellipse cx="92" cy="120" rx="54" ry="38" transform="rotate(-20 92 120)" stroke="url(#rg-gold)" stroke-width="13"/>
    <ellipse cx="92" cy="120" rx="49" ry="33" transform="rotate(-20 92 120)" stroke="#fff6d2" stroke-width="2" opacity=".6"/>
    <ellipse cx="148" cy="116" rx="54" ry="38" transform="rotate(16 148 116)" stroke="url(#rg-gold)" stroke-width="13"/>
    <ellipse cx="148" cy="116" rx="49" ry="33" transform="rotate(16 148 116)" stroke="#fff6d2" stroke-width="2" opacity=".6"/>
    <g clip-path="url(#rg-clip)">
      <ellipse cx="92" cy="120" rx="54" ry="38" transform="rotate(-20 92 120)" stroke="url(#rg-gold)" stroke-width="13"/>
      <ellipse cx="92" cy="120" rx="49" ry="33" transform="rotate(-20 92 120)" stroke="#fff6d2" stroke-width="2" opacity=".6"/>
    </g>
  </g>
  <g transform="translate(158 70)">
    <path d="M-8 6h16l-3 6h-10z" fill="#c8902a"/>
    <path d="M-12 -2l5-8h14l5 8-12 12z" fill="url(#rg-gem)" stroke="#7fb8d8" stroke-width="1"/>
    <path d="M-12-2h24M-7-10l-1 8 8 12 8-12-1-8M0-10v8" fill="none" stroke="#a8d6ee" stroke-width=".8"/>
  </g>
  <g fill="#f4c14e">
    <use href="#rg-star" transform="translate(186 50) scale(.9)"/>
    <use href="#rg-star" transform="translate(52 64) scale(.6)"/>
    <use href="#rg-star" transform="translate(206 136) scale(.55)"/>
    <use href="#rg-star" transform="translate(36 150) scale(.45)"/>
    <use href="#rg-star" transform="translate(140 40) scale(.4)"/>
  </g>
  <use href="#rg-star" transform="translate(171 59) scale(.55)" fill="#fff"/>
</svg>`,

  /* ---------- हळदी: brass urli of turmeric with marigolds ---------- */
  haldi: `
<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="हळदीचे उरळी पात्र">
  <defs>
    <radialGradient id="hl-halo"><stop offset="0" stop-color="#fff0a8" stop-opacity=".95"/><stop offset="1" stop-color="#fff0a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="hl-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d27a"/><stop offset=".45" stop-color="#d9a12b"/><stop offset="1" stop-color="#8a5a14"/></linearGradient>
    <radialGradient id="hl-paste" cx=".45" cy=".4"><stop offset="0" stop-color="#ffe867"/><stop offset=".7" stop-color="#f6c21c"/><stop offset="1" stop-color="#e3a10d"/></radialGradient>
    <path id="hl-leaf" d="M0 0C14-18 42-22 64-6 42 8 14 8 0 0Z"/>
    <g id="hl-mari">
      <circle r="13" fill="#e8871e"/>
      <circle r="13" fill="none" stroke="#f7a928" stroke-width="5" stroke-dasharray="3 2.2"/>
      <circle r="8.5" fill="#f7b731"/>
      <circle r="8.5" fill="none" stroke="#ffd35c" stroke-width="4" stroke-dasharray="2.4 1.8"/>
      <circle r="3.6" fill="#c9600c"/>
    </g>
  </defs>
  <circle cx="120" cy="110" r="96" fill="url(#hl-halo)"/>
  <g fill="#4f8a47" stroke="#2f5e2b" stroke-width="1.2">
    <use href="#hl-leaf" transform="translate(112 106) rotate(-158)"/>
    <use href="#hl-leaf" transform="translate(114 104) rotate(-128) scale(.9)"/>
    <use href="#hl-leaf" transform="translate(126 104) rotate(-52) scale(.9)"/>
    <use href="#hl-leaf" transform="translate(128 106) rotate(-22)"/>
    <use href="#hl-leaf" transform="translate(120 102) rotate(-92) scale(.75)" fill="#5f9c55"/>
  </g>
  <ellipse cx="120" cy="184" rx="70" ry="6" fill="#8a5a14" opacity=".15"/>
  <ellipse cx="120" cy="178" rx="30" ry="6" fill="#8a5a14"/>
  <path d="M38 112C46 158 80 174 120 174S194 158 202 112Z" fill="url(#hl-brass)"/>
  <path d="M54 124C62 148 82 160 104 164" fill="none" stroke="#fff6cf" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  <path d="M60 140c20 10 100 10 120 0" fill="none" stroke="#8a5a14" stroke-width="1.5" opacity=".5"/>
  <ellipse cx="120" cy="112" rx="83" ry="14" fill="#c8902a"/>
  <ellipse cx="120" cy="111" rx="73" ry="10" fill="url(#hl-paste)"/>
  <g fill="#e3a10d" opacity=".6"><circle cx="96" cy="110" r="2"/><circle cx="132" cy="113" r="1.6"/><circle cx="150" cy="109" r="2.2"/><circle cx="110" cy="114" r="1.4"/></g>
  <use href="#hl-mari" transform="translate(56 108)"/>
  <use href="#hl-mari" transform="translate(184 108)"/>
  <use href="#hl-mari" transform="translate(98 100) scale(.75)"/>
  <use href="#hl-mari" transform="translate(146 99) scale(.7)"/>
  <use href="#hl-mari" transform="translate(122 96) scale(.6)"/>
  <use href="#hl-mari" transform="translate(30 62) scale(.6)"/>
  <use href="#hl-mari" transform="translate(208 56) scale(.5)"/>
  <g fill="#f4c14e"><circle cx="54" cy="40" r="3"/><circle cx="72" cy="58" r="2"/><circle cx="190" cy="32" r="2.6"/><circle cx="170" cy="56" r="1.8"/><circle cx="214" cy="92" r="2.2"/><circle cx="22" cy="100" r="2"/></g>
</svg>`,

  /* ---------- शुभविवाह: gathbandhan knot ---------- */
  wedding: `
<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="गठबंधन">
  <defs>
    <radialGradient id="wd-halo"><stop offset="0" stop-color="#ffe0d0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe0d0" stop-opacity="0"/></radialGradient>
    <path id="wd-petal" d="M0-6C5-6 7 0 0 6-7 0-5-6 0-6Z"/>
  </defs>
  <circle cx="120" cy="104" r="96" fill="url(#wd-halo)"/>
  <g fill="none" stroke-linecap="round">
    <!-- groom's cream uparna -->
    <path d="M18 14C58 36 92 66 112 100" stroke="#d9a53a" stroke-width="30"/>
    <path d="M18 14C58 36 92 66 112 100" stroke="#f7eedb" stroke-width="24"/>
    <path d="M18 14C58 36 92 66 112 100" stroke="#e3c98f" stroke-width="1.4" stroke-dasharray="5 4"/>
    <path d="M112 116C100 140 106 160 94 182" stroke="#d9a53a" stroke-width="22"/>
    <path d="M112 116C100 140 106 160 94 182" stroke="#f7eedb" stroke-width="17"/>
    <!-- bride's red paithani -->
    <path d="M222 14C182 36 148 66 128 100" stroke="#e3b34a" stroke-width="30"/>
    <path d="M222 14C182 36 148 66 128 100" stroke="#b3202d" stroke-width="24"/>
    <path d="M222 14C182 36 148 66 128 100" stroke="#f2c14e" stroke-width="3" stroke-dasharray="1 7"/>
    <path d="M128 116C140 140 134 160 146 182" stroke="#e3b34a" stroke-width="22"/>
    <path d="M128 116C140 140 134 160 146 182" stroke="#b3202d" stroke-width="17"/>
    <path d="M128 116C140 140 134 160 146 182" stroke="#f2c14e" stroke-width="2.5" stroke-dasharray="1 6"/>
  </g>
  <g stroke-linecap="round" stroke-width="2">
    <path d="M86 186l-3 9M91 188l-1 9M96 188l1 9M101 186l3 9" stroke="#d9a53a"/>
    <path d="M139 186l-3 9M144 188l-1 9M149 188l1 9M154 186l3 9" stroke="#f2c14e"/>
  </g>
  <!-- knot -->
  <path d="M100 94q20-12 40 0l4 22q-24 14-48 0z" fill="#b3202d" stroke="#e3b34a" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M98 112l38-24 9 9-38 25z" fill="#f7eedb" stroke="#d9a53a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M104 106l29-18M108 116l30-19" fill="none" stroke="#d8bf86" stroke-width="1.1"/>
  <path d="M96 99l8-7 40 22-7 8z" fill="#c42a37" stroke="#e3b34a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M104 97l34 19" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>
  <!-- rose petals & akshata -->
  <g fill="#d6334a">
    <use href="#wd-petal" transform="translate(46 150) rotate(30)"/>
    <use href="#wd-petal" transform="translate(196 146) rotate(-40)"/>
    <use href="#wd-petal" transform="translate(64 176) rotate(80) scale(.8)"/>
    <use href="#wd-petal" transform="translate(178 176) rotate(10) scale(.8)"/>
  </g>
  <g fill="#ee6f86">
    <use href="#wd-petal" transform="translate(30 122) rotate(-20) scale(.7)"/>
    <use href="#wd-petal" transform="translate(214 116) rotate(60) scale(.7)"/>
    <use href="#wd-petal" transform="translate(120 46) rotate(15) scale(.75)"/>
  </g>
  <g fill="#fff6d6" stroke="#e3b34a" stroke-width=".6">
    <ellipse cx="72" cy="128" rx="2.4" ry="1.4"/><ellipse cx="168" cy="124" rx="2.4" ry="1.4" transform="rotate(30 168 124)"/>
    <ellipse cx="120" cy="150" rx="2.4" ry="1.4"/><ellipse cx="100" cy="64" rx="2.2" ry="1.3"/><ellipse cx="144" cy="66" rx="2.2" ry="1.3" transform="rotate(-25 144 66)"/>
    <ellipse cx="58" cy="100" rx="2" ry="1.2"/><ellipse cx="186" cy="98" rx="2" ry="1.2"/>
  </g>
</svg>`,
};
