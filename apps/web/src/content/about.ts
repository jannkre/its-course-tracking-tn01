/**
 * Structured German content for the "Über uns" section, transcribed from the
 * live it-schulungen.com subpages. Kept as typed data so the page components in
 * src/pages/about/ stay presentational (see frontend rule: push data out of
 * JSX). Long-form intro prose that appears only once lives inline in its page.
 */

export type Contact = {
  name: string;
  role: string;
  phone: string;
  email: string;
};

export const contacts: Contact[] = [
  {
    name: "Jean-Pierre Kroiss",
    role: "Key Account Management und Vertriebsleiter",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Patrick Mach",
    role: "Portfoliomanagement",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Peter Blum",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Christian Bohdan",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Oguz Cetik",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Sebnem Coskun",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Eray Köz",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Daniel Krautschneider",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Roland Valtenmeier",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Ekaterina Semenova",
    role: "Seminarberater/-in",
    phone: "0911-65008-222",
    email: "info@it-schulungen.com",
  },
  {
    name: "Martina Faust",
    role: "Trainer- und Portfoliomanagement",
    phone: "0911-65008-222",
    email: "info@newelements.de",
  },
  {
    name: "Manuela Bachmeier",
    role: "Trainer-Management",
    phone: "0911-65008-222",
    email: "TrainerService@it-schulungen.com",
  },
];

export type PartnerStatement = {
  partner: string;
  author: string;
  authorRole: string;
  quote: string[];
};

