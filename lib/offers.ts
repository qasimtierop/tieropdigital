import type { OfferIcon } from "@/components/offer-art";

/** Current Tierop Digital offers. Prices are in Pakistani rupees. */
export type OfferCategory = "ai" | "creative" | "watch-learn" | "games-social";

export type Offer = {
  id: string;
  name: string;
  /** Who makes the app, shown under the name. */
  maker?: string;
  tag: string;
  description: string;
  features: string[];
  price: number;
  regularPrice?: number;
  unit: string;
  accent: string;
  hot?: boolean;
  /** Not available right now: card shows "Out of stock" and ordering is replaced by a "tell me when it's back" message. */
  outOfStock?: boolean;
  /** Short label on the card, e.g. "Hot selling". */
  badge?: string;
  message: string;
  href?: string;
  /** Official app icon(s) in /public/assets/offers. */
  logos?: string[];
  /** Text mark used when no official icon is available. */
  mark?: string;
  icon?: OfferIcon;
  image?: string;
  category?: OfferCategory;
};

export const offerCategories: { id: OfferCategory; label: string; title: string; intro: string }[] = [
  { id: "ai", label: "AI Tools", title: "AI tools", intro: "Chat, research, write and make video with the leading AI apps." },
  { id: "creative", label: "Design & Video", title: "Design & video editing", intro: "Pro plans for posts, thumbnails, Reels and full creative projects." },
  { id: "watch-learn", label: "Watch & Learn", title: "Watch & learn", intro: "Ad-free YouTube and online courses with certificates." },
  { id: "games-social", label: "Games & Social", title: "Games & social growth", intro: "PC games ready to play and packages to grow your social media." },
];

