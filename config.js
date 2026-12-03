/*
 * ============================================================
 *  लग्नपत्रिका माहिती — फक्त ही फाईल बदला (Edit only this file)
 * ============================================================
 *  Everything shown on the invitation comes from here.
 *  [square-bracket] values are still unknown — replace them.
 */
window.WEDDING = {
  // ---- वधू / वर ----
  bride: "चि. सौ. कां. सृष्टी महेश जगताप",
  groom: "चि. अभिषेक रविंद्र वाघ",
  brideShortName: "सृष्टी", // used in "...च्या शुभविवाहासाठी" and the browser tab title
  groomShortName: "अभिषेक",
  brideEn: "Srushti", // English accents (used by some designs)
  groomEn: "Abhishek",

  // ---- परिवार ----
  brideFamily: "जगताप परिवार",
  groomFamily: "वाघ परिवार",

  // ---- मुहूर्त (countdown uses this; keep the +05:30 for IST) ----
  date: "2026-12-27T12:20:00+05:30",
  dateLabel: "रविवार, २७ डिसेंबर २०२६",
  muhurta: "[दुपारी १२:२० वाजता]",
  dateShort: "२७ . १२ . २०२६",
  tithi: "मार्गशीर्ष शुक्ल ८, शके १९४८",

  // ---- कार्यक्रम पत्रिका (add / remove events freely) ----
  events: [
    {
      tag: "साखरपुडा",
      art: "rings", // illustration from art.js: rings | haldi | wedding
      title: "साखरपुडा समारंभ",
      text: "दोन कुटुंबांच्या नात्याची गोड सुरुवात. स्थळ: आईसाहेब A/C बँक्वेट हॉल, गेट नं. ५",
      time: "शनिवार, २६ डिसेंबर २०२६ • सकाळी ११:०० वाजता",
    },
    {
      tag: "हळदी",
      art: "haldi", // illustration from art.js: rings | haldi | wedding
      title: "हळदी समारंभ",
      text: "हळदीच्या मंगल रंगात न्हालेले आनंदाचे क्षण.",
      time: "शनिवार, २६ डिसेंबर २०२६ • सायंकाळी ५:०० वाजता",
    },
    {
      tag: "शुभमंगल",
      image: "images/wedding-hands.webp", // a photo instead of a drawn illustration
      title: "शुभविवाह सोहळा",
      text: "मार्गशीर्ष शुक्ल ८, शके १९४८ — मंगलाष्टकांच्या साक्षीने नव्या आयुष्याची सुरुवात.",
      time: "रविवार, २७ डिसेंबर २०२६ • दुपारी १२:२० वाजता",
    },
  ],

  // ---- स्थळ ----
  venue: "साईलक्ष्मी लॉन्स अँड रिसॉर्ट",
  gate: "गेट नं. ५ (GATE NO. 5)",
  address: "धुळे विमानतळाजवळ, गोंदूर, धुळे.",
  mapsLink: "https://maps.app.goo.gl/Ua6RXMLDwe8Nd2Fq7",

  // ---- संपर्क ----
  inviter: "जगताप परिवार व वाघ परिवार",
  contacts: [
    { name: "महेश जगताप", number: "8805656734" },
    { name: "रविंद्र वाघ", number: "9423393812" },
  ], // shown in Marathi digits, tap to call

  // ---- English version (the "English" button at the top swaps to these) ----
  en: {
    bride: "Srushti Jagtap",
    groom: "Abhishek Wagh",
    brideShortName: "Srushti",
    groomShortName: "Abhishek",
    brideFamily: "Jagtap Family",
    groomFamily: "Wagh Family",
    dateLabel: "Sunday, 27 December 2026",
    muhurta: "12:20 PM",
    dateShort: "27 . 12 . 2026",
    tithi: "Margashirsha Shukla 8, Shaka 1948",
    events: [
      {
        tag: "Engagement",
        title: "Engagement Ceremony",
        text: "A sweet beginning to the bond between two families. Venue: Aaisaheb A/C Banquet Hall, Gate No. 5",
        time: "Saturday, 26 December 2026 • 11:00 AM",
      },
      {
        tag: "Haldi",
        title: "Haldi Ceremony",
        text: "Joyful moments bathed in the auspicious colour of haldi.",
        time: "Saturday, 26 December 2026 • 5:00 PM",
      },
      {
        tag: "Wedding",
        title: "Wedding Ceremony",
        text: "Margashirsha Shukla 8, Shaka 1948 — a new life begins, blessed by the sacred Mangalashtak.",
        time: "Sunday, 27 December 2026 • 12:20 PM",
      },
    ],
    venue: "Sailaxmi Lawns & Resort",
    gate: "GATE NO. 5",
    address: "Near Dhule Airport, Gondur, Dhule.",
    contactNames: ["Mahesh Jagtap", "Ravindra Wagh"],
  },

  // ---- Media ----
  heroImage: "images/couple.webp", // cut-out couple illustration (transparent background)
  music: "music/wedding-music.mp3",
};