export const partnerStatements: PartnerStatement[] = [
  {
    partner: "ISC2",
    author: "Marc Barfoot",
    authorRole: "Manager, Commercial Partners",
    quote: [
      "I would like to welcome IT-Schulungen.com an ISC2 Official Training Partner. As a member of the ISC2 Official Training Partner program IT-Shulungen GmbH will be able to blend their experience and expertise in high quality training delivery with the industry recognised, globally respected ISC2 certifications including CISSP, CCSP, and SSCP. Our collaboration will ensure that IT – Schulungen GmbH are at the forefront of Cyber Security Certification education delivering high quality, up to date, certification training across the ISC2 portfolio. We are looking forward to seeing our partnership grow.",
    ],
  },
  {
    partner: "OffSec",
    author: "Eva Pleger",
    authorRole: "Regional Lead DACH, EE und Baltics",
    quote: [
      "Bei OffSec steht eine Haltung im Mittelpunkt: Try Harder. Unsere Trainings fordern Lernende heraus, Grenzen zu verschieben, Resilienz aufzubauen und Probleme so lange zu durchdringen, bis sie gelöst sind – genau die Mentalität, die moderne Cybersecurity verlangt. Gemeinsam mit IT-Schulungen.com entwickeln wir Professionals und Teams zu echten Critical Thinkers, die auch im Zeitalter von KI-gestützten Angriffen komplexe Situationen analysieren, hinterfragen und entschlossen handeln können. Diese Partnerschaft verbindet praxisnahes Hands-on-Learning, international anerkannte Zertifizierungen und die Motivation, kontinuierlich besser zu werden – damit Organisationen nicht nur reagieren, sondern Cybersecurity aktiv gestalten. Wir freuen uns sehr über diese Partnerschaft!",
    ],
  },
  {
    partner: "Linux Professional Institute",
    author: "Reiner Brandt",
    authorRole: "CEO Linux Professional Institute Central Europe",
    quote: [
      "IT-Schulungen.com ist dem Linux Professional Institute (LPI) seit Jahren ein verlässlicher Partner. Als LPI Approved Training Partner mit Platin Status ist das Education Center ein wichtiger Baustein in der Qualifizierung von IT-Talenten für Linux und Open-Source Themen im deutschsprachigen Raum. IT-Schulungen.com zeichnet sich dabei durch eine hohe Expertise, innovative Trainingsmethoden und ein großes Verantwortungsbewusstsein gegenüber seinen Schulungsteilnehmern aus.",
    ],
  },
  {
    partner: "EC-Council",
    author: "Philip Blake",
    authorRole: "European Director EC-Council",
    quote: [
      "As an EC-Council Accredited Training Center (ATC), IT-Schulungen.com have the ability to offer the full suite of EC-Council courses to their clients. The classroom style training offered by IT-Schulungen.com is the premium format of training which utilises official courseware, labs and exam vouchers all delivered by a highly qualified instructor to ensure that the Knowledge, Skills and Abilities detailed in the course are transferred to their delegates.",
      "Through this style of training IT-Schulungen.com is upskilling both the new and existing cyber security professionals in Germany to ensure that they are prepared to combat the cyber threats that have become so prevalent globally.",
    ],
  },
  {
    partner: "CompTIA Germany GmbH",
    author: "Christina Allmeroth",
    authorRole:
      "Senior Manager, Business Development Eastern and Central Europe",
    quote: [
      "Ich freue mich sehr, dass ich die New Elements GmbH im Namen von CompTIA herzlich im weltweiten CompTIA Partnernetzwerk begrüßen darf. Wir freuen uns auf die Zusammenarbeit und sehen spannenden Trainings- und Zertifizierungsprojekten entgegen.",
    ],
  },
  {
    partner: "The Linux Foundation",
    author: "Klaus Behrla",
    authorRole: "Business Development Director - Training, EMEAR Region",
    quote: [
      "Wir freuen uns sehr, IT-Schulungen.com als erstes deutsches Unternehmen in unserem Authorized Training Partner Programm begrüßen zu dürfen”, sagt Klaus Behrla, Business Development Director EMEAR für Training bei der Linux Foundation. Mit dieser Partnerschaft mit einem der führenden Schulungshäuser rund um IT und IT-Management setzen wir einen wichtigen Grundstein für den Ausbau unseres Trainingsprogramms innerhalb Deutschlands.",
    ],
  },
  {
    partner: "Microsoft Deutschland GmbH",
    author: "Alexandra von Wilcken",
    authorRole: "Bis 2018 Partnermanagerin Sales Executive Cloud Learning",
    quote: [
      "Als Microsoft Learning Partner bietet IT-Schulungen.com eine Vielzahl von Trainings- und Zertifizierungslösungen rund um Microsoft-Technologien an. Hierbei geht es nicht nur um traditionelle Präsenztrainings, sondern auch um innovative Lernformate wie beispielsweise begleitende Webcasts oder äußerst flexible Angebote basierend auf den neuen MOC On-Demand-Materialien (Microsoft Official Courseware).",
      "IT-Schulungen.com ist hier ein langjähriger und erfahrener Microsoft Learning Partner, der neben innovativen Lernlösungen natürlich auch erfahrene, zertifizierte Trainer anbietet und unsere hohen Anforderungen an Ausstattung und Lernumgebung erfüllt.",
    ],
  },
  {
    partner: "Alibaba Cloud",
    author: "Toni Chen",
    authorRole: "GM of Alibaba Cloud Dach & CEE Region",
    quote: [
      "We are pleased to welcome IT-Schulungen.com, our first European certified training center for Alibaba cloud training. With IT-Schulungen.com we have a reliable partner at our side who competently represents our training offer in cloud technologies.",
      "Wir freuen uns, mit IT-Schulungen.com unser erstes in Europa zertifiziertes Schulungszentrum für Alibaba-Cloud Trainings zu begrüßen. Mit IT-Schulungen.com haben wir einen verlässlichen Partner an unserer Seite, der unser Schulungsangebot in Cloud-Technologien kompetent repräsentiert.",
    ],
  },
  {
    partner: "Big Data Lab e.V.",
    author: "Atasoy Altinci",
    authorRole:
      "Geschäftsführer New Elements GmbH, Stellvertretender Vorsitzender des Big Data Lab e.V.",
    quote: [
      "Big Data Lab e.V. - Im Sommer 2014 haben wir gemeinsam mit Hochschulen und weiteren Partnern den Big Data Lab e.V. gegründet. Ziel des Vereins ist es, die wesentlichen Fragen und Themen rund um Big Data und Digitalisierung in den Fokus zu rücken. Mit Events, Workshops, Seminaren und Treffen fördert der Verein die Vernetzung der Big Data Anwender aus Forschung und Industrie und aller Branchen. Parallel dazu entwickelte IT-Schulungen.com ein umfassendes und innovatives Seminarportfolio zu Big Data, Digitalisierung, Künstliche Intelligenz (KI) sowie Deep und Machine Learning.",
    ],
  },
];

export type Hotel = {
  name: string;
  address: string[];
  distance: string;
  description?: string;
  price?: string;
  note?: string;
  phone?: string;
  email?: string;
  web?: string;
};

