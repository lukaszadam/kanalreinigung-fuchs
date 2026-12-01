// Kanalreinigung Wehrheim existiert noch nicht → vorübergehend auf die Nachbarseite Neu-Anspach verlinken.
const kanalLink = { href: "/kanalreinigung-neu-anspach/", label: "Kanalreinigung im Hochtaunus →" };

export const wehrheim = {
  meta: {
    title: "Rohrreinigung Wehrheim – 24/7 Notdienst | Kanal Fuchs",
    description:
      "Rohrreinigung Wehrheim: Abfluss, Toilette, Dusche oder Spülbecken verstopft? Kanal Fuchs löst Rohrverstopfungen schnell und ohne Chemie – kurze Anfahrt aus Rosbach, 24/7 Notdienst. Tel: 06003/8276464",
    canonical: "https://kanal-fuchs.de/rohrreinigung-wehrheim/",
  },

  hero: {
    heading: "Rohrreinigung Wehrheim – 24/7 Notdienst, kurze Anfahrt bei verstopftem Abfluss",
    subtext:
      "Waschbecken, Toilette, Dusche oder Küche verstopft? Wir sind von Rosbach aus schnell bei Ihnen und lösen die Verstopfung sauber und ohne aggressive Chemie.",
    phone: "060038276464",
    phoneDisplay: "06003/8276464",
  },

  intro: {
    heading: "Rohrreinigung Wehrheim – Fachbetrieb aus der Nachbarschaft",
    paragraphs: [
      "Ein verstopfter Abfluss kommt immer ungelegen: Das Waschbecken läuft nicht mehr ab, die Toilette droht überzulaufen oder in der Dusche steht das Wasser – oft abends oder am Wochenende. Dann zählt schnelle Hilfe.",
      "Wehrheim liegt im Hochtaunuskreis, eingebettet zwischen Taunus und Wetterau – mit alten Ortskernen, gewachsenen Wohnlagen und vielen Grundstücken mit tiefem Baumbestand. In den älteren Leitungen lagern sich über die Jahre Fett, Haare, Seife und Kalk ab. Wir kommen von <strong>Rosbach</strong> – nur wenige Kilometer Anfahrt – bringen die passende Technik mit und beseitigen die Verstopfung schonend für Ihre Rohre und ohne aggressive Chemie. Keine Warteliste, keine langen Umwege, rund um die Uhr erreichbar.",
    ],
    kanalHint: {
      title: "Problem im Außen- oder Grundstücksbereich?",
      text: "Verstopfter Außenkanal, Wurzeleinwuchs oder Rückstau im Keller? Das übernimmt unsere",
      link: kanalLink,
    },
    image: {
      src: "/reinigung/rohrreinigung-vorher-nachher.webp",
      alt: "Rohrreinigung Wehrheim – Kanal Fuchs",
    },
  },

  blackBanner: "24/7 NOTDIENST WEHRHEIM – SOFORT ERREICHBAR",

  services: {
    heading: "Wir helfen bei Verstopfungen aller Art",
    subtext: "Egal welcher Abfluss betroffen ist – wir finden die Ursache und beseitigen sie fachgerecht.",
    cards: [
      {
        icon: "🚰",
        title: "Abfluss & Waschbecken verstopft",
        text: "Besonders anfällig für Haar- und Seifenablagerungen im Siphon. Wir reinigen Ablaufrohr und Siphon gründlich und bekommen auch hartnäckige Verstopfungen durch Haare wieder frei – mit mechanischer Spirale oder Hochdruckspülung, je nach Befund.",
      },
      {
        icon: "🚽",
        title: "Toilette verstopft",
        text: "Bei einer verstopften Toilette ist schnelles Handeln gefragt, bevor es zum Wasserschaden kommt. Wir lösen die WC-Verstopfung mit professionellem Werkzeug statt Hausmitteln, die das Problem oft verschlimmern.",
      },
      {
        icon: "🚿",
        title: "Dusche & Badewanne verstopft",
        text: "Steht das Wasser in Dusche oder Badewanne, sind meist Haare, Seife und Kalk die Ursache. Wir reinigen die Abläufe gründlich und schonend – weitgehend ohne Chemie.",
      },
      {
        icon: "🍳",
        title: "Küche & Spülbecken verstopft",
        text: "In der Küche sind Fett- und Speisereste die häufigste Ursache für einen verstopften Küchenabfluss. Wir beseitigen die Ablagerungen im Spülbecken-Siphon und in der Anschlussleitung und geben Tipps gegen erneute Verstopfung.",
      },
      {
        icon: "🛁",
        title: "Kellerabfluss & Fallrohr",
        text: "Vom blockierten Kellerabfluss bis zum Fallrohr: Für die <strong>Abflussreinigung in Wehrheim</strong> reinigen wir Ablaufleitungen im ganzen Haushalt, prüfen bei Bedarf per Kamera und beheben die Ursache – nicht nur das Symptom. So verhindern wir, dass aus einer beginnenden Verstopfung ein Rückstau wird.",
      },
    ],
  },

  methods: {
    heading: "Rohrreinigung ist nicht gleich Rohrreinigung",
    intro:
      "Viele greifen bei einer <strong>Rohrverstopfung in Wehrheim</strong> zuerst zum chemischen Rohrreiniger. Das kann kurzfristig helfen, löst das Problem aber oft nicht – und greift Rohre und Dichtungen an. Wir setzen auf mechanische und physikalische Verfahren:",
    items: [
      { title: "Mechanische Spiraltechnik", text: "für punktuelle Verstopfungen in Abfluss- und Fallleitungen" },
      { title: "Hochdruckspülung", text: "für flächige Fett-, Seifen- und Kalkablagerungen" },
      { title: "Kamerakontrolle auf Wunsch", text: "wir prüfen, ob die Leitung wieder frei ist" },
    ],
    outro:
      "So wissen Sie hinterher genau, dass das Problem wirklich behoben ist – statt nur oberflächlich kaschiert.",
  },

  outdoor: {
    heading: "Mehr als Rohrreinigung – auch im Außenbereich",
    subtext:
      "Nicht jedes Problem liegt im Haus. Wehrheims tiefer Baumbestand – Linden, Birken und Obstbäume – macht Wurzeleinwuchs in Abwasserleitungen zum Dauerthema. Für den Grundstücks- und Kanalbereich in Wehrheim bieten wir folgende Leistungen – Details auf der jeweiligen Seite:",
    items: [
      { title: "Kanalreinigung im Hochtaunus", text: "Grundstücksleitungen und Außenkanäle, Hochdrucktechnik auch bei starken Ablagerungen", href: kanalLink.href },
      { title: "Wurzelfräsen", text: "vollständige Beseitigung von Wurzeleinwuchs, grabungslos, mit Kameradokumentation vor und nach dem Eingriff", href: "/wurzelfraesen-kanal/" },
      { title: "Kamerainspektion", text: "Leitung live befahren, Risse, Versatz und Einwuchs dokumentiert", href: "/tv-kanalinspektion/" },
      { title: "Kanalsanierung", text: "grabungsloses Inliner-Verfahren, ideal für die großen Grundstücke in Wehrheim", href: "/kanalsanierung-frankfurt/" },
    ],
  },

  whyUs: {
    heading: "Warum Kanal Fuchs für Wehrheim?",
    subtext: "",
    cards: [
      {
        icon: "📍",
        title: "Kurze Anfahrt",
        text: "Von Rosbach nach Wehrheim in kurzer Zeit – direkter Weg, kein Umweg. Bei einem Notfall sind wir entsprechend schnell bei Ihnen.",
      },
      {
        icon: "💶",
        title: "Klare Kosten",
        text: "Befund, Maßnahme und Preis – alles erklären wir Ihnen vor Beginn der Arbeit. Keine Überraschungen auf der Rechnung.",
      },
      {
        icon: "🎓",
        title: "Langjährige Erfahrung",
        text: "Wehrheim kennen wir aus vielen Einsätzen – alte Hofreiten in Pfaffenwiesbach, gewachsene Wohnlagen im Kernort, tiefe Gärten in Friedrichsthal. Kein Schadenbild, das wir nicht schon kennen. Das spart Zeit und vermeidet Fehlgriffe.",
      },
      {
        icon: "⭐",
        title: "Top-Bewertungen",
        text: "Was Wehrheimer Haushalte über unsere Arbeit sagen, finden Sie auf Google – regelmäßig 5 Sterne. Nicht wegen großer Versprechen, sondern weil wir zuverlässig das tun, was wir ankündigen.",
      },
      {
        icon: "⏱️",
        title: "24/7 erreichbar",
        text: "Kanalstau oder Wassereinbruch – unser Notdienst ist immer besetzt. Wir fahren sofort, ohne lange Rückfragen.",
      },
    ],
  },

  ortsteile: {
    heading: "Alle Ortsteile in Wehrheim",
    subtext: "Wir sind in allen Wehrheimer Ortsteilen schnell erreichbar, wenn ein Abfluss verstopft ist.",
    items: [
      {
        name: "Wehrheim Kernort",
        text: "Im Ortskern oft ältere Leitungsnetze, in denen sich Kalk und Ablagerungen sammeln – wir kennen die typischen Schadensbilder und handeln effizient.",
      },
      {
        name: "Pfaffenwiesbach",
        text: "Ruhige Dorflage mit altem Bestand und alten Hofreiten – wir helfen auch ohne akuten Notfall bei Vorsorge und Inspektion.",
      },
      {
        name: "Friedrichsthal",
        text: "Auch Friedrichsthal liegt in unserem Einsatzgebiet – zuverlässig und schnell, ohne Warteliste.",
      },
      {
        name: "Alle weiteren Bereiche",
        text: "Einfach anrufen – wir helfen in ganz Wehrheim und dem gesamten Hochtaunuskreis.",
      },
    ],
  },

  faq: {
    heading: "Häufige Fragen zur Rohrreinigung in Wehrheim",
    subtext: "",
    items: [
      {
        question: "Was kostet eine Rohrreinigung in Wehrheim?",
        answer:
          "Das hängt vom Aufwand und der Art der Verstopfung ab. Wir nennen Ihnen vor Ort einen klaren Preis, bevor wir anfangen – ohne versteckte Kosten.",
      },
      {
        question: "Wie schnell sind Sie bei mir?",
        answer:
          "Wehrheim liegt nah an unserem Standort Rosbach – wir sind entsprechend zügig bei Ihnen, im Notfall so schnell wie möglich.",
      },
      {
        question: "Darf ich Rohrreiniger aus dem Baumarkt verwenden?",
        answer:
          "Davon raten wir ab. Chemische Reiniger lösen das Problem oft nur kurzfristig, greifen Rohre und Dichtungen an und belasten die Umwelt. Eine mechanische Abflussreinigung ist gründlicher und nachhaltiger.",
      },
      {
        question: "Kommen Sie auch nachts und am Wochenende?",
        answer:
          "Ja. Kein Anrufbeantworter, keine Weiterleitung – direkt ein Fachmann. Auch sonntags und an Feiertagen.",
      },
    ],
  },

  orangeBanner: {
    heading: "Rohrreinigung Wehrheim – Jetzt anfragen!",
    text: "Rufen Sie uns an:",
    phone: "060038276464",
    phoneDisplay: "06003 / 8276464",
    contactLink: "oder nutzen Sie unser Kontaktformular – Notdienst 24/7",
  },

  contact: {
    heading: "Rohrreinigung Wehrheim anfragen",
    formName: "rohrreinigung-wehrheim",
    info: [
      { label: "Telefon", html: '<a href="tel:060038276464">06003 / 8276464</a> · Notdienst 24/7' },
      { label: "E-Mail", html: '<a href="mailto:info@kanal-fuchs.de">info@kanal-fuchs.de</a>' },
      { label: "Adresse", html: "Konrad-Adenauer-Str. 5a, 61191 Rosbach" },
      { label: "Öffnungszeiten", html: "Mo–Do 07:30–17:00 · Fr 07:30–15:00 · Notdienst 24/7" },
    ],
  },
};