const appOffers: Offer[] = [
  // AI tools
  { id: "chatgpt", category: "ai", badge: "Crazy offer", logos: ["/assets/offers/chatgpt.svg"], name: "ChatGPT", maker: "OpenAI", tag: "Single user · 1 month", description: "OpenAI's assistant for writing, research, study and coding. Ask anything in English or Urdu and get clear answers in seconds.", features: ["Write emails, posts and assignments", "Upload files and images to analyse", "Voice chat and image creation"], price: 1000, regularPrice: 5700, unit: "for 1 month", accent: "#10a37f", hot: true, message: "Hello Tierop Digital, I want the ChatGPT crazy offer: PKR 1,000 for 1 month. Please confirm plan details and activation." },
  { id: "claude", outOfStock: true, category: "ai", badge: "New", logos: ["/assets/offers/claude.svg"], name: "Claude", maker: "Anthropic", tag: "Single user", description: "Anthropic's AI assistant for writing, research, coding and long documents.", features: ["Strong at writing and coding", "Reads long PDFs and files", "Single user plan"], price: 2500, unit: "single user", accent: "#d97757", hot: true, message: "Hello Tierop Digital, I am interested in Claude (PKR 2,500, single user). Please confirm plan details and activation." },
  { id: "gemini", outOfStock: true, category: "ai", logos: ["/assets/offers/gemini.svg"], name: "Gemini", maker: "Google", tag: "Google AI · 3 months", description: "Google's AI assistant, built into the Google apps you already use. Three months of access for one low price.", features: ["Chat, research and summarise", "Works with Gmail, Docs and Drive", "Understands long files and images"], price: 1000, unit: "for 3 months", accent: "#4e8cff", message: "Hello Tierop Digital, I am interested in the Gemini package: PKR 1,000 for 3 months. Please confirm plan details and activation." },
  { id: "veo3-ultra", category: "ai", logos: ["/assets/offers/google.svg"], name: "Google Veo 3 Ultra", maker: "Google AI Ultra", tag: "AI video · 45,000 credits", description: "Google's top plan with Veo 3, the text-to-video model that makes realistic clips with sound. Type a scene and get a video.", features: ["Text-to-video with built-in audio", "45,000 AI credits for the month", "Flow filmmaking tool included"], price: 1500, unit: "for 1 month", accent: "#4285f4", hot: true, message: "Hello Tierop Digital, I am interested in Google Veo 3 Ultra (PKR 1,500 for 1 month). Please confirm plan details and activation." },
  { id: "heygen", category: "ai", logos: ["/assets/offers/heygen.svg"], name: "HeyGen AI", maker: "HeyGen", tag: "AI video · Creator plan", description: "Turn a script into a presenter video with no camera or studio. Ideal for ads, explainers and social media.", features: ["AI avatars and talking photos", "Clone your own voice", "Translate videos into other languages"], price: 1300, unit: "for 1 month", accent: "#7c5cff", hot: true, message: "Hello Tierop Digital, I am interested in HeyGen AI (PKR 1,300 for 1 month). Please confirm plan details and activation." },
  { id: "stealthwriter", category: "ai", mark: "SW", name: "StealthWriter", maker: "AI humanizer", tag: "AI writing · Monthly", description: "Rewrites AI-generated text so it reads naturally, like a person wrote it, while keeping your meaning.", features: ["Humanize AI drafts in one click", "Basic or Standard plan", "Keeps your original meaning"], price: 1800, unit: "for 1 month", accent: "#e8e8e8", message: "Hello Tierop Digital, I am interested in StealthWriter (PKR 1,800 for 1 month). Please confirm plan details and activation." },
  { id: "muse-ai", category: "ai", mark: "M", name: "Muse AI", maker: "AI tool", tag: "AI tool · Monthly", description: "Muse AI access for one month. Tell us what you need it for and we confirm the right plan before you pay.", features: ["Full monthly access", "Plan confirmed before payment", "Activation help on WhatsApp"], price: 700, unit: "for 1 month", accent: "#ffb84d", message: "Hello Tierop Digital, I am interested in Muse AI (PKR 700 for 1 month). Please confirm plan details and activation." },
  // Design & video
  { id: "canva-pro", category: "creative", logos: ["/assets/offers/canva.svg"], name: "Canva Pro", maker: "Canva", tag: "Design · Monthly", description: "Design posts, thumbnails, logos and presentations with Canva's full Pro library unlocked.", features: ["Premium templates, photos and fonts", "One-click background remover", "Brand Kit and Magic Resize"], price: 500, unit: "for 1 month", accent: "#00c4cc", hot: true, message: "Hello Tierop Digital, I am interested in Canva Pro (PKR 500 for 1 month). Please confirm plan details and activation." },
  { id: "capcut-pro", category: "creative", logos: ["/assets/offers/capcut.svg"], name: "CapCut Pro", maker: "CapCut", tag: "Video editing · Monthly", description: "Edit Reels, TikToks and YouTube videos on your phone or PC with all the Pro tools unlocked.", features: ["Premium effects, filters and transitions", "Auto captions and AI tools", "Works on mobile and desktop"], price: 900, unit: "for 1 month", accent: "#2ee6d6", message: "Hello Tierop Digital, I am interested in CapCut Pro (PKR 900 for 1 month). Please confirm plan details and activation." },
  { id: "adobe-cc", category: "creative", logos: ["/assets/offers/adobe.svg"], name: "Adobe Creative Cloud", maker: "Adobe", tag: "All apps · Monthly", description: "The professional creative suite for photo, design and video work, in one plan.", features: ["Photoshop and Lightroom for photos", "Illustrator for logos and vectors", "Premiere Pro and After Effects for video"], price: 3500, unit: "for 1 month", accent: "#ff3d2e", message: "Hello Tierop Digital, I am interested in Adobe Creative Cloud (PKR 3,500 for 1 month). Please confirm plan details and activation." },
  // Watch & learn
  { id: "youtube-premium", outOfStock: true, category: "watch-learn", logos: ["/assets/offers/youtube.svg"], name: "YouTube Premium", maker: "Google", tag: "Ad-free · Monthly", description: "Watch and listen without interruptions, on your phone, laptop or TV.", features: ["No ads on any video", "Background and screen-off play", "Downloads plus YouTube Music Premium"], price: 600, unit: "for 1 month", accent: "#ff0033", message: "Hello Tierop Digital, I am interested in YouTube Premium (PKR 600 for 1 month). Please confirm plan details and activation." },
  { id: "udemy", category: "watch-learn", logos: ["/assets/offers/udemy.svg"], name: "Udemy", maker: "Udemy", tag: "Courses · Monthly", description: "Learn practical skills from expert-led video courses, from design and coding to marketing and business.", features: ["Thousands of video courses", "Learn at your own pace", "On mobile and desktop"], price: 1000, unit: "for 1 month", accent: "#a435f0", message: "Hello Tierop Digital, I am interested in Udemy (PKR 1,000 for 1 month). Please confirm plan details and activation." },
  { id: "coursera", category: "watch-learn", logos: ["/assets/offers/coursera.svg"], name: "Coursera Plus", maker: "Coursera", tag: "Courses · Certificates", description: "Courses and certificates from top universities and companies such as Google and IBM.", features: ["University and industry courses", "Shareable certificates", "Professional certificate programs"], price: 2500, unit: "for 1 month", accent: "#2a73cc", message: "Hello Tierop Digital, I am interested in Coursera (PKR 2,500 for 1 month). Please confirm plan details and activation." },
  // Games & social
  { id: "pc-games", category: "games-social", icon: "game", name: "PC Games", maker: "Popular titles", tag: "New offer", description: "Popular PC games set up and ready to play. Message us for the current game list.", features: ["Ask for the latest game list", "Help with installation", "Price is per game"], price: 300, unit: "per game", accent: "#7cf0a8", hot: true, message: "Hello Tierop Digital, I am interested in the PC Games offer (PKR 300 per game). Please share the game list." },
  { id: "social-likes", category: "games-social", logos: ["/assets/offers/instagram.svg", "/assets/offers/tiktok.svg", "/assets/offers/facebook.svg"], name: "Social Media Likes", maker: "Instagram · TikTok · Facebook", tag: "Per package", description: "Give a new post a stronger start with a likes package on the platform you choose.", features: ["Instagram, TikTok or Facebook", "Tell us the post you want boosted", "Package details on WhatsApp"], price: 100, unit: "per package", accent: "#ff5c8a", message: "Hello Tierop Digital, I am interested in the Social Media Likes offer (PKR 100). Please share the details." },
  { id: "social-followers", category: "games-social", logos: ["/assets/offers/instagram.svg", "/assets/offers/tiktok.svg", "/assets/offers/facebook.svg"], name: "Social Media Followers", maker: "Instagram · TikTok · Facebook", tag: "Grow your profile", description: "Build your audience with a followers package for your social media account.", features: ["Instagram, TikTok or Facebook", "Grow a new or existing profile", "Package details on WhatsApp"], price: 1000, unit: "per package", accent: "#b392ff", hot: true, message: "Hello Tierop Digital, I am interested in the Social Media Followers offer (PKR 1,000). Please share the details." },
];

export const offers: Offer[] = appOffers;