export const featuredHotels: Hotel[] = [
  {
    name: "Hotel Cristal",
    address: ["Willibaldstr. 7", "90491 Nürnberg"],
    phone: "0911 95119-0",
    email: "home@hotelcristal.de",
    web: "www.hotelcristal.de",
    distance: "ca. 3 km",
    description:
      "Das Hotel Cristal liegt im Nordosten von Nürnberg zwischen dem Stadtzentrum, dem Flughafen und der Autobahn A3. Das Hotel bietet kostenloses WLAN, ein tägliches Frühstücksbuffet und eine Sauna. Das Hotel Cristal liegt nur 250 Meter vom U-Bahnhof Nordostbahnhof entfernt, der direkte Verbindungen zum Nürnberger Hauptbahnhof und zum Flughafen Nürnberg bietet.",
    price: "Einzelzimmer erhalten sie schon ab 69,- Euro.",
    note: "Bei Buchung beziehen Sie sich bitte auf die New Elements GmbH.",
  },
  {
    name: "Hotel Alpha",
    address: ["Ziegelsteinstraße 197", "90411 Nürnberg, Deutschland"],
    phone: "0911/95 24 50",
    email: "info@hotel-alpha.de",
    web: "www.hotel-alpha.de",
    distance: "1,56 km",
    description:
      "Dieses familiengeführte Hotel liegt im ruhigen Stadtteil Ziegelstein und bietet kostenfreies WLAN. Das Hotel Alpha liegt 300 Meter vom U-Bahnhof Ziegelstein entfernt. Die Autobahn A3 erreichen sie innerhalb von 5 Minuten. Von der U-Bahnstation Ziegelstein erreichen Sie den Flughafen innerhalb von 5 Minuten sowie den Hauptbahnhof in ca. 10 Minuten.",
    price: "Einzelzimmer erhalten sie schon ab 69,- Euro.",
    note: "Bei Buchung beziehen Sie sich bitte auf die New Elements GmbH.",
  },
  {
    name: "Premier Inn Nürnberg City Nordost",
    address: ["Leipziger Platz 22", "90491 Nürnberg"],
    phone: "0911 / 881 990 25",
    email: "nuernberg.citynordost@whitbread.com",
    web: "Premier Inn Nürnberg",
    distance: "2,43 km",
  },
];

export const nearbyHotels: Hotel[] = [
  {
    name: "Hotel Klughardt",
    address: ["Tauroggenstraße 40", "90491 Nürnberg, Deutschland"],
    distance: "3,26 km",
  },
  {
    name: "Mövenpick Hotel Nürnberg-Airport",
    address: ["Flughafenstraße 100", "90411 Nürnberg"],
    distance: "3,44 km",
  },
  {
    name: "Hotel Drei Linden",
    address: ["Äußere Sulzbacher Str. 1 - 3", "90489 Nürnberg"],
    distance: "3,63 km",
  },
  {
    name: "Park Hotel - das Hotel im Grünen",
    address: ["Brandstraße 64", "90482 Nürnberg"],
    distance: "3,82 km",
  },
  {
    name: "Hotel Am Park",
    address: ["Am Stadtpark 5", "90409 Nürnberg"],
    distance: "3,97 km",
  },
  {
    name: "Design-Hotel Vosteen im Stile der 50er und 60er Jahre",
    address: ["Lindenaststraße 12", "90409 Nürnberg"],
    distance: "4,32 km",
  },
  {
    name: "Flair Hotel Landgasthof Gelber Löwe",
    address: ["Hauptstraße 42", "90562 Heroldsberg"],
    phone: "+49 911 95 65 80",
    email: "info[at]gelber-loewe.de",
    web: "www.hotel-gelber-loewe.de",
    distance: "ca. 7 km",
  },
  {
    name: "dasPaul | smart + urban",
    address: ["Kaiserstraße 22", "90403 Nürnberg"],
    phone: "+49 911 227845",
    email: "hello(at)daspaul.com",
    web: "www.hotel-lucas.de",
    price: "Ab 75 Euro",
    distance: "ca 8 km",
  },
];

export const hotelLocationCities: string[] = [
  "Aachen",
  "Bamberg",
  "CH-Basel",
  "Berlin",
  "Bremen",
  "Dresden",
  "Dortmund",
  "Düsseldorf",
  "Erfurt",
  "Essen",
  "Frankfurt am Main",
  "Hamburg",
  "Hannover",
  "Heidelberg",
  "Koblenz",
  "Köln",
  "Leipzig",
  "München",
  "Münster",
  "Nürnberg",
  "Paderborn",
  "Potsdam",
  "Prag",
  "Regensburg",
  "Saarbrücken",
  "Siegen",
  "Stuttgart",
  "A-Wien",
  "CH-Zürich",
];

