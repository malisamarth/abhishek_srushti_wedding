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
  tithi: "मार्गशीर्ष कृ. ४ ॥ शके १९४८",

  // ---- कार्यक्रम पत्रिका (add / remove events freely) ----
  events: [
    {
      tag: "साखरपुडा",
      art: "rings", // illustration from art.js: rings | haldi | wedding
      title: "साखरपुडा समारंभ",
      text: "दोन कुटुंबांच्या नात्याची गोड सुरुवात. स्थळ: आई लक्ष्मी A/C बँक्वेट हॉल, गेट नं. ५",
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
      text: "विवाह मुहूर्त — मिती मार्गशीर्ष कृ. ४ ॥ शके १९४८, रविवार, दि. २७/१२/२०२६ रोजी स्टॅ. टा. दुपारी १२:२० मिनिटांनी या शुभ मुहूर्तावर करण्याचे योजिले आहे.",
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
  // shown on its own line below the contacts
  mainInviter: { title: "प्रमुख निमंत्रक", name: "कल्पेश वाघ", number: "8830876755" },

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
    tithi: "Margashirsha Krishna 4, Shaka 1948",
    events: [
      {
        tag: "Engagement",
        title: "Engagement Ceremony",
        text: "A sweet beginning to the bond between two families. Venue: Aai Laxmi A/C Banquet Hall, Gate No. 5",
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
        text: "Wedding muhurta — Margashirsha Krishna 4, Shaka 1948, Sunday, 27/12/2026, at 12:20 PM (IST), the auspicious moment chosen for the wedding.",
        time: "Sunday, 27 December 2026 • 12:20 PM",
      },
    ],
    venue: "Sailaxmi Lawns & Resort",
    gate: "GATE NO. 5",
    address: "Near Dhule Airport, Gondur, Dhule.",
    contactNames: ["Mahesh Jagtap", "Ravindra Wagh"],
    mainInviter: { title: "Chief Host", name: "Kalpesh Wagh" },
  },

  // ---- Media ----
  heroImage: "images/couple.webp", // cut-out couple illustration (transparent background)
  music: "music/wedding-music.mp3",

  // ---- Visitor analytics (Firebase / Google Analytics) ----
  // Paste the measurementId from Firebase: Project settings → General → Your apps → SDK setup (looks like "G-ABC123XYZ").
  // Leave empty ("") to turn analytics off.
  analyticsId: "G-12D87KM292",

  // ---- RSVP form → Firebase Firestore (collection "rsvps") ----
  // Answers appear in Firebase: Build → Firestore Database → rsvps. Leave projectId empty to hide the form.
  showRsvp: false, // true = show the "उपस्थिती कळवा" button and the RSVP page
  firestoreProjectId: "abhishekwedding-16b8f",
  firebaseApiKey: "AIzaSyBftvk4095yNJJovtYZQlaAPiJriXO58TQ", // web API key from Firebase (safe to be public; security comes from firestore.rules)
};
