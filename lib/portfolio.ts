/**
 * Tierop Digital portfolio.
 *
 * status:
 *  - "live"     → a real, launched client website.
 *  - "playable" → our own product that people can play today.
 *  - "soon"     → our own game, uploaded to VIVERSE and waiting for its approval.
 *                 Change it to "playable" once the VIVERSE page is public.
 *  - "concept"  → an in-house concept build (design + prototype) that shows
 *                 how we approach a brief. These are clearly labelled on the site.
 *
 * Lifestyle photography is served from Unsplash (free licence, hotlinking allowed).
 * Swap any `photo-…` id below to change an image.
 */

export type PortfolioCategory = "Shopify" | "WordPress" | "Webflow" | "Websites" | "Web apps" | "Games" | "AI & automation" | "Brand & video";
export type PortfolioStatus = "live" | "playable" | "soon" | "building" | "concept";
/**
 * `frame`: "site" = real website screenshot (laptop layout in `src`, phone layout in `mobile`),
 * "game" = real gameplay frame. Both are shown whole on a designed stage, never cropped.
 */
export type PortfolioImage = { src: string; alt: string; srcSet?: string; mobile?: string; mobileSrcSet?: string; frame?: "site" | "game"; host?: string };
export type PortfolioProject = {
  slug: string;
  name: string;
  tagline: string;
  category: PortfolioCategory;
  industry: string;
  location: string;
  year: string;
  status: PortfolioStatus;
  accent: string;
  cover: PortfolioImage;
  gallery: PortfolioImage[];
  /** Device mockup of a real launched website, stored in /public/assets. */
  mockup?: string;
  summary: string;
  challenge: string;
  approach: string;
  highlights: string[];
  services: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
};

/** VIVERSE pages for our games. VIVERSE is the only place to play them; the website never hosts a playable copy. */
export const UMT_SIMULATOR_URL = "https://www.viverse.com/tuGbiMa";
export const UNLIMITED_JOB_URL = "https://www.viverse.com/ZpydXHc";
export const TITAN_BREAK_URL = "https://www.viverse.com/jH6mQS3";
export const SAYA_URL = "https://www.viverse.com/To46K7Z";
export const KARAKORAM_RUSH_URL = "https://www.viverse.com/DKobqup";
export const STORMCROWN_URL = "https://www.viverse.com/ELPVrU3";
export const WEIGHTLESS_KING_URL = "https://www.viverse.com/wRGj6TU";
export const CHIPKALI_URL = "https://www.viverse.com/9FpEg2a";
export const PREY_NO_MORE_URL = "https://www.viverse.com/xrvrYCp";
export const MASJID_NABAWI_URL = "https://www.viverse.com/swx3UBD";

const photo = (id: string, alt: string): PortfolioImage => ({ src: `https://images.unsplash.com/${id}`, alt });
/** Real frame from UMT Life gameplay footage. */
const game = (name: string, alt: string): PortfolioImage => ({ src: `/assets/game/umt-life-${name}-1600.webp`, alt, frame: "game" });
/** Cover or gallery picture served from the game's own VIVERSE page (1920 x 1080). */
const viverse = (id: string, alt: string): PortfolioImage => ({ src: `https://world-assets.viverse.com/assets/${id}`, alt, frame: "game" });
/** Real HD screenshots of a live project's home page (laptop and phone layouts), captured by scripts/capture-screens.mjs. */
const screen = (slug: string, host: string, alt: string, { phone = true } = {}): PortfolioImage => {
  const base = `/assets/screens/${slug}`;
  return {
    frame: "site", host,
    src: `${base}-desktop-1440.webp`, srcSet: `${base}-desktop-1440.webp 1440w, ${base}-desktop-2880.webp 2880w`,
    ...(phone ? { mobile: `${base}-mobile-1170.webp`, mobileSrcSet: `${base}-mobile-585.webp 585w, ${base}-mobile-1170.webp 1170w` } : {}), alt,
  };
};
/** Sized, compressed Unsplash URL. Local assets pass through unchanged. */
export function imageUrl(src: string, width = 1200) {
  return src.startsWith("https://images.unsplash.com/") ? `${src}?auto=format&fit=crop&w=${width}&q=78` : src;
}
export function imageSrcSet(src: string, widths = [640, 1000, 1600]) {
  const local = src.match(/^(\/assets\/game\/.+)-(1600)\.webp$/);
  if (local) { const small = Number(local[2]) / 2; return `${local[1]}-${small}.webp ${small}w, ${src} ${local[2]}w`; }
  return src.startsWith("https://images.unsplash.com/") ? widths.map(width => `${imageUrl(src, width)} ${width}w`).join(", ") : undefined;
}

export const portfolioCategories = ["All work", "Shopify", "WordPress", "Webflow", "Websites", "Web apps", "Games", "AI & automation", "Brand & video"] as const;
export type PortfolioFilter = typeof portfolioCategories[number];

export const statusLabel: Record<PortfolioStatus, string> = { live: "Live website", playable: "Playable now", soon: "Coming soon", building: "In development", concept: "Concept build" };