export type TrainerBenefit = {
  title: string;
  body: string;
};

export const trainerBenefits: TrainerBenefit[] = [
  {
    title: "Marktstellung & Reputation",
    body: "IT-Schulungen.com ist bundesweit eine renommierte Adresse für Wissensvermittlung bei Unternehmen und Behörden. Unsere konsequente Qualitätsorientierung und ein innovatives Themenspektrum sichern uns einen exzellenten Ruf bei Entscheidern aus Management, Business, Human Ressources und IT. Profitieren Sie von unserer Reputation und helfen Sie mit, diese in die Zukunft zu tragen.",
  },
  {
    title: "Langfristige Zusammenarbeit",
    body: "Als Stammtrainer erfüllen Sie unsere Qualitätsstandards und führen kompetent erfolgreiche Seminare durch. Im Gegenzug sind wir bestrebt, Ihre Auslastung sicherzustellen und Ihnen damit Planungssicherheit zu bieten. Hierfür erstellen wir gemeinsam Pläne zur Vermarktung und für Ihre eigene Weiterbildung. Eine kontinuierliche Zusammenarbeit und eine gemeinsame Entwicklung liegen uns am Herzen.",
  },
  {
    title: "Persönlicher Ansprechpartner",
    body: "Für alle Fragen und Wünsche steht Ihnen Ihr Ansprechpartner persönlich, telefonisch oder per E-Mail zur Verfügung. Unsere erfahrenen IT-Mitarbeiter unterstützen Sie mit Rat und Tat bei der Vorbereitung der Schulungsumgebung, so wird z.B. Software für die Trainings zentral ausgerollt.",
  },
  {
    title: "Stammtrainer Status",
    body: "Die Anforderungen für das Onboarding, die wir an alle Trainer stellen, sind die Basis für unsere konsequente Qualitätsorientierung. Unsere Qualitätsprüfung ist anspruchsvoll, sichert aber den Standard der Seminare und Schulungen für jeden Trainer.",
  },
];

export const jobOpenings: string[] = [
  "Netzwerk-Spezialist / Fachinformatiker für Systemintegration (m/w/d) für IT-Schulungsumgebungen",
  "Ausbildung zum Kaufmann (m/w/d) für Dialogmarketing - Nürnberg",
  "Mitarbeiter Kaufmännische Kundenbetreuung und Seminarorganisation (m/w/d)",
  "Senior Manager SEO - (m/w/d) in Nürnberg in Festanstellung",
  "Teamleiter Vertrieb IT-Training (m/w/d) - Nürnberg",
  "Online-Marketing (m/w/d) in Nürnberg in Festanstellung",
  "Ausbildung Fachinformatiker Systemintegration (m/w/d) mit Option auf ein Vorpraktikum - Nürnberg",
];

export type NewsItem = {
  title: string;
  body: string;
};

export const newsItems: NewsItem[] = [
  {
    title: "Jay Bavisi, Founder and CEO of EC-Council: Strategischer Austausch",
    body: "März 2026, Frankfurt a. M.: Jay Bavisi, Founder and CEO of EC-Council, traf sich in Frankfurt mit Jean-Pierre Kroiss, Leiter des Schulungszentrums von www.IT-Schulungen.com, und Jens Gilges, vielfach zertifiziertem Cybersecurity-Trainer und Experten, zu einem strategischen Austausch.",
  },
  {
    title: "Neue Seminarkategorie: Offsec Schulungen bei IT-Schulungen.com",
    body: "IT-Security gehört zu den zentralen Herausforderungen der digitalen Transformation. Angriffe auf Unternehmensnetzwerke, kritische Infrastrukturen und Cloud-Umgebungen gehören leider fast schon zum unternehmerischen Alltag – und sie nehmen quantitativ an Häufigkeit als auch qualitativ an Raffinesse zu. Um IT-Fachkräfte auf diese Bedrohungen vorzubereiten, erweitert IT-Schulungen.com sein Bildungsangebot um die neue Seminarkategorie „Offsec Schulung“. Diese Trainings vermitteln praxisnahes Wissen über Offensive Security und Penetration Testing – ein wesentlicher Baustein moderner Sicherheitsstrategien.",
  },
  {
    title: "IT‑Schulungen.com ist neuer akkreditierter iSAQB®‑Trainingspartner",
    body: "IT‑Schulungen.com, einer der führenden Weiterbildungsanbieter für IT und Management im deutschsprachigen Raum, erweitert sein Portfolio um ein weiteres strategisches Kernthema: Als frisch akkreditierter Trainingspartner des International Software Architecture Qualification Board (iSAQB®) bietet das Unternehmen ab sofort das komplette Ausbildungs‑ und Zertifizierungsprogramm zum Certified Professional for Software Architecture (CPSA) an – vom Foundation Level bis zu mehreren Advanced‑Modulen. Damit ergänzt IT‑Schulungen.com seine bestehenden Schwerpunkte in den Bereichen Cloud, DevOps, Cyber‑Security, Künstliche Intelligenz und Data Engineering um ein verbindendes Architektur‑Framework, das moderne IT‑Landschaften erst tragfähig macht.",
  },
  {
    title:
      "Microsoft AI Skills Fest 2025! KickOff Celebration + 50 Tage Lernen",
    body: "Begleiten Sie uns auf eine inspirierende KI Reise beim AI Skills Fest von Microsoft. Microsoft feiert 50-jähriges Bestehen und dazu erwarten uns maßgeschneiderte Inhalte rund um künstliche Intelligenz – egal ob IT-Professional oder Business-Anwender. Verpassen Sie nicht das kostenlose KickOff am 08. April 2025 und die Möglichkeit an einem GUINNESS WORLD RECORDS™ Titel teilzunehmen.",
  },
  {
    title: "Microsoft AI Skills Fest: Save the date! 08. April 2025",
    body: "Wir sind dabei – und du? Wir nehmen am Microsoft AI Skills Fest teil – über 50 Tage voller AI-Entdeckungen, Lernen und Innovation! Los geht’s am 8. April mit der großen Kickoff Celebration. Von Hackathons über Live-Trainings bis hin zu Selbstlern-Tutorials und den exklusiven Microsoft Learn Challenges – das Event läuft bis zum 28. Mai 2025. Die perfekte Gelegenheit, deine AI-Skills auf das nächste Level zu bringen!",
  },
  {
    title: "KOMPASS Programm – Förderung für Solo-Selbstständige",
    body: "Das KOMPASS-Programm bietet Solo-Selbstständigen in Deutschland eine einzigartige Unterstützung: Gefördert werden 90 % der Nettokosten für ausgewählte Weiterbildungsmaßnahmen. Ziel ist es, Ihre Selbstständigkeit zu stärken, zukunftsfähig zu machen und Sie optimal auf die Anforderungen des Marktes vorzubereiten.",
  },
  {
    title:
      "IT-Schulungen.com gewinnt den renommierten „2024 EC-Council ATC of the Year Award“!",
    body: "IT-Schulungen.com erhält höchste EC-Council-Auszeichnung! 2024 wurde IT-Schulungen.com als „ATC of the Year“ ausgezeichnet – nach dem „Circle of Excellence Award“ 2023. Ein Meilenstein für Exzellenz in der Cybersecurity-Ausbildung!",
  },
  {
    title:
      "IT-Schulungen.com erweitert sein IT-Sicherheitsportfolio – Offizieller Trainingspartner von ISC2",
    body: "Die neue Partnerschaft mit ISC2 erweitert unser bereits umfangreiches Angebot an IT-Sicherheitskursen entscheidend. Zu unseren bisherigen Schulungen und Zertifizierungen zu IT-Security, die von BSI über CompTIA und EC-Council bis hin zu führenden Technologieanbietern wie Microsoft und AWS reichen, kommen nun auch die global anerkannten Cybersecurity-Schulungen von ISC2 hinzu.",
  },
  {
    title:
      "IT-Schulungen.com im EC-Council ATC Circle of Excellence Award in Europa für 2023",
    body: "IT-Schulungen.com wurde 2023 in den EC-Council ATC Circle of Excellence Award aufgenommen. Diese Anerkennung reflektiert die Position des Unternehmens in der Bereitstellung von qualitativ hochwertigen Trainings- und Zertifizierungsprogrammen im Bereich IT-Sicherheit und Cybersecurity.",
  },
  {
    title: "IT-Schulungen.com erhält Deutschen Bildungs-Award 2023/2024",
    body: "IT-Schulungen.com hat den Deutschen Bildungs-Award 2023/2024 für seine herausragenden IT-Weiterbildungsangebote gewonnen. Diese Auszeichnung bestätigt die führende Position von IT-Schulungen.com in der IT-Bildungsbranche in Deutschland und spiegelt die hohe Wertschätzung und Kundenzufriedenheit wider, die das Unternehmen genießt.",
  },
];