/** Every project written up, concept builds included. Only `portfolio` (below) is shown on the site. */
const allProjects: PortfolioProject[] = [
  {
    slug: "umt-life-campus-simulator", name: "UMT Life: Campus Simulator", tagline: "An entire university campus, rebuilt as a game you can walk through.",
    category: "Games", industry: "Education & gaming", location: "Lahore, Pakistan", year: "2026", status: "playable", accent: "#00e5d0",
    cover: game("campus-v2", "UMT Life gameplay: a student with a UMT backpack looking at the Main Academic Block from the lawn"),
    gallery: [
      game("aerial-v2", "UMT Life gameplay: the Main Academic Block and the covered walkway seen from the drone camera"),
      game("mosque-v2", "UMT Life gameplay: the campus mosque, the tower and the main road seen from the drone camera"),
    ],    summary: "Our own 3D game of the UMT campus in Lahore. Anyone can play it free in the browser on VIVERSE.",
    challenge: "Students and applicants could only see the campus in photos and brochures.",
    approach: "We rebuilt the campus in 3D with Godot and published a free web version on VIVERSE, plus a Windows version with online play.",
    highlights: ["Explorable 3D recreation of the UMT campus", "Browser edition published on HTC VIVERSE", "Windows build with online multiplayer", "Built in public as a daily video series"],
    services: ["Game design", "3D environment", "Gameplay programming", "Web publishing"], stack: ["Godot", "GDScript", "VIVERSE", "Blender"],
    url: UMT_SIMULATOR_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "the-weightless-king", name: "The Weightless King", tagline: "Play the villain. Gravity obeys you.",
    category: "Games", industry: "Open world gaming", location: "", year: "2026", status: "playable", accent: "#f09a5a",
    cover: { src: "/assets/game/weightless-king-cover-1600.webp", alt: "The Weightless King cover: Orin Vale floating above a city street in glowing armour beside a black hole", frame: "game" },
    gallery: [
      { src: "/assets/game/weightless-king-street-1600.webp", alt: "The Weightless King gameplay: Orin Vale walking away from an explosion while cars fly behind him", frame: "game" },
      { src: "/assets/game/weightless-king-collapse-1600.webp", alt: "The Weightless King gameplay: a brick tower leaning over and falling behind the park", frame: "game" },
      { src: "/assets/game/weightless-king-night-1600.webp", alt: "The Weightless King gameplay: cars lifted into the air on a rainy night street", frame: "game" },
    ],
    summary: "Our own open city villain game for PC, phone and VR. Fly over Port Meridian, throw cars, open black holes and bring towers down.",
    challenge: "We wanted a free roam city that you can really break, running in a browser on an ordinary laptop or phone.",
    approach: "We built a full city with people, traffic and real physics, where walls tear open and buildings fall on each other. The graphics adjust to your device. The cars are based on Car Concept by Darmstadt Graphics Group (CC BY 4.0), modified by us.",
    highlights: ["Free roam city with people and traffic", "Buildings that crack, lean and collapse", "Flight, black holes and flying cars", "Five Anchors and one giant sky boss", "Day, sunset and rainy night"],
    services: ["Game design", "3D characters", "Gameplay programming", "VR development"], stack: ["Three.js", "Rapier", "WebXR", "VIVERSE"],
    url: WEIGHTLESS_KING_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "chipkali", name: "CHIPKALI: Dodge the Chappal", tagline: "Eat the bugs. Dodge the slipper.",
    category: "Games", industry: "Arcade gaming", location: "", year: "2026", status: "playable", accent: "#ffd24a",
    cover: viverse("5f6069d3-16b6-4769-9e8f-3009eeafb029", "CHIPKALI: Dodge the Chappal cover: Ammi raising a slipper at a gecko on the living room wall"),
    gallery: [
      viverse("7b5e7098-a96d-434c-9449-e23d34c20f24", "CHIPKALI gameplay: the gecko on the wall with a red ring showing where the slipper will land"),
      viverse("09edf9fd-a3b8-4a5b-9171-aa0a6985d3fa", "CHIPKALI gameplay: the gecko hanging from the ceiling while a slipper is aimed at it"),
      viverse("af9586cd-c92f-4a79-9973-4afa15e8fdc4", "CHIPKALI gameplay: the gecko on the kitchen counter above a marble floor"),
    ],
    summary: "Our own 3D game where you are the gecko on the wall. Crawl on walls and ceilings, eat the bugs and dodge every slipper the family throws.",
    challenge: "We wanted a funny game about something every home in Pakistan knows, with a gecko that looks and moves like a real one.",
    approach: "We built a full house where the gecko can climb on any surface, and two family members who look for it, chase it and throw things at it. The nights get harder as you go.",
    highlights: ["Climb walls, ceilings and furniture", "Lounge, kitchen and bedroom to explore", "Ten nights and an Endless mode", "Six kinds of gecko to choose from", "Keyboard, touch and gamepad controls"],
    services: ["Game design", "3D characters", "Gameplay programming", "Sound"], stack: ["Three.js", "Blender", "VIVERSE"],
    url: CHIPKALI_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "stormcrown-seven-seas", name: "Stormcrown: Seven Seas", tagline: "7 seas. 7 villains. One ship.",
    category: "Games", industry: "Action adventure gaming", location: "", year: "2026", status: "playable", accent: "#f2b84b",
    cover: viverse("9acb32e1-f847-43c3-83d4-ccd206dd03aa", "STORMCROWN: Seven Seas cover: Captain Raven, Captain Ryder and Ruby on a wooden pier beside their ship"),
    gallery: [
      viverse("f2d54c9d-5341-4457-ad30-90d123ed6185", "STORMCROWN gameplay: The Tempest firing its cannons at enemy ships on a stormy sea"),
      viverse("61eee149-2f89-4f1f-8467-49469580bda0", "STORMCROWN gameplay: Captain Ryder in a sword fight in an island village"),
      viverse("071bda4d-b946-4507-a519-f8780000c3b3", "STORMCROWN gameplay: the boss Queen Winter holding an ice spear in her snowy arena"),
    ],
    summary: "Our own 3D pirate adventure for PC, phone and VR. Sail The Tempest across seven seas, sink enemy fleets and beat seven villains.",
    challenge: "We wanted a full pirate adventure, with ship battles and sword fights, that runs in a browser with nothing to install.",
    approach: "We built seven different seas, each with its own weather, enemies and boss. You fight at sea with cannons, then go ashore with your sword and storm powers.",
    highlights: ["Seven seas, each with its own villain", "Ship battles and a Kraken attack", "Sword combos, dodges and storm powers", "Upgrades for your captain and your ship"],
    services: ["Game design", "3D characters", "Gameplay programming", "VR development"], stack: ["Three.js", "WebXR", "VIVERSE"],
    url: STORMCROWN_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "karakoram-rush", name: "Karakoram Rush", tagline: "Full speed through the mountains.",
    category: "Games", industry: "Racing gaming", location: "", year: "2026", status: "playable", accent: "#ff6a3d",
    cover: viverse("e36506c4-34ac-438c-a0cc-3f736c31be5a", "Karakoram Rush cover: sports cars racing below snowy mountains at sunset"),
    gallery: [
      viverse("6f8af59f-8a65-4680-acb4-aeefc8c88908", "Karakoram Rush gameplay: a red sports car driving up to painted truck art lorries in autumn"),
      viverse("940b5e56-432f-4fc5-83ea-1640f622488a", "Karakoram Rush gameplay: a race along a valley road lined with spring blossom and poplars"),
      viverse("3590f546-43b5-4f12-8ab2-f43520522b11", "Karakoram Rush gameplay: overtaking rivals on a snowy mountain pass"),
    ],
    summary: "Our own 3D racing game for PC, phone and VR. Race five cars through a mountain valley inspired by the Karakoram.",
    challenge: "We wanted an open road racing game with a Pakistani feel that stays smooth in a browser, even on an ordinary laptop.",
    approach: "We built one 8 km road with changing seasons and weather, rivals that stay close and graphics that adjust to your device. The cars are based on Car Concept by Darmstadt Graphics Group (CC BY 4.0), modified by us.",
    highlights: ["Five cars and eight events", "Sprints, laps, drift and time attack", "Day, night, storm and snow", "Truck art lorries in the traffic", "Driver seat view in VR"],
    services: ["Game design", "3D environment", "Gameplay programming", "VR development"], stack: ["Three.js", "WebXR", "VIVERSE"],
    url: KARAKORAM_RUSH_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "saya-night-ward", name: "SAYA: Night Ward", tagline: "No light. No shadow.",
    category: "Games", industry: "Horror gaming", location: "", year: "2026", status: "playable", accent: "#ff7a3c",
    cover: { src: "/assets/game/saya-night-ward-cover-v2-1600.webp", alt: "SAYA: Night Ward cover: a woman's dark figure in a hospital corridor with her shadow stretching towards you", frame: "game" },
    gallery: [
      { src: "/assets/game/saya-night-ward-ceiling-v2-1600.webp", alt: "SAYA: Night Ward gameplay: Saya hanging upside down from the corridor ceiling", frame: "game" },
      { src: "/assets/game/saya-night-ward-corridor-v2-1600.webp", alt: "SAYA: Night Ward gameplay: Saya standing in the torch light in a hospital corridor", frame: "game" },
      { src: "/assets/game/saya-night-ward-mirror-v2-1600.webp", alt: "SAYA: Night Ward gameplay: Saya behind you in the washroom mirror", frame: "game" },
    ],
    summary: "Our own hospital horror game for VR, phone and PC. Turn the torch on to see, turn it off to survive. Play it free in the browser on VIVERSE.",
    challenge: "We wanted one horror game that runs in a VR headset, on a phone and on a PC, with nothing to install.",
    approach: "We built one 3D hospital with real lighting and a ghost who only sees you in the light. Then we gave each device its own controls and kept the whole game under 5 MB.",
    highlights: ["One game for VR, phone and PC", "A ghost that hunts your light and your noise", "Lockers to hide in and fuses to find", "Story mode and Nightmare mode"],
    services: ["Game design", "3D characters", "VR development", "Sound and voice"], stack: ["Three.js", "WebXR", "Web Audio", "VIVERSE"],
    url: SAYA_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "unlimited-job", name: "Unlimited Job", tagline: "Everyone has a purpose.",
    category: "Games", industry: "Horror gaming", location: "", year: "2026", status: "playable", accent: "#e3342f",
    cover: { src: "/assets/game/unlimited-job-cover-1600.webp", alt: "Unlimited Job cover: the Witch staring with one glowing eye beside the title and the words Everyone has a purpose", frame: "game" },
    gallery: [
      { src: "/assets/game/unlimited-job-witch-1600.webp", alt: "Unlimited Job gameplay: the Witch standing in the dark payroll office in front of the torch", frame: "game" },
      { src: "/assets/game/unlimited-job-mimic-1600.webp", alt: "Unlimited Job gameplay: the Mimic face to face on a rainy Tokyo street", frame: "game" },
      { src: "/assets/game/unlimited-job-angel-1600.webp", alt: "Unlimited Job gameplay: the Angel of Death in the winding room", frame: "game" },
    ],
    summary: "Our own first person horror game. Nine chapters, three monsters and only a torch to see by. Play it free in the browser on VIVERSE.",
    challenge: "We wanted a game that tells a tense story in a single sitting and runs on any laptop or phone with no install.",
    approach: "We built the game in PlayCanvas with real 3D characters, voiced dialogue and recorded horror sound, then packed it to load fast straight in the browser.",
    highlights: ["Plays free in the browser, no download", "Voiced characters and subtitles", "Chapters, save and continue", "Keyboard, mouse and touch controls"],
    services: ["Game design", "3D characters", "Gameplay programming", "Sound and voice"], stack: ["PlayCanvas", "WebGL", "Web Audio"],
    url: UNLIMITED_JOB_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "titan-break", name: "Titan Break", tagline: "Lead your squad, break the timber and free the titans.",
    category: "Games", industry: "Arcade gaming", location: "", year: "2026", status: "playable", accent: "#ffb020",
    cover: { src: "/assets/game/titan-break-title-1600.webp", alt: "Titan Break title screen: a squad firing at the timber prison that holds the Magma Titan", frame: "game" },
    gallery: [
      { src: "/assets/game/titan-break-magma-1600.webp", alt: "Titan Break gameplay: a minigun soldier shooting the Magma Titan's timber prison", frame: "game" },
      { src: "/assets/game/titan-break-horde-1600.webp", alt: "Titan Break gameplay: a zombie horde closing in on the squad", frame: "game" },
    ],
    summary: "Our own arcade squad shooter. Grow your squad, hold off the zombie hordes and free giant titans. Play it free in the browser on VIVERSE.",
    challenge: "We wanted a quick action game that anyone can pick up with one finger, on a phone or a PC.",
    approach: "We built a 3D shooter with simple drag controls, number gates that grow or cut your squad, and titans that are hard to free. Then we published it on VIVERSE.",
    highlights: ["Eight different titans to free", "Ten stages, each ending in a boss", "Simple one finger drag controls", "Free in the browser on phone and PC"],
    services: ["Game design", "3D characters", "Gameplay programming", "Web publishing"], stack: ["WebGL", "JavaScript", "VIVERSE"],
    url: TITAN_BREAK_URL, urlLabel: "Play on VIVERSE",
  },
  {
    // Private on VIVERSE for now. Change status to "playable" once its page is public.
    slug: "prey-no-more", name: "Prey No More", tagline: "Be any animal. Rule the jungle.",
    category: "Games", industry: "Open world gaming", location: "", year: "2026", status: "soon", accent: "#9ccc4f",
    cover: viverse("2384968d-f734-4b75-80d2-bd0938d32766", "Prey No More cover: a roaring tiger on a jungle road with a hunters' jeep behind it"),
    gallery: [],
    summary: "Our own 3D jungle game. Play as any animal, roam free, hunt or hide, and stay away from the poachers on the road.",
    challenge: "We wanted a jungle where the animals are the heroes and behave the way they do in real life.",
    approach: "We built a wild jungle where predators and prey react to each other, and poachers drive along the road in jeeps.",
    highlights: ["Around 35 animals to play as", "Free Roam, Food Chain and Poacher Road modes", "Animals that hunt, hide and fight like real ones", "A giant python in the jungle"],
    services: ["Game design", "3D environment", "Gameplay programming", "Sound"], stack: ["Three.js", "VIVERSE"],
    url: PREY_NO_MORE_URL, urlLabel: "Play on VIVERSE",
  },
  {
    // Private on VIVERSE for now. Change status to "playable" once its page is public.
    slug: "al-masjid-an-nabawi-tour", name: "Al Masjid an Nabawi Tour", tagline: "Walk through the Prophet's Mosque and learn its history.",
    category: "Games", industry: "Education", location: "", year: "2026", status: "soon", accent: "#6fd3a0",
    cover: viverse("6013d1b3-4c8e-4a68-88ed-5cf19df34a83", "Al Masjid an Nabawi Tour cover: the Green Dome and the minarets seen from the courtyard at sunset"),
    gallery: [],
    summary: "Our own educational 3D tour of Al Masjid an Nabawi in Madinah, for PC, phone and VR.",
    challenge: "Many people wish to know the mosque better, its places and its history, before they are able to visit.",
    approach: "We built the mosque in 3D as a calm walking tour. It shows the mosque as it is today and teaches how it was in the time of the Prophet, peace be upon him.",
    highlights: ["Walk through the mosque and its courtyards", "The mosque today and its early history", "A map to go straight to each place", "Made for learning, with respect"],
    services: ["Educational design", "3D environment", "Web publishing"], stack: ["Three.js", "WebXR", "VIVERSE"],
    url: MASJID_NABAWI_URL, urlLabel: "Open on VIVERSE",
  },
  {
    slug: "r-racer", name: "R Racer Ltd", tagline: "A performance-car brand with a showroom-grade web presence.",
    category: "Websites", industry: "Automotive", location: "", year: "Live", status: "live", accent: "#ed453a",
    cover: screen("r-racer", "rracerltd.com", "R Racer Ltd website home page"),
    gallery: [],
    summary: "Website for R Racer Ltd, a car buying and rental business.",
    challenge: "Buyers and renters needed a quick way to find the right car and get in touch.",
    approach: "Separate paths for buying and renting, big car photos and a dark, premium design that keeps the focus on the cars.",
    highlights: ["Separate journeys for buying and rental", "Photography-led vehicle presentation", "Responsive across phone, tablet and desktop"],
    services: ["Web design", "Website development"], stack: [],
    url: "https://rracerltd.com", urlLabel: "Visit live website",
  },

  {
    slug: "solds", name: "Solds", tagline: "Selling a home in Scotland, made refreshingly simple.",
    category: "Websites", industry: "Property", location: "Scotland, UK", year: "Live", status: "live", accent: "#f33b3c",
    cover: screen("solds", "solds.co.uk", "Solds website home page"),
    gallery: [],
    summary: "Website for a house selling service in Scotland.",
    challenge: "Homeowners wanted a fast, simple way to sell their home without confusing jargon.",
    approach: "A clear offer, a simple step by step process and an offer request button on every page.",
    highlights: ["Offer request on every key screen", "Step-by-step selling process", "Mobile-first layout"],
    services: ["Web design", "Website development"], stack: [],
    url: "https://solds.co.uk/", urlLabel: "Visit live website",
  },

  {
    slug: "gujjar-brother-transport", name: "Gujjar Brother Transport", tagline: "A fleet office that runs from one web app instead of paper registers.",
    category: "Web apps", industry: "Transport & logistics", location: "Pakistan", year: "Live", status: "live", accent: "#3d8bff",
    cover: screen("gujjar-brother-transport", "gujar-transport-jshq.onrender.com", "Gujjar Brother Transport web app start screen"),
    gallery: [],
    summary: "A web app that runs a transport company's whole office: vehicles, drivers, trips and accounts in one place.",
    challenge: "Trips, oil changes and driver loans were kept on paper and monthly sheets, so totals were slow to check.",
    approach: "One secure web app with staff logins, linked records for every vehicle and driver, and monthly reports with Excel export.",
    highlights: ["Vehicles, drivers and trip records", "Maintenance, oil changes and driver loans", "Staff logins with permissions", "Monthly reports with Excel export"],
    services: ["Web app development", "Database design"], stack: ["Supabase"],
    url: "https://gujar-transport-jshq.onrender.com/", urlLabel: "Open the web app",
  },
  {
    slug: "rahat-medical", name: "Rahat Abdul Ghaffar Medical Complex", tagline: "A hospital website that helps patients find the right department fast.",
    category: "WordPress", industry: "Healthcare", location: "Pakistan", year: "Live", status: "live", accent: "#ff8b23",
    // The hospital's site does not open on phones yet, so only the laptop layout is shown.
    cover: screen("rahat-medical", "rahatabdulghaffarmc.com", "Rahat Abdul Ghaffar Medical Complex website home page", { phone: false }),
    gallery: [],
    summary: "Website for a hospital with 14 clinical departments and round the clock facilities.",
    challenge: "Patients and families needed to find a department, a facility or a phone number quickly, often under stress.",
    approach: "Department led pages, contact numbers and the appointment link right at the top, and a calm, readable design built in WordPress.",
    highlights: ["Pages for every clinical department", "Appointment and contact details up front", "Facilities listed with 24/7 hours", "Easy to update in WordPress"],
    services: ["Web design", "WordPress development"], stack: ["WordPress", "Elementor"],
    url: "https://rahatabdulghaffarmc.com/", urlLabel: "Visit live website",
  },
  {
    slug: "pearl-lemon-properties", name: "Pearl Lemon Properties", tagline: "UK property investment, explained clearly for investors.",
    category: "WordPress", industry: "Property investment", location: "London, UK", year: "Live", status: "live", accent: "#f2cf13",
    cover: screen("pearl-lemon-properties", "pearllemonproperties.com", "Pearl Lemon Properties website home page"),
    gallery: [],
    summary: "Website for a London property sourcing company that finds investment deals for UK and overseas investors.",
    challenge: "Investment services can feel abstract. Visitors needed to understand the offer fast and trust the team enough to book a call.",
    approach: "A page for each strategy and city, case studies and FAQs for trust, and a book a call form always one tap away.",
    highlights: ["Pages for every investment strategy", "City pages across the UK", "Case studies, reviews and FAQs", "Book a call and enquiry forms"],
    services: ["Web design", "WordPress development"], stack: ["WordPress", "Elementor"],
    url: "https://pearllemonproperties.com/", urlLabel: "Visit live website",
  },
  {
    slug: "maison-velour", name: "Maison Velour", tagline: "A ready-to-wear label with a storefront as editorial as its lookbook.",
    category: "Shopify", industry: "Luxury fashion", location: "Paris, France", year: "2026", status: "concept", accent: "#d8b48a",
    cover: photo("photo-1613909671501-f9678ffc1d33", "A model in a white dress and sunglasses"),
    gallery: [photo("photo-1617690032954-692168050cac", "A model in a green and red dress wearing a red knit cap"), photo("photo-1609658041630-b36ca9263f74", "A model in a yellow long-sleeve top and denim")],
    summary: "A Shopify flagship for a Parisian ready-to-wear label: shoppable lookbooks, a size guide that actually helps, and a checkout built for international orders.",
    challenge: "Premium fashion lives or dies on imagery, yet most themes push product grids first. The brief: feel like a magazine, sell like a store.",
    approach: "Full-bleed editorial chapters with shoppable hotspots, a fit-finder in the product page, and multi-currency checkout with duties shown up front.",
    highlights: ["Shoppable lookbook chapters", "Fit-finder on every product page", "Multi-currency, duties-inclusive checkout", "Custom Liquid sections the team can rearrange"],
    services: ["Shopify development", "Art direction", "UI & UX design"], stack: ["Shopify", "Liquid", "Shopify Markets", "Klaviyo"],
  },
  {
    slug: "lune-and-lather", name: "Lune & Lather", tagline: "Clean skincare, sold with clean design.",
    category: "Shopify", industry: "Beauty & skincare", location: "Copenhagen, Denmark", year: "2026", status: "concept", accent: "#f0c4b8",
    cover: photo("photo-1531746020798-e6953c6e8e04", "A woman with glowing skin in front of a soft pink wall"),
    gallery: [photo("photo-1620916297397-a4a5402a3c6c", "A hand holding a dark glass serum bottle"), photo("photo-1608068811588-3a67006b7489", "A swatch of white cosmetic cream")],
    summary: "A Scandinavian skincare brand's Shopify store with a routine builder, ingredient glossary and subscribe-and-save on every essential.",
    challenge: "Shoppers wanted to know what goes on their skin and in which order. The old store listed products; it never explained them.",
    approach: "A three-question routine builder, ingredient pages linked from every product and replenishment subscriptions in a single tap.",
    highlights: ["Three-step routine builder", "Ingredient glossary linked to products", "Subscribe & save on essentials", "Bundles with automatic discounts"],
    services: ["Shopify development", "UX writing", "Conversion design"], stack: ["Shopify", "Liquid", "Recharge", "Judge.me"],
  },
  {
    slug: "aurelle-fine-jewellery", name: "Aurelle Fine Jewellery", tagline: "Heirloom-quality pieces, presented with quiet confidence.",
    category: "Shopify", industry: "Fine jewellery", location: "London, UK", year: "2025", status: "concept", accent: "#e3c27a",
    cover: photo("photo-1611652022419-a9419f74343d", "A woman in an off-shoulder top wearing a silver necklace"),
    gallery: [photo("photo-1617038220319-276d3cfab638", "Gold twisted hoop earrings on white stones"), photo("photo-1599458349289-18f0ee82e6ed", "A hand wearing gold rings")],
    summary: "A fine-jewellery storefront with 360° product views, ring-size consultation booking and engraving options built into the product page.",
    challenge: "High-ticket jewellery needs trust before checkout: close-up detail, sizing certainty and a human to ask.",
    approach: "Macro galleries, an engraving preview, and a one-click booking flow for a virtual sizing consultation.",
    highlights: ["Macro product galleries with zoom", "Live engraving preview", "Virtual consultation booking", "Gift wrapping and messages at checkout"],
    services: ["Shopify development", "Product photography direction", "UI design"], stack: ["Shopify", "Liquid", "Calendly", "Shopify Payments"],
  },
  {
    slug: "northbound-outdoor", name: "Northbound Outdoor Co.", tagline: "Technical outerwear for people who chase weather.",
    category: "Shopify", industry: "Outdoor apparel", location: "Denver, USA", year: "2025", status: "concept", accent: "#ff8a3d",
    cover: photo("photo-1602471615287-d733c59b79c4", "A hiker in a blue jacket and yellow cap on a mountain"),
    gallery: [photo("photo-1543274747-e969ff86c466", "A hiker facing a snow-covered mountain"), photo("photo-1567955465163-c355df3b74bf", "A man in an orange and blue rain jacket")],
    summary: "An adventure-apparel store where every jacket is filtered by the conditions you will face: rain, wind, cold or all three.",
    challenge: "Technical specs confuse casual buyers and bore experts. The store had to serve both without dumbing anything down.",
    approach: "A conditions-based filter, comparison tables for the enthusiasts and field-tested stories from real trips on every product.",
    highlights: ["Shop by conditions, not categories", "Side-by-side spec comparison", "Field-story content on product pages", "Repair and warranty portal"],
    services: ["Shopify development", "Information architecture", "Content design"], stack: ["Shopify", "Search & Discovery", "Liquid", "GA4"],
  },
  {
    slug: "ember-and-oak-coffee", name: "Ember & Oak Roasters", tagline: "Specialty coffee, delivered on your schedule.",
    category: "Webflow", industry: "Food & beverage", location: "Melbourne, Australia", year: "2026", status: "concept", accent: "#c98a52",
    cover: photo("photo-1507914372368-b2b085b925a1", "A smiling barista holding a portafilter in a coffee shop"),
    gallery: [photo("photo-1532713107108-dfb5d8d2fc42", "A barista pouring latte art"), photo("photo-1553292218-4892c2e7e1ae", "Portafilters filled with fresh coffee")],
    summary: "A Webflow site and subscription experience for an independent roastery: origin stories, brew guides and flexible delivery plans.",
    challenge: "The roastery's best customers were regulars in the café. The website needed to bring that warmth to people who had never visited.",
    approach: "Origin-led storytelling, a brew guide for each bean and a subscription flow that lets customers skip, swap or pause in seconds.",
    highlights: ["Webflow CMS for origins and brew guides", "Flexible subscription management", "Café locator with opening hours", "Wholesale inquiry portal"],
    services: ["Webflow development", "Brand storytelling", "UI design"], stack: ["Webflow", "Webflow CMS", "Stripe", "Memberstack"],
  },
  {
    slug: "ironclad-athletic-club", name: "Ironclad Athletic Club", tagline: "A members' app that feels like your coach is in your pocket.",
    category: "Web apps", industry: "Fitness", location: "Austin, USA", year: "2026", status: "concept", accent: "#7cf0a8",
    cover: photo("photo-1517836357463-d25dfeac3438", "An athlete preparing to lift a barbell"),
    gallery: [photo("photo-1599058917212-d750089bc07e", "A man training with battle ropes outdoors"), photo("photo-1548690312-e3b507d8c110", "A woman training with a heavy rope")],
    summary: "A membership platform for a premium gym group: class booking, personal programmes, progress tracking and payments in one place.",
    challenge: "Members were juggling three apps and a spreadsheet. Coaches had no single view of who was training and how.",
    approach: "One web app for members and coaches with live class capacity, programme builders, check-ins and recurring billing.",
    highlights: ["Live class booking with waitlists", "Coach programme builder", "Progress tracking dashboards", "Recurring memberships and payments"],
    services: ["Web application development", "Product design", "Payments integration"], stack: ["Next.js", "Supabase", "Stripe", "Tailwind CSS"],
  },
  {
    slug: "harlow-interiors", name: "Harlow Interiors", tagline: "An interior studio portfolio as considered as its rooms.",
    category: "Webflow", industry: "Interior design", location: "Toronto, Canada", year: "2025", status: "concept", accent: "#b8a48c",
    cover: photo("photo-1600210491892-03d54c0aaf87", "A white chair beside a fireplace in a calm living room"),
    gallery: [photo("photo-1564078516393-cf04bd966897", "A grey chaise beside a tall window"), photo("photo-1581784878214-8d5596b98a01", "Spherical pendant lights before a dark wood wall")],
    summary: "A Webflow portfolio for a residential interior studio: room-by-room case studies, a material library and a discovery-call booking flow.",
    challenge: "The studio's work was beautiful but buried in Instagram. Qualified leads needed a reason and a route to book.",
    approach: "Immersive project pages, a filterable material library and a short qualifying form before the discovery call.",
    highlights: ["Room-by-room case studies", "Filterable material library", "Qualified discovery-call booking", "CMS the studio updates itself"],
    services: ["Webflow development", "Art direction", "Lead qualification"], stack: ["Webflow", "Webflow CMS", "Calendly", "Zapier"],
  },
  {
    slug: "brightline-dental", name: "Brightline Dental Studio", tagline: "Online booking that makes the dentist feel less daunting.",
    category: "Websites", industry: "Healthcare", location: "Manchester, UK", year: "2026", status: "concept", accent: "#7fd4ff",
    cover: photo("photo-1629909613654-28e377c37b09", "A bright, modern dental treatment room"),
    gallery: [photo("photo-1606811971618-4486d14f3f99", "A dental check-up in progress"), photo("photo-1588776814546-1ffcf47267a5", "A dentist reviewing x-ray scans")],
    summary: "A private dental clinic website with transparent treatment pricing, finance options and real-time appointment booking.",
    challenge: "Nervous patients delay booking. The site had to answer questions about cost and comfort before they even reached the phone.",
    approach: "Treatment pages with clear prices, a gentle tone of voice, finance calculators and online booking synced to the clinic's diary.",
    highlights: ["Real-time online booking", "Transparent treatment pricing", "Finance calculator", "Accessible, calm design"],
    services: ["Web design", "Website development", "Booking integration"], stack: ["Next.js", "Headless CMS", "Booking API", "Schema markup"],
  },
  {
    slug: "meridian-wealth", name: "Meridian Wealth", tagline: "A client portal that turns portfolios into plain answers.",
    category: "Web apps", industry: "Financial services", location: "New York, USA", year: "2025", status: "concept", accent: "#8fb8ff",
    cover: photo("photo-1542744173-8e7e53415bb0", "An advisor presenting to colleagues around a table with laptops"),
    gallery: [photo("photo-1454165804606-c3d57bc86b40", "A person reviewing documents beside a laptop"), photo("photo-1486406146926-c627a92ad1ab", "Glass high-rise buildings from below")],
    summary: "A secure client portal for an advisory firm: portfolio dashboards, document vault, meeting scheduling and advisor messaging.",
    challenge: "Clients emailed for statements and waited days for simple answers. Advisors lost hours to admin.",
    approach: "Role-based dashboards with readable charts, an encrypted document vault and self-serve scheduling with the client's advisor.",
    highlights: ["Readable portfolio dashboards", "Encrypted document vault", "Advisor messaging and scheduling", "Role-based access control"],
    services: ["Web application development", "Dashboard design", "Security review"], stack: ["React", "Node.js", "PostgreSQL", "Recharts"],
  },
  {
    slug: "osteria-nove", name: "Osteria Nove", tagline: "Modern Italian dining, with a table one tap away.",
    category: "Webflow", industry: "Hospitality", location: "Chicago, USA", year: "2026", status: "concept", accent: "#e0705a",
    cover: photo("photo-1564844536308-50b114a1d946", "A chef finishing a plate with fresh herbs"),
    gallery: [photo("photo-1663530761401-15eefb544889", "A chef pouring sauce over a plated steak"), photo("photo-1621494268492-d01b98eba7e4", "Guests dining at a dark table")],
    summary: "A restaurant website with seasonal menus, private-dining inquiries, gift cards and live reservations.",
    challenge: "Most bookings came through third-party apps that took a fee and kept the guest data.",
    approach: "Direct reservations on the restaurant's own site, a menu the chef updates in minutes, and a private-dining flow for events.",
    highlights: ["Direct reservations", "Chef-editable seasonal menus", "Private dining inquiries", "Digital gift cards"],
    services: ["Web design", "Website development", "Reservations integration"], stack: ["Webflow", "OpenTable", "Stripe", "Google Business"],
  },
  {
    slug: "coastline-estates", name: "Coastline Estates", tagline: "Luxury property search with the feel of a private viewing.",
    category: "Web apps", industry: "Luxury real estate", location: "Miami, USA", year: "2026", status: "concept", accent: "#5fd3c4",
    cover: photo("photo-1512917774080-9991f1c4c750", "A white modern villa beside a swimming pool"),
    gallery: [photo("photo-1613977257363-707ba9348227", "A white villa with pool and outdoor lounge"), photo("photo-1600596542815-ffad4c1539a9", "A contemporary home under a clear sky")],
    summary: "A property platform for a luxury brokerage: map search, saved collections, virtual tours and private-viewing requests.",
    challenge: "High-net-worth buyers expect discretion and speed; generic portals offered neither.",
    approach: "Map-first search, cinematic listing pages with 3D tours, and a concierge request flow routed to the right agent.",
    highlights: ["Map-first property search", "3D virtual tours", "Saved collections and alerts", "Private viewing requests"],
    services: ["Web application development", "UI & UX design", "CRM integration"], stack: ["Next.js", "Mapbox", "Supabase", "HubSpot"],
  },
  {
    slug: "the-arden-concierge", name: "The Arden: AI Concierge", tagline: "A boutique hotel's concierge, available every hour of the night.",
    category: "AI & automation", industry: "Hospitality", location: "Edinburgh, UK", year: "2026", status: "concept", accent: "#e8c58f",
    cover: photo("photo-1621293954908-907159247fc8", "A modern hotel lobby with designer furniture and wood walls"),
    gallery: [photo("photo-1590381105924-c72589b9ef3f", "A wood-panelled hotel room with lamps"), photo("photo-1558959357-685f9c7ace7b", "A guest tapping a tablet")],
    summary: "An AI concierge for a boutique hotel that answers guest questions, books the spa and restaurant, and hands off to staff when it should.",
    challenge: "Front-desk teams answered the same questions hundreds of times a week, often at 2am.",
    approach: "A retrieval-grounded assistant trained on the hotel's own information, connected to bookings and escalating to staff with full context.",
    highlights: ["Answers grounded in hotel knowledge", "Spa and restaurant bookings in chat", "Smart handoff to the front desk", "Multilingual guest support"],
    services: ["AI chatbot development", "LLM & RAG", "Workflow automation"], stack: ["OpenAI", "RAG pipeline", "WhatsApp API", "n8n"],
  },
  {
    slug: "pulsegrid-analytics", name: "PulseGrid", tagline: "AI reporting that writes the Monday meeting for you.",
    category: "AI & automation", industry: "B2B SaaS", location: "Berlin, Germany", year: "2025", status: "concept", accent: "#b392ff",
    cover: photo("photo-1572021335469-31706a17aaef", "Four colleagues smiling around a laptop"),
    gallery: [photo("photo-1517245386807-bb43f82c33c4", "A person gesturing during a meeting with a laptop"), photo("photo-1553877522-43269d4ea984", "A man working on a laptop")],
    summary: "An analytics workspace that connects sales, marketing and finance data, then drafts a plain-English weekly summary for the team.",
    challenge: "Teams spent half a day every week assembling numbers from six tools before anyone could discuss them.",
    approach: "Automated data connectors, a single dashboard and an AI summary that highlights what changed and why it matters.",
    highlights: ["Connectors for CRM, ads and finance tools", "Unified KPI dashboard", "AI-written weekly summaries", "Slack and email delivery"],
    services: ["AI automation", "Web application development", "Data integration"], stack: ["Next.js", "Python", "OpenAI", "PostgreSQL"],
  },
  {
    slug: "scholarly-learning", name: "Scholarly", tagline: "An online academy where courses feel like a conversation.",
    category: "Web apps", industry: "Education", location: "Boston, USA", year: "2026", status: "concept", accent: "#ffd166",
    cover: photo("photo-1758270705290-62b6294dd044", "Students gathered around a laptop"),
    gallery: [photo("photo-1491975474562-1f4e30bc9468", "A student working on a laptop at a wooden table"), photo("photo-1515378960530-7c0da6231fb1", "A person studying in front of a laptop")],
    summary: "A learning platform with video courses, cohort discussions, quizzes, certificates and an AI study assistant.",
    challenge: "Self-paced courses had low completion. Learners felt alone after the first week.",
    approach: "Cohort-based schedules, discussion threads on every lesson, progress nudges and an AI tutor grounded in course material.",
    highlights: ["Video courses with chapters", "Cohort discussions and live sessions", "Quizzes and certificates", "AI study assistant"],
    services: ["Web application development", "LMS design", "AI integration"], stack: ["MERN stack", "Mux video", "Stripe", "OpenAI"],
  },
  {
    slug: "velo-watch-campaign", name: "Velo: Launch Film", tagline: "A launch campaign shot for the scroll, cut for the big screen.",
    category: "Brand & video", industry: "Consumer tech", location: "Stockholm, Sweden", year: "2026", status: "concept", accent: "#ff5c8a",
    cover: photo("photo-1434493789847-2f02dc6ca35d", "A runner wearing a smartwatch with a white sport band"),
    gallery: [photo("photo-1508685096489-7aacd43bd3b1", "A person wearing a smartwatch"), photo("photo-1485846234645-a62644f84728", "A clapperboard on set")],
    summary: "A brand identity refresh and launch campaign for a smartwatch: hero film, vertical cut-downs, AI-generated scenes and a social toolkit.",
    challenge: "The product launch needed a dozen formats in a week, all feeling like one story.",
    approach: "One hero film edited into reels, shorts and stories, AI-assisted b-roll for impossible locations, and a reusable brand kit.",
    highlights: ["60-second hero film", "Reels, shorts and story cut-downs", "AI-generated scene extensions", "Brand kit and social templates"],
    services: ["Video editing", "AI video", "Brand identity", "Social content"], stack: ["Premiere Pro", "After Effects", "AI video tools", "Figma"],
  },
  {
    slug: "pakistan-open-world-lahore", name: "Pakistan Open World: Lahore", tagline: "Lahore's streets, rebuilt as a photoreal open world.",
    category: "Games", industry: "Open-world gaming", location: "Lahore, Pakistan", year: "2026", status: "building", accent: "#3ddc84",
    cover: photo("photo-1534423861386-85a16f5d13fd", "A player at a PC deep in a first-person game"),
    gallery: [photo("photo-1775410631936-7de96322df0b", "A gaming setup with several monitors and RGB lighting")],
    summary: "Our own open-world PC game set in Lahore. The first playable slice is Liberty Market and a stretch of MM Alam Road, built street by street from real references.",
    challenge: "Games set in Pakistan rarely look like Pakistan. We wanted a slice of Lahore that locals recognise instantly, from the shopfronts to the cars on the road.",
    approach: "Quality over size: one realistic street, a believable character and Pakistani vehicles first, laid out from real map references and licensed assets, then expanded block by block.",
    highlights: ["Liberty Market and MM Alam Road slice", "Layout based on real map references", "Pakistani vehicles and street life", "Expandable toward Gulberg, DHA and landmarks"],
    services: ["Game design", "3D environment", "Gameplay programming"], stack: ["PC", "Open world", "Licensed assets", "Blender"],
  },
  {
    slug: "neon-drift", name: "Neon Drift", tagline: "An arcade racer that runs in a browser tab at 60fps.",
    category: "Games", industry: "Casual gaming", location: "Los Angeles, USA", year: "2026", status: "concept", accent: "#ff3fa4",
    cover: photo("photo-1612287230202-1ff1d85d1bdf", "A wireless game controller lit by cyan and magenta neon"),
    gallery: [photo("photo-1757444838044-d9dcb1bb3017", "A vintage arcade machine glowing with neon lights")],
    summary: "A synthwave arcade racer for a drinks brand campaign: instant play in the browser, daily leaderboards and shareable replays.",
    challenge: "The brand wanted a game people would play on a lunch break, with no download and no sign-up wall.",
    approach: "A lightweight WebGL racer under 8MB, touch and keyboard controls, and a leaderboard that rewards a quick daily run.",
    highlights: ["Instant play, no install", "Touch, keyboard and gamepad controls", "Daily leaderboards", "Shareable replay clips"],
    services: ["Game design", "WebGL development", "Campaign integration"], stack: ["Three.js", "WebGL", "Node.js", "Redis"],
  },
  {
    slug: "couch-clash", name: "Couch Clash", tagline: "A party brawler built for four friends and one sofa.",
    category: "Games", industry: "Multiplayer gaming", location: "Manchester, UK", year: "2025", status: "concept", accent: "#ffb800",
    cover: photo("photo-1493711662062-fa541adb3fc8", "Two friends playing a console game together"),
    gallery: [photo("photo-1758410473735-c76baff30a79", "Friends playing video games in a dim room")],
    summary: "A local multiplayer party game with short rounds, silly physics and phones that double as controllers.",
    challenge: "Party games live or die in the first thirty seconds. Anyone holding a controller had to understand it instantly.",
    approach: "One-button mechanics, ninety-second rounds and a phone-as-controller mode so nobody waits for a spare gamepad.",
    highlights: ["Up to eight players locally", "Phones work as controllers", "Ninety-second rounds", "Physics-driven arenas"],
    services: ["Game design", "Gameplay programming", "Multiplayer networking"], stack: ["Godot", "GDScript", "WebSockets", "Blender"],
  },
  {
    slug: "skyward-vr", name: "Skyward VR", tagline: "A flight experience that turns a showroom into the sky.",
    category: "Games", industry: "VR & experiential", location: "Dubai, UAE", year: "2026", status: "concept", accent: "#7ad7ff",
    cover: photo("photo-1758526213714-a0743a6c101f", "A young woman in a VR headset reaching out"),
    gallery: [photo("photo-1538388149542-5e24932d11a8", "Four people playing with virtual reality headsets")],
    summary: "A five-minute VR flight for a travel brand's pop-up: guests soar over destinations, then book the trip on the spot.",
    challenge: "Event activations get a glance, not a booking. The experience had to be memorable and lead straight to a sale.",
    approach: "A short, comfortable flight path tuned to avoid motion sickness, a photo moment at the end and a QR handoff to booking.",
    highlights: ["Comfort-tuned VR flight", "Five-minute guest sessions", "Auto photo for social sharing", "QR handoff to booking"],
    services: ["VR development", "3D environment", "Experiential design"], stack: ["Unity", "Meta Quest", "Blender", "WebXR"],
  },
  {
    slug: "pixel-quest", name: "Pixel Quest", tagline: "A retro mobile adventure with a modern reward loop.",
    category: "Games", industry: "Mobile gaming", location: "Helsinki, Finland", year: "2025", status: "concept", accent: "#a3ff5c",
    cover: photo("photo-1786989906324-d2ab05f95f27", "A person in a grey hoodie playing a vintage arcade game"),
    gallery: [photo("photo-1579373903781-fd5c0c30c4cd", "A screen showing GAME OVER in red pixel letters")],
    summary: "A pixel-art adventure for phones with bite-sized dungeons, daily quests and cosmetic unlocks.",
    challenge: "Retro games feel great but rarely keep players past day three.",
    approach: "Three-minute dungeons, daily quests and a fair cosmetic shop, all tuned with playtest data before launch.",
    highlights: ["Three-minute dungeon runs", "Daily quests and streaks", "Fair cosmetic unlocks", "Cloud saves across devices"],
    services: ["Game design", "Pixel art direction", "Mobile development"], stack: ["Godot", "Android", "iOS", "Firebase"],
  },
  {
    slug: "stride-lab", name: "Stride Lab", tagline: "Limited sneaker drops without the crashed checkout.",
    category: "Shopify", industry: "Streetwear", location: "Los Angeles, USA", year: "2026", status: "concept", accent: "#ff5a36",
    cover: photo("photo-1618153478389-b2ed8de18ed3", "A man in jeans and red sneakers beside an orange car"),
    gallery: [photo("photo-1595341888016-a392ef81b7de", "A white, teal and orange sneaker on asphalt"), photo("photo-1629170563358-5454246dc1f4", "A man in black and white basketball shoes")],
    summary: "A Shopify store for a sneaker label that sells in timed drops: raffles, queue pages and a checkout that holds up under pressure.",
    challenge: "Every drop crashed the old store and bots bought half the stock.",
    approach: "A raffle-based drop system, a branded waiting room, bot protection and a lean theme that loads fast on mobile data.",
    highlights: ["Timed drops with raffles", "Branded waiting room", "Bot protection at checkout", "Size-run restock alerts"],
    services: ["Shopify development", "Drop strategy", "UI design"], stack: ["Shopify Plus", "Liquid", "Klaviyo", "Shopify Flow"],
  },
  {
    slug: "maison-noir-parfums", name: "Maison Noir Parfums", tagline: "Fragrance you can almost smell through the screen.",
    category: "Shopify", industry: "Luxury fragrance", location: "Milan, Italy", year: "2026", status: "concept", accent: "#c9a86a",
    cover: photo("photo-1590736704728-f4730bb30770", "A hand holding a clear glass perfume bottle"),
    gallery: [photo("photo-1590736701530-f9e57920dd6f", "A black and gold perfume bottle in hand"), photo("photo-1630573133526-8d090e0269af", "A pink perfume bottle beside a white flower")],
    summary: "A Shopify store for an Italian perfume house with a scent finder quiz, discovery sets and gift-ready checkout.",
    challenge: "Nobody buys a €180 perfume they have never smelled.",
    approach: "A scent quiz that maps moods to notes, low-cost discovery sets that credit back to a full bottle, and rich note pages.",
    highlights: ["Scent finder quiz", "Discovery sets with credit back", "Fragrance note pages", "Gift wrap and messages"],
    services: ["Shopify development", "Art direction", "Conversion design"], stack: ["Shopify", "Liquid", "Shopify Markets", "Klaviyo"],
  },
  {
    slug: "pawsome-co", name: "Pawsome Co.", tagline: "Everything your dog needs, on autopilot.",
    category: "Shopify", industry: "Pet care", location: "Portland, USA", year: "2025", status: "concept", accent: "#ffa94d",
    cover: photo("photo-1632498301446-5f78baad40d0", "A woman kissing her dog on the cheek"),
    gallery: [photo("photo-1759968387922-35fbad8be739", "A young woman and a golden retriever outdoors"), photo("photo-1553322378-eb94e5966b0c", "A woman playing with her dog")],
    summary: "A pet store built around each dog's profile: food that arrives before the bag runs out, and treats picked for their size.",
    challenge: "Owners kept running out of food and buying from the nearest shop instead.",
    approach: "Pet profiles at sign-up, smart subscription timing based on bag size and a loyalty programme that rewards repeat orders.",
    highlights: ["Dog profiles with size and diet", "Smart food subscriptions", "Loyalty points and rewards", "Vet-approved product badges"],
    services: ["Shopify development", "Subscription design", "Retention marketing"], stack: ["Shopify", "Recharge", "Smile.io", "Klaviyo"],
  },
  {
    slug: "atelier-row", name: "Atelier Row", tagline: "A boutique's in-store styling, now online.",
    category: "Shopify", industry: "Womenswear", location: "New York, USA", year: "2026", status: "concept", accent: "#f28fb0",
    cover: photo("photo-1483985988355-763728e1935b", "A woman holding white and black shopping bags"),
    gallery: [photo("photo-1525562723836-dca67a71d5f1", "A woman choosing clothes from a rail"), photo("photo-1567966230675-9878cb2e3f21", "A woman browsing inside a boutique")],
    summary: "A Shopify store for a SoHo boutique with complete-the-look outfits, live stock per store and book-a-stylist appointments.",
    challenge: "The boutique's magic was its stylists. Online it was just another product grid.",
    approach: "Stylist-built outfits on every product, click-and-collect from the SoHo store and video styling sessions booked at checkout.",
    highlights: ["Complete-the-look outfits", "Live in-store stock", "Click and collect", "Book a stylist session"],
    services: ["Shopify development", "UX design", "POS integration"], stack: ["Shopify", "Shopify POS", "Liquid", "Calendly"],
  },
  {
    slug: "halden-tailoring", name: "Halden Tailoring", tagline: "Made-to-measure suits, ordered from your sofa.",
    category: "Shopify", industry: "Menswear", location: "London, UK", year: "2025", status: "concept", accent: "#6fa8ff",
    cover: photo("photo-1617137984095-74e4e5e3613f", "A man in a tailored blue suit"),
    gallery: [photo("photo-1491336477066-31156b5e4f35", "A man in a black suit wearing a watch"), photo("photo-1472417583565-62e7bdeda490", "A man in a teal suit adjusting a leather watch")],
    summary: "A made-to-measure tailoring store: pick a cloth, customise lapels and linings, then save measurements for every future order.",
    challenge: "Custom suits need dozens of choices. Most configurators feel like tax forms.",
    approach: "A visual suit builder with live previews, saved measurement profiles and a fit guarantee with free alterations.",
    highlights: ["Visual suit builder", "Saved measurement profiles", "Cloth swatch requests", "Fit guarantee workflow"],
    services: ["Shopify development", "Product configurator", "UI design"], stack: ["Shopify", "Liquid", "Custom app", "Shopify Payments"],
  },
  {
    slug: "flow-and-form", name: "Flow & Form", tagline: "Activewear that moves as smoothly as its store.",
    category: "Shopify", industry: "Activewear", location: "Sydney, Australia", year: "2026", status: "concept", accent: "#9be7c4",
    cover: photo("photo-1575052814086-f385e2e2ad1b", "A woman holding a yoga pose"),
    gallery: [photo("photo-1611094607507-8c8173e5cf33", "A woman in black activewear doing yoga")],
    summary: "An activewear store with fit videos on every product, size advice from real customer reviews and a carbon-neutral shipping option.",
    challenge: "Returns were eating margins because leggings were bought in the wrong size.",
    approach: "Short fit videos, size recommendations from review data and an exchange-first returns flow.",
    highlights: ["Fit videos on product pages", "Review-based size advice", "Exchange-first returns", "Carbon-neutral shipping"],
    services: ["Shopify development", "Video direction", "Returns optimisation"], stack: ["Shopify", "Liquid", "Loop Returns", "Okendo"],
  },
  {
    slug: "wander-supply", name: "Wander Supply", tagline: "Travel gear for people who pack light and go far.",
    category: "Shopify", industry: "Travel gear", location: "Vancouver, Canada", year: "2025", status: "concept", accent: "#f2c14e",
    cover: photo("photo-1532932371123-928bc0091ec0", "A couple standing on a grassy mountain"),
    gallery: [photo("photo-1465188035480-cf3a60801ea5", "A couple at a mountain peak")],
    summary: "A travel gear store with trip-based bundles, a packing-list builder and international shipping that shows duties up front.",
    challenge: "Customers bought one bag, then went elsewhere for everything else.",
    approach: "Bundles built around trip types, a packing list that fills itself from the cart and post-purchase tips for the journey.",
    highlights: ["Trip-based bundles", "Packing-list builder", "Duties shown at checkout", "Post-purchase travel guides"],
    services: ["Shopify development", "Merchandising", "Email flows"], stack: ["Shopify", "Shopify Markets", "Liquid", "Klaviyo"],
  },
  {
    slug: "sterling-and-vance", name: "Sterling & Vance", tagline: "A law firm website that wins the first consultation.",
    category: "WordPress", industry: "Legal services", location: "Chicago, USA", year: "2026", status: "concept", accent: "#d4b47a",
    cover: photo("photo-1519085360753-af0119f7cbe7", "A man in a black notched-lapel suit"),
    gallery: [photo("photo-1507679799987-c73779587ccf", "A man in a suit standing near stairs"), photo("photo-1593030103066-0093718efeb9", "A man in a blue suit")],
    summary: "A WordPress site for a corporate law firm: practice area pages, attorney profiles and a secure consultation request.",
    challenge: "The firm ranked for nothing and its contact form went to a shared inbox nobody watched.",
    approach: "Search-led practice pages, attorney profiles with credentials, and consultation requests routed to the right partner.",
    highlights: ["Practice area pages built for search", "Attorney profiles", "Routed consultation requests", "Case results library"],
    services: ["WordPress development", "SEO", "Copywriting"], stack: ["WordPress", "ACF", "Yoast SEO", "Gravity Forms"],
  },
  {
    slug: "ever-after-studio", name: "Ever After Studio", tagline: "Wedding photography that books itself out a year ahead.",
    category: "WordPress", industry: "Wedding photography", location: "Florence, Italy", year: "2025", status: "concept", accent: "#f0d5c4",
    cover: photo("photo-1519741497674-611481863552", "A groom beside a bride holding a bouquet"),
    gallery: [photo("photo-1532712938310-34cb3982ef74", "A bride and groom walking on a hill"), photo("photo-1606216794074-735e91aa2c92", "A newly married couple walking through a field")],
    summary: "A WordPress portfolio for a destination wedding photographer with full galleries, packages and a date-availability checker.",
    challenge: "Couples emailed only to ask if a date was free, then disappeared.",
    approach: "A live availability checker, package pages with clear pricing and story-style wedding galleries that load fast.",
    highlights: ["Date availability checker", "Story-style galleries", "Clear package pricing", "Client proofing area"],
    services: ["WordPress development", "Gallery design", "Booking integration"], stack: ["WordPress", "Elementor", "WooCommerce", "Pixieset"],
  },
  {
    slug: "horizon-escapes", name: "Horizon Escapes", tagline: "Tailor-made trips, planned like a conversation.",
    category: "WordPress", industry: "Travel agency", location: "Lisbon, Portugal", year: "2026", status: "concept", accent: "#ff9f5a",
    cover: photo("photo-1530789253388-582c481c54b0", "A couple photographing hot air balloons over Cappadocia"),
    gallery: [photo("photo-1759716550717-2616343c8d67", "A couple riding a gondola in Venice"), photo("photo-1566759996874-04d713cc224a", "A man and woman on a hanging bridge")],
    summary: "A travel agency site with itinerary pages, a trip-builder enquiry and WhatsApp handoff to a real travel designer.",
    challenge: "Long enquiry forms scared travellers off before they said where they wanted to go.",
    approach: "Inspiring itinerary pages, a five-step trip builder and a direct WhatsApp line to the agent who plans it.",
    highlights: ["Itinerary landing pages", "Five-step trip builder", "WhatsApp handoff", "Multilingual content"],
    services: ["WordPress development", "UX design", "Lead capture"], stack: ["WordPress", "WPML", "ACF", "WhatsApp API"],
  },
  {
    slug: "northern-table", name: "Northern Table", tagline: "A food magazine that pays for itself.",
    category: "WordPress", industry: "Food media", location: "Copenhagen, Denmark", year: "2025", status: "concept", accent: "#e8846b",
    cover: photo("photo-1528605248644-14dd04022da1", "Friends talking and eating around a table"),
    gallery: [photo("photo-1547573854-74d2a71d0826", "White plates with assorted dishes")],
    summary: "A recipe and restaurant magazine on WordPress with fast article pages, recipe cards, memberships and tasteful ad slots.",
    challenge: "Ads made the old site slow and readers left before the recipe loaded.",
    approach: "A lean custom theme, structured recipe cards for search, and a paid membership that removes ads entirely.",
    highlights: ["Recipe cards with rich results", "Membership with ad-free reading", "Fast article template", "Newsletter integration"],
    services: ["WordPress development", "Performance tuning", "Membership setup"], stack: ["WordPress", "WP Recipe Maker", "MemberPress", "Cloudflare"],
  },
  {
    slug: "bayside-realty", name: "Bayside Realty", tagline: "Listings that sell the lifestyle, not just the square feet.",
    category: "WordPress", industry: "Real estate", location: "San Diego, USA", year: "2026", status: "concept", accent: "#4fc3d9",
    cover: photo("photo-1766603636700-e9d80473f40f", "A modern house with large windows and a green lawn"),
    gallery: [photo("photo-1523217582562-09d0def993a6", "A white house near a green tree"), photo("photo-1748063578185-3d68121b11ff", "A modern house glowing with lights at night")],
    summary: "A real estate agency site with IDX listings, neighbourhood guides, mortgage calculators and instant viewing requests.",
    challenge: "Buyers browsed on big portals and never discovered the agency behind the listing.",
    approach: "Neighbourhood guides that rank in search, synced listings and a one-tap viewing request on every property.",
    highlights: ["IDX listing sync", "Neighbourhood guides", "Mortgage calculator", "One-tap viewing requests"],
    services: ["WordPress development", "Local SEO", "CRM integration"], stack: ["WordPress", "IDX Broker", "HubSpot", "ACF"],
  },
  {
    slug: "kinetic-physio", name: "Kinetic Physio", tagline: "Physiotherapy booking without the phone tag.",
    category: "WordPress", industry: "Healthcare", location: "Dublin, Ireland", year: "2025", status: "concept", accent: "#5ee0b0",
    cover: photo("photo-1651786039465-d0580bb22ab7", "A person stretching on a yoga mat"),
    gallery: [photo("photo-1552196527-bffef41ef674", "A woman stretching her arms")],
    summary: "A clinic website with condition guides, therapist profiles and online booking connected to the practice software.",
    challenge: "Reception spent mornings on the phone and evenings returning missed calls.",
    approach: "Online booking synced to the clinic diary, condition pages that answer common questions and automatic reminders.",
    highlights: ["Online booking with diary sync", "Condition and treatment guides", "SMS and email reminders", "Exercise video library"],
    services: ["WordPress development", "Booking integration", "Content strategy"], stack: ["WordPress", "Cliniko", "ACF", "Twilio"],
  },
  {
    slug: "golden-paws-rescue", name: "Golden Paws Rescue", tagline: "A rescue charity site that turns visitors into adopters.",
    category: "WordPress", industry: "Non-profit", location: "Austin, USA", year: "2026", status: "concept", accent: "#ffcf5c",
    cover: photo("photo-1557495235-340eb888a9fb", "A woman hugging a dog"),
    gallery: [photo("photo-1542583479-28899e4763ea", "A woman carrying a dog")],
    summary: "A non-profit site with adoptable dog profiles, monthly giving, volunteer sign-ups and foster applications.",
    challenge: "Dogs were listed on Facebook and donations came in by bank transfer only.",
    approach: "Searchable dog profiles, monthly giving in two taps and online foster and volunteer forms the team can review in one place.",
    highlights: ["Searchable adoption profiles", "Monthly giving", "Foster and volunteer forms", "Success story blog"],
    services: ["WordPress development", "Donation setup", "Content design"], stack: ["WordPress", "GiveWP", "Gravity Forms", "Mailchimp"],
  },
  {
    slug: "castello-rosa", name: "Castello Rosa", tagline: "A vineyard estate where weddings book themselves.",
    category: "WordPress", industry: "Venues & wine", location: "Tuscany, Italy", year: "2025", status: "concept", accent: "#d98c9f",
    cover: photo("photo-1779475501433-69a3a0b310f8", "Newlyweds strolling through a sunny vineyard"),
    gallery: [photo("photo-1775126964671-43b4c1a1c5ce", "A bride and groom outside a grand estate")],
    summary: "A wedding venue and winery site with venue tours, date availability, wine club sign-ups and a shop for bottles.",
    challenge: "Planners needed brochures by email, and wine lovers had no way to buy after a visit.",
    approach: "Downloadable venue guides behind a short form, live date availability and a WooCommerce wine shop with a club.",
    highlights: ["Venue tour pages", "Live date availability", "Wine club subscriptions", "WooCommerce wine shop"],
    services: ["WordPress development", "WooCommerce", "Photography direction"], stack: ["WordPress", "WooCommerce", "WPML", "Stripe"],
  },
  {
    slug: "still-point-yoga", name: "Still Point Yoga", tagline: "A studio site as calm as the class.",
    category: "Webflow", industry: "Wellness", location: "Vancouver, Canada", year: "2026", status: "concept", accent: "#c8b6ff",
    cover: photo("photo-1506126613408-eca07ce68773", "A woman meditating on a wooden floor"),
    gallery: [photo("photo-1767611133435-0c4bbe3fd06b", "A woman in tree pose on a mat"), photo("photo-1544367567-0f2fcb009e0b", "The silhouette of a woman doing yoga")],
    summary: "A Webflow site for a yoga studio with a live class timetable, intro offers, teacher pages and an on-demand library.",
    challenge: "New students could not tell which class suited a beginner.",
    approach: "Classes tagged by level and intensity, a first-week offer and teacher pages with short video introductions.",
    highlights: ["Live class timetable", "Beginner-friendly filters", "Intro offer flow", "On-demand video library"],
    services: ["Webflow development", "Brand refresh", "Booking integration"], stack: ["Webflow", "Webflow CMS", "Mindbody", "Memberstack"],
  },
  {
    slug: "arcform-architects", name: "Arcform Architects", tagline: "An architecture practice, presented like a monograph.",
    category: "Webflow", industry: "Architecture", location: "Oslo, Norway", year: "2025", status: "concept", accent: "#e6e1d6",
    cover: photo("photo-1633354747567-e0682586f082", "A modern house with a pergola roof"),
    gallery: [photo("photo-1657346088167-b982455bf29a", "A modern three-storey house at dusk"), photo("photo-1721815693498-cc28507c0ba2", "A two-storey house with many windows and balconies")],
    summary: "A Webflow portfolio for an architecture practice: project chapters, drawings, awards and a careers page.",
    challenge: "The practice's PDF portfolio was 90MB and no one opened it.",
    approach: "Scroll-driven project chapters, plans that zoom without leaving the page, and a CMS the team updates after each completion.",
    highlights: ["Scroll-driven project chapters", "Zoomable plans and drawings", "Awards and press archive", "Careers CMS"],
    services: ["Webflow development", "Art direction", "Interaction design"], stack: ["Webflow", "Webflow CMS", "GSAP", "Finsweet"],
  },
  {
    slug: "fieldnote-saas", name: "Fieldnote", tagline: "A SaaS launch site that turns trials into teams.",
    category: "Webflow", industry: "SaaS", location: "San Francisco, USA", year: "2026", status: "concept", accent: "#7c8cff",
    cover: photo("photo-1758691737124-05c5bffe46f0", "A diverse team collaborating around a laptop"),
    gallery: [photo("photo-1603195827187-459ab02554a0", "Three people collaborating on a laptop")],
    summary: "A Webflow marketing site for a team notes app: product tours, pricing, customer stories and a docs hub.",
    challenge: "Marketing needed to ship pages daily without waiting for engineers.",
    approach: "A component library in Webflow, interactive product tours and pricing that syncs with the billing system.",
    highlights: ["Reusable Webflow components", "Interactive product tours", "Pricing synced to billing", "Customer stories CMS"],
    services: ["Webflow development", "SaaS marketing design", "Analytics setup"], stack: ["Webflow", "Webflow CMS", "Stripe", "Segment"],
  },
  {
    slug: "saltwater-supper-club", name: "Saltwater Supper Club", tagline: "Monthly dinners that sell out in an hour.",
    category: "Webflow", industry: "Hospitality", location: "Cape Town, South Africa", year: "2025", status: "concept", accent: "#ff7b6b",
    cover: photo("photo-1789758385775-98ab6db59e00", "Three friends laughing over dinner and wine"),
    gallery: [photo("photo-1778694277039-5cbf0b9a1fcf", "Guests enjoying a candlelit dinner")],
    summary: "A Webflow site for a supper club: upcoming menus, ticketed seats, a waitlist and a members-only early access window.",
    challenge: "Tickets were sold through DMs and spreadsheets.",
    approach: "Ticketed events with seat limits, an automatic waitlist and member presales a day before public release.",
    highlights: ["Ticketed seatings", "Automatic waitlist", "Member presale window", "Menu and chef pages"],
    services: ["Webflow development", "Ticketing integration", "Brand design"], stack: ["Webflow", "Stripe", "Memberstack", "Zapier"],
  },
  {
    slug: "nomad-coworking", name: "Nomad Coworking", tagline: "Book a desk in Amsterdam before your flight lands.",
    category: "Webflow", industry: "Coworking", location: "Amsterdam, Netherlands", year: "2026", status: "concept", accent: "#59d3a8",
    cover: photo("photo-1542330952-bffc55e812b2", "A smiling woman with a mug beside her laptop"),
    gallery: [photo("photo-1554902843-260acd0993f8", "Three women working on laptops around a table")],
    summary: "A coworking space website with day passes, meeting room booking, a member directory and community events.",
    challenge: "Visitors had to email to ask about day passes, so most went elsewhere.",
    approach: "Instant day-pass checkout, live meeting room availability and an events calendar that keeps members coming back.",
    highlights: ["Instant day passes", "Meeting room booking", "Events calendar", "Member directory"],
    services: ["Webflow development", "Booking integration", "Community design"], stack: ["Webflow", "Nexudus", "Stripe", "Webflow CMS"],
  },
  {
    slug: "azure-cove-resort", name: "Azure Cove Resort", tagline: "A resort website that books direct, not through portals.",
    category: "Websites", industry: "Hotels & resorts", location: "Santorini, Greece", year: "2026", status: "concept", accent: "#3fb6ff",
    cover: photo("photo-1760611052810-c2a4f17c78ef", "A couple watching the sunset over the sea"),
    gallery: [photo("photo-1758973137415-19581a049598", "A couple on a bench overlooking the ocean")],
    summary: "A custom resort site with room tours, best-rate direct booking, experiences and a guest app for the stay.",
    challenge: "Most guests booked through portals that took a large commission.",
    approach: "A best-rate guarantee, a booking engine that feels effortless on mobile and perks only for direct guests.",
    highlights: ["Direct booking engine", "Room and villa tours", "Direct-guest perks", "Experiences add-ons"],
    services: ["Web design", "Website development", "Booking integration"], stack: ["Next.js", "Headless CMS", "Booking engine", "Schema markup"],
  },
  {
    slug: "summit-executive", name: "Summit Executive Coaching", tagline: "A personal brand that fills the coaching calendar.",
    category: "Websites", industry: "Coaching", location: "Toronto, Canada", year: "2025", status: "concept", accent: "#9ab0ff",
    cover: photo("photo-1718209881007-c0ecdfc00f9d", "A man in a suit standing with arms crossed"),
    gallery: [photo("photo-1425421669292-0c3da3b8f529", "A man in a black suit loosening his tie")],
    summary: "A personal brand website for an executive coach with programmes, a podcast, testimonials and discovery-call booking.",
    challenge: "Leads came from LinkedIn and landed on a one-page site that said little.",
    approach: "Programme pages with outcomes, a podcast hub and a booking flow with a short qualifying form.",
    highlights: ["Programme pages", "Podcast hub", "Qualified call booking", "Lead magnet funnel"],
    services: ["Web design", "Website development", "Funnel setup"], stack: ["Next.js", "Sanity", "Calendly", "ConvertKit"],
  },
  {
    slug: "parcelly", name: "Parcelly", tagline: "Delivery tracking customers actually enjoy checking.",
    category: "Web apps", industry: "Logistics", location: "Rotterdam, Netherlands", year: "2026", status: "concept", accent: "#ffb547",
    cover: photo("photo-1758523670564-d1d6a734dc0b", "A couple signing for a parcel at the door"),
    gallery: [photo("photo-1580674285054-bed31e145f59", "Cardboard boxes stacked inside a delivery van"), photo("photo-1781276532606-12957bd9a930", "A courier on a scooter with boxes")],
    summary: "A branded tracking and delivery management app for a courier company: live maps, delivery windows and driver tools.",
    challenge: "Customers called support to ask where their parcel was, hundreds of times a day.",
    approach: "Live tracking with a short delivery window, rescheduling in two taps and a driver app with proof of delivery.",
    highlights: ["Live map tracking", "Two-tap rescheduling", "Driver app with photo proof", "Ops dashboard"],
    services: ["Web application development", "Mobile web", "Maps integration"], stack: ["Next.js", "Node.js", "PostgreSQL", "Mapbox"],
  },
  {
    slug: "rosterly", name: "Rosterly", tagline: "Shift scheduling that ends the group-chat chaos.",
    category: "Web apps", industry: "HR & workforce", location: "Chicago, USA", year: "2025", status: "concept", accent: "#6ee7ff",
    cover: photo("photo-1690378820474-b468b8ee64d3", "A group of people around a table with laptops"),
    gallery: [photo("photo-1702301266409-ed1bfe210971", "A man and a woman looking at a laptop")],
    summary: "A scheduling platform for restaurants and retail: drag-and-drop rotas, shift swaps, time clock and payroll export.",
    challenge: "Managers built rotas in spreadsheets and confirmed shifts over WhatsApp.",
    approach: "Drag-and-drop rotas, staff availability, approved swaps and a time clock that exports straight to payroll.",
    highlights: ["Drag-and-drop rotas", "Shift swaps with approval", "Mobile time clock", "Payroll export"],
    services: ["Web application development", "Product design", "Integrations"], stack: ["React", "Node.js", "PostgreSQL", "Twilio"],
  },
  {
    slug: "ledgerline", name: "Ledgerline", tagline: "Invoices out, payments in, for freelancers.",
    category: "Web apps", industry: "Fintech", location: "Berlin, Germany", year: "2026", status: "concept", accent: "#8affc1",
    cover: photo("photo-1499914485622-a88fac536970", "A person working on a MacBook"),
    gallery: [photo("photo-1524508762098-fd966ffb6ef9", "A woman on the floor using a laptop")],
    summary: "An invoicing app for freelancers with branded invoices, online card payments, reminders and tax-ready reports.",
    challenge: "Freelancers spent hours chasing late payments every month.",
    approach: "Invoices clients can pay in one click, polite automatic reminders and a dashboard that shows who owes what.",
    highlights: ["One-click invoice payments", "Automatic payment reminders", "Expense tracking", "Tax-ready exports"],
    services: ["Web application development", "Payments integration", "Dashboard design"], stack: ["Next.js", "Stripe", "Supabase", "Recharts"],
  },
  {
    slug: "pawplan", name: "PawPlan", tagline: "A pet health app for owners and their vets.",
    category: "Web apps", industry: "Veterinary", location: "Bristol, UK", year: "2025", status: "concept", accent: "#ffcf70",
    cover: photo("photo-1761590450095-401e8e312af5", "A woman and a large white dog in a grassy field"),
    gallery: [photo("photo-1581527106934-25bc16f1d310", "A woman hugging a brown and white dog")],
    summary: "A pet health portal for a veterinary group: vaccination records, appointment booking, reminders and video consults.",
    challenge: "Owners lost paper records and missed boosters.",
    approach: "Digital health records, reminders before every booster and video consults for quick questions.",
    highlights: ["Digital health records", "Booster reminders", "Online booking", "Video consultations"],
    services: ["Web application development", "Product design", "Video integration"], stack: ["React", "Node.js", "PostgreSQL", "Twilio Video"],
  },
  {
    slug: "trailmate", name: "Trailmate", tagline: "Plan the trip together, not in fifty messages.",
    category: "Web apps", industry: "Travel tech", location: "Denver, USA", year: "2026", status: "concept", accent: "#ff8f6b",
    cover: photo("photo-1491582990992-68ec88e070a3", "A couple sitting on a rock above a lake"),
    gallery: [photo("photo-1539576776193-2c07122e5fee", "A man and woman sitting beside a cliff")],
    summary: "A collaborative trip planner: shared itineraries, map pins, split costs and offline access on the trail.",
    challenge: "Group trips were planned across chats, spreadsheets and screenshots.",
    approach: "One shared itinerary with votes, a map of every pin, cost splitting and offline mode for remote places.",
    highlights: ["Shared itineraries with voting", "Map of saved places", "Cost splitting", "Offline mode"],
    services: ["Web application development", "Product design", "PWA"], stack: ["Next.js", "Mapbox", "Supabase", "PWA"],
  },
  {
    slug: "inboxpilot", name: "InboxPilot", tagline: "An agency inbox that sorts, drafts and follows up.",
    category: "AI & automation", industry: "Agency operations", location: "London, UK", year: "2026", status: "concept", accent: "#9d8cff",
    cover: photo("photo-1515378791036-0648a3ef77b2", "A person using a laptop computer"),
    gallery: [photo("photo-1690264351371-b75a9a9bdbdd", "A man and a woman at a table with a laptop")],
    summary: "An AI email assistant that labels incoming mail, drafts replies in the agency's voice and logs every lead in the CRM.",
    challenge: "Account managers lost two hours a day to email triage.",
    approach: "Classification, reply drafts for approval and automatic CRM updates, with nothing sent without a human tap.",
    highlights: ["Automatic email labelling", "Drafts in your voice", "CRM logging", "Human approval before sending"],
    services: ["AI automation", "Workflow design", "CRM integration"], stack: ["OpenAI", "n8n", "Gmail API", "HubSpot"],
  },
  {
    slug: "orderflow", name: "Orderflow", tagline: "From Shopify order to packed box, with no copy-paste.",
    category: "AI & automation", industry: "E-commerce operations", location: "Leeds, UK", year: "2025", status: "concept", accent: "#ffd166",
    cover: photo("photo-1758691031621-f6870f9f998a", "A smiling man looking into an open cardboard box"),
    gallery: [photo("photo-1764696745397-42701a7efd3f", "A man pushing boxes on a cart down a street")],
    summary: "An automation that moves orders from Shopify to the warehouse, books couriers, updates stock and messages customers.",
    challenge: "A two-person team retyped every order into three systems.",
    approach: "Order routing rules, automatic label booking, stock sync and WhatsApp updates at each step.",
    highlights: ["Automatic order routing", "Courier label booking", "Stock sync across channels", "WhatsApp status updates"],
    services: ["Workflow automation", "API integration", "Operations audit"], stack: ["Shopify", "Make", "ShipStation", "WhatsApp API"],
  },
  {
    slug: "leadloop", name: "LeadLoop", tagline: "Every property lead answered in under a minute.",
    category: "AI & automation", industry: "Real estate", location: "Dubai, UAE", year: "2026", status: "concept", accent: "#4be3c0",
    cover: photo("photo-1690264321869-86e4ca12f262", "A man and a woman at a table with a laptop"),
    gallery: [photo("photo-1681569685378-3c18bf84b504", "Two men working at a table with laptops")],
    summary: "A lead automation for property agents: portal leads get an instant WhatsApp reply, qualification and a booked viewing.",
    challenge: "Leads went cold because agents replied hours later.",
    approach: "An AI assistant that answers instantly, asks budget and area, then books a viewing in the agent's calendar.",
    highlights: ["Instant WhatsApp replies", "AI lead qualification", "Calendar booking", "Weekly pipeline report"],
    services: ["AI chatbot development", "Workflow automation", "CRM integration"], stack: ["OpenAI", "WhatsApp API", "n8n", "Google Calendar"],
  },
  {
    slug: "callwise", name: "Callwise", tagline: "A voice receptionist that never puts a patient on hold.",
    category: "AI & automation", industry: "Healthcare", location: "Boston, USA", year: "2026", status: "concept", accent: "#7fdbff",
    cover: photo("photo-1587614297696-d150ef162d88", "A woman in a grey sweater using a laptop"),
    gallery: [photo("photo-1503945438517-f65904a52ce6", "A woman working beside a table on a laptop")],
    summary: "An AI phone receptionist for clinics that books, moves and confirms appointments, and passes urgent calls to staff.",
    challenge: "Busy clinics missed a third of incoming calls.",
    approach: "A natural voice agent connected to the booking system, with clear rules for when to hand over to a person.",
    highlights: ["24/7 call answering", "Booking and rescheduling", "Urgent call handoff", "Call summaries for staff"],
    services: ["AI voice agent", "Workflow automation", "Systems integration"], stack: ["OpenAI", "Twilio", "Python", "Booking API"],
  },
  {
    slug: "contentforge", name: "ContentForge", tagline: "One video in, a month of social posts out.",
    category: "AI & automation", industry: "Marketing", location: "Melbourne, Australia", year: "2025", status: "concept", accent: "#ff7ac6",
    cover: photo("photo-1661347561879-c9ab77bac89f", "A person wearing headphones at a computer"),
    gallery: [photo("photo-1508780709619-79562169bc64", "A person typing on a laptop")],
    summary: "An AI content pipeline that turns one long video into clips, captions, posts and a newsletter, ready for approval.",
    challenge: "The brand recorded great videos but had no time to repurpose them.",
    approach: "Automatic transcription, highlight detection, captioned clips and drafted posts in a single review board.",
    highlights: ["Highlight clip detection", "Captioned vertical clips", "Drafted posts and newsletter", "Approval board and scheduling"],
    services: ["AI automation", "Video editing", "Social content"], stack: ["OpenAI", "Whisper", "n8n", "Buffer"],
  },
  {
    slug: "ridge-and-co", name: "Ridge & Co.", tagline: "A menswear identity with a lookbook to match.",
    category: "Brand & video", industry: "Fashion", location: "Barcelona, Spain", year: "2026", status: "concept", accent: "#e0b27a",
    cover: photo("photo-1773650783807-38b453ffa865", "A young man in a scarf and jewellery sitting outdoors"),
    gallery: [photo("photo-1781106476750-a998963f98b6", "A young man on a white bench wearing sunglasses")],
    summary: "A brand identity and lookbook film for a Mediterranean menswear label: logo, type, colour, photography and reels.",
    challenge: "The label looked different on every channel.",
    approach: "A compact identity system, a lookbook shoot and a reel series cut to the same rhythm as the brand.",
    highlights: ["Logo and type system", "Lookbook film and photography", "Reel and story templates", "Packaging design"],
    services: ["Brand identity", "Video production", "Art direction"], stack: ["Figma", "Premiere Pro", "After Effects", "Lightroom"],
  },
];

/** Shown on the site: our live client websites and our playable game only (no concept builds). */
export const portfolio: PortfolioProject[] = allProjects.filter(project => project.status === "live" || project.status === "playable" || project.status === "soon");

export const featuredProject = portfolio[0];

/** Short names of our own games, playable ones first. Used by the home page cards and the review form. */
export const ourGames = portfolio.filter(project => project.category === "Games" && project.url)
  .sort((a, b) => Number(a.status === "soon") - Number(b.status === "soon"));
/** Games people can open today. Only these can be reviewed. */
export const gameNames = ourGames.filter(game => game.status === "playable").map(game => game.name.split(":")[0]);

export function getProject(slug: string) { return portfolio.find(project => project.slug === slug); }