export type BlogPost = {
  title: string;
  excerpt: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "Wie setze ich Human-in-the-Loop-Prozesse für KI-Anwendungen um?",
    excerpt:
      "Human-in-the-Loop KI bedeutet, dass KI-Systeme nicht vollständig autonom entscheiden, sondern menschliche Prüfung, Freigabe oder Korrektur gezielt in den Prozess integrieren. Für Enterprise-Umgebungen und das Behördenumfeld ist dieser Ansatz zentral, wenn Entscheidungen nachvollziehbar, auditierbar, datenschutzkonform und fachlich belastbar sein müssen.",
  },
  {
    title:
      "Wie führe ich Domain-driven Design in komplexen Unternehmensanwendungen ein?",
    excerpt:
      "Wer Domain-driven Design einführen möchte, braucht mehr als neue Klassenmodelle. Entscheidend sind ein gemeinsames Fachverständnis, klare fachliche Grenzen, passende Architekturentscheidungen und ein realistischer Umsetzungspfad für Enterprise-Umgebungen, Behördenumfelder und gewachsene Systemlandschaften.",
  },
  {
    title: "Wie kombiniere ich VMware, Kubernetes und Cloud-Services sinnvoll?",
    excerpt:
      "Die VMware Kubernetes Cloud Architektur beschreibt einen hybriden Ansatz, bei dem bestehende VMware-Infrastrukturen, Kubernetes-Plattformen und Public-Cloud-Services gezielt zusammenspielen. Ziel ist nicht, alles sofort in die Cloud zu verlagern, sondern Workloads, Daten, Security und Betrieb so zu strukturieren, dass Enterprise-Umgebungen und Behördenumfelder schrittweise modernisiert werden können.",
  },
  {
    title:
      "Wie baue ich ein Audit-fähiges Logging für Anwendungen und Plattformen?",
    excerpt:
      "Ein audit-fähiges Logging schafft nachvollziehbare, manipulationsgeschützte und auswertbare Protokolle für Anwendungen, Plattformen und IT-Prozesse. Es unterstützt Revision, Security, Datenschutz, Incident Response und Betrieb, ohne produktive Systeme unnötig zu verlangsamen. Entscheidend sind eine klare Architektur, ein passender Technologie-Stack und verbindliche Governance-Regeln.",
  },
  {
    title:
      "Qualifikation von Fachbereiche für den sicheren Umgang mit generativer KI",
    excerpt:
      "Generative KI ist in Fachbereichen angekommen: Texte, Analysen, Zusammenfassungen, Code, Konzepte und Entscheidungsunterlagen entstehen heute mit KI-Unterstützung. Damit steigt der Nutzen, aber auch das Risiko durch Datenabfluss, Halluzinationen, Urheberrechtsfragen, Schatten-IT und fehlende Nachvollziehbarkeit. KI-Kompetenz für Fachbereiche bedeutet, Mitarbeitende so zu qualifizieren, dass sie generative KI produktiv, sicher und governance-konform einsetzen.",
  },
  {
    title:
      "Welche Kompetenzen braucht ein Team für KI-Agenten und Automatisierung?",
    excerpt:
      "KI-Agenten und Automatisierung verändern, wie IT-Prozesse, Fachverfahren und digitale Services entwickelt und betrieben werden. Entscheidend ist nicht nur das passende Tool, sondern ein Team, das Architektur, Softwareentwicklung, Daten, Security, Betrieb und Governance zusammenführen kann. Gerade in Enterprise-Umgebungen und im Behördenumfeld entsteht Mehrwert erst, wenn technische Umsetzung und organisatorische Verantwortung sauber zusammenspielen.",
  },
  {
    title:
      "Softwarequalität verbessern: Von technischen Schulden zu messbarer Wartbarkeit",
    excerpt:
      "Messbare Wartbarkeit macht Softwarequalität steuerbar: Teams erkennen technische Schulden nicht nur subjektiv, sondern bewerten Code, Architektur und Betrieb anhand nachvollziehbarer Kennzahlen. Für Enterprise-Umgebungen und Behördenumfelder entsteht so ein belastbarer Weg von punktuellen Refactorings zu dauerhaft beherrschbarer Softwareentwicklung.",
  },
  {
    title:
      "Kundenservice modernisieren: Von E-Mail-Flut zu KI-gestütztem Ticket-Routing",
    excerpt:
      "Ein moderner Kundenservice muss E-Mail-Fluten, Portaleingänge, Chatverläufe und interne Anfragen schneller strukturieren, priorisieren und an die richtigen Teams übergeben. KI-gestütztes Ticket-Routing hilft, Anliegen automatisch zu klassifizieren, Zuständigkeiten vorzuschlagen und Serviceprozesse messbar zu entlasten – ohne menschliche Kontrolle vollständig zu ersetzen.",
  },
  {
    title:
      "Vault, SOPS oder Cloud Secrets Manager: Wie verwalte ich Secrets sicher?",
    excerpt:
      "Secrets Management entscheidet darüber, ob Anwendungen, Plattformen und Automatisierung sicher betrieben werden können. Wer API-Keys, Passwörter, Zertifikate oder Tokens in Git, CI/CD-Variablen oder Kubernetes-Secrets unkontrolliert verteilt, erhöht das Risiko von Datenabfluss und Compliance-Verstößen. Die zentrale Frage lautet: Welche Architektur eignet sich, um Secrets sicher zu verwalten – Vault, SOPS, Cloud Secrets Manager oder eine Kombination?",
  },
  {
    title:
      "Wie entwickle ich ein Sicherheitskonzept für KI- und Datenplattformen?",
    excerpt:
      "Ein Sicherheitskonzept für KI- und Datenplattformen verbindet Datenschutz, Plattform-Security, Modell-Governance und sicheren Betrieb. Gerade in Enterprise-Umgebungen und im Behördenumfeld reicht klassische Infrastrukturabsicherung nicht aus: Datenpipelines, Modelle, APIs, Prompt-Flows, Vektorindizes und Cloud-/On-Premises-Komponenten müssen gemeinsam betrachtet werden.",
  },
];

export type AccountFeature = {
  title: string;
  body: string;
  link?: string;
};

export const accountFeatures: AccountFeature[] = [
  {
    title: "Termin-Radar: Früher informiert",
    body: "Mit dem IT-Schulungen.com „Termin-Radar“ werden Sie automatisch informiert, wenn zu Ihrem ausgewählten Wunschseminar neue Termine stattfinden oder neue Anmeldungen vorliegen. So sind Sie stets auf dem Laufenden, können besser planen und sich freie Plätze frühzeitig sichern!",
    link: "So funktioniert das Termin-Radar",
  },
  {
    title: "Digitale Zertifikate und Open Badges",
    body: "Für ihre besuchten Seminare erhalten Sie als Dokumentation Ihres persönlichen Lernerfolges neben einem Zertifikat in Papierform auch digitale Zertifikate: als PDF zum Download und nun auch sogenannte „Open Badges“ (auch rückwirkend über Ihren Account anzufordern). Zeigen Sie Kompetenz!",
    link: "Mehr über die digitalen Zertifikate und Open Badges",
  },
  {
    title: "Statusanzeige Ihrer Seminaranfrage",
    body: "Für Ihr angefragtes Seminare (oder für mehrere Seminare) sehen Sie den jeweils aktuellen Status: ob in Bearbeitung, in Beauftragung oder in der Angebotsphase.",
  },
  {
    title: "Ihr Merkzettel",
    body: "Interessante Seminare können Sie auf Ihrem Merkzettel speichern. So haben Sie alle Seminarthemen stets übersichtlich aufgelistet und sparen sich die erneute Suche beim nächsten Besuch auf unserer Website. Von Ihrem Merkzettel aus können Sie eine (unverbindliche) Seminaranfrage bequem durchführen.",
  },
  {
    title: "Ihr persönlicher Ansprechpartner",
    body: "Ihnen steht ein persönlicher Seminarberater zur Verfügung, der sich zentral um Ihre Bedürfnisse kümmert.",
  },
  {
    title: "Seminar-Vergleichsrechner",
    body: "Mit dem Online-Vergleichsrechner können Sie verschiedene Seminarformen und deren Kosten vergleichen: Sie sehen, ab welcher Teilnehmeranzahl sich die Vorteile einer Inhouse- oder Firmenschulung gegenüber einem Öffentlichen Seminar rechnen.",
  },
];

export type PrincipleSection = {
  title: string;
  body: string;
  listLead?: string;
  list?: string[];
};

export const principleSections: PrincipleSection[] = [
  {
    title: "Bildung ist unser Auftrag",
    body: "Wir streben danach, mit stets aktuellen und anspruchsvollen Bildungsleistungen einen in die Praxis wirkenden nachhaltigen Beitrag zur berufsorientierten Weiterbildung unserer Kunden zu leisten. Zu unserem Ziel gehört die Unterstützung unseres SGB-Kundenkreises beim Eintritt in den Arbeitsmarkt. Die Schwerpunkte unseres Angebotes liegen hierbei in Bildungsangeboten in der Informationstechnologie.",
  },
  {
    title: "Arbeit für unsere Kunden",
    body: "Unser Ansehen und Vertrauen in der Öffentlichkeit werden maßgeblich durch partnerschaftliche Kundenbeziehungen, glaubwürdige Kommunikation und wettbewerbsfähige Preise geprägt. Die Zufriedenheit der Kunden mit unseren Dienstleistungen ist entscheidend für die Wettbewerbsfähigkeit der New Elements GmbH. Unser Handeln wird vom Grundsatz der Wirtschaftlichkeit und effizienten Mittelverwendung geprägt.",
    listLead: "Kunden und Partner sind für uns",
    list: [
      "die Teilnehmer mit ihrem Anspruch auf eine sorgfältige Beratung, Unterstützung und qualifizierte Durchführung der Schulungsmaßnahmen",
      "die Unternehmen, die Auftraggeber von betrieblichen Bildungsmaßnahmen sind",
      "die Mitarbeiter der Auftraggeber, die neben der Schulungsqualität besonderen Wert auf die Erfüllung des Bedarfs unseres Lehrgangsangebotes legen",
      "Mitarbeiter von Behörden und Institutionen, die Projekte und Teilnehmer finanzieren",
      "Kooperationspartner, Partner aus der Wirtschaft, sowie alle Akteure auf dem Arbeitsmarkt wie die Fallberater der Arbeitsagentur und des JobCenters",
      "die Lieferanten",
      "die Mitarbeiter und freiberuflichen Trainer",
    ],
  },
  {
    title: "Aktuell, innovativ und praxisorientiert",
    body: "Wir entwickeln unser Leistungsangebot kontinuierlich weiter, greifen Entwicklungen des Marktes frühzeitig auf und setzen Maßstäbe im Bildungsbereich. Unser Angebot richten wir am Bedarf der Praxis aus. Um unseren Ansprüchen an die Qualität und Aktualität unserer Arbeit gerecht zu werden, pflegen wir enge Verbindungen zur Praxis. Wir sind dazu in regelmäßigen Kontakt mit Unternehmen, Behörden, Öffentliche Unternehmen, Hochschulen sowie andere Bildungseinrichtungen und sind (Learning-) Partner von IT-Technologieherstellern und Verbänden.",
  },
  {
    title: "Hohe Qualitätsstandards und ständige Verbesserung",
    body: "Wir sehen uns verpflichtet, unsere Bildungsmaßnahmen auf einem hohen fachlichen und pädagogischen Niveau durchzuführen. Mit Hilfe eines prozessorientierten Qualitätsmanagementsystems bemühen wir uns um ständige Verbesserung unserer Prozesse und Bildungsangebote.",
  },
  {
    title: "Trainer als geschätzte Partner",
    body: "Wir sehen unsere internen und externen Trainer als Partner, die einen großen Beitrag zur praktischen Umsetzung unserer bildungsrelevanten und fachlichen Konzepte leisten. Mit ihnen arbeiten wir vertrauensvoll zusammen.",
  },
  {
    title: "Atmosphäre für Lernerfolg",
    body: "Wir unterstützen den Lernerfolg unserer Teilnehmer, indem wir für eine anregende und freundliche Lernatmosphäre sorgen, zeitgemäße Lehr- und Lernmethoden anwenden sowie moderne Räumlichkeiten und Ausstattungen zur Verfügung stellen.",
  },
  {
    title: "Teamgeist und Zusammenarbeit",
    body: "Die New Elements GmbH legt großen Wert auf zufriedene und engagierte Mitarbeiter zur Schaffung eines wechselseitig konstruktiven Arbeitsverhältnisses. Sie werden mit hoher Verantwortung ausgestattet, aktiv in Entscheidungsprozesse eingebunden, zur aktiven Mitarbeit motiviert und in ihrem beruflichen Fortkommen gefördert. Gemeinsam setzen wir uns mit aller Kraft für die gemeinsamen Ziele ein.",
  },
];
