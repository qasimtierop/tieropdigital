import type { ServiceCategory } from "./content";

/** Service pages: short and to the point. Logos are the real tools used for each service. */
export type ServicePage = {
  slug: string;
  title: string;
  category: Exclude<ServiceCategory, "All services">;
  icon: string;
  /** One short line. */
  description: string;
  keywords: string[];
  /** Official logos of the tools this service uses (white tile, like the Offers page). */
  logos: { src: string; name: string }[];
  /** What the client gets: one short line each. */
  deliverables: string[];
  /** How it works: three short steps. */
  steps: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

const O = (file: string, name: string) => ({ src: `/assets/offers/${file}.svg`, name });
const S = (file: string, name: string) => ({ src: `/assets/services/${file}.svg`, name });

export const servicePages: ServicePage[] = [
  {
    // Main service. Its page is app/services/ai-consulting/page.tsx, with the full copy in lib/ai-consulting.ts.
    slug: "ai-consulting", title: "AI consulting", category: "AI & automation", icon: "growth",
    description: "We learn how your business runs, find what slows it down, and fix it with AI. Roadmap first, then we build it with your team.",
    keywords: ["AI consulting services", "AI consultant Pakistan", "AI consulting for small business", "AI audit and roadmap", "business process automation consultant"],
    logos: [O("chatgpt", "ChatGPT"), O("claude", "Claude"), S("n8n", "n8n")],
    deliverables: ["Free discovery call", "Map of your bottlenecks", "Written AI roadmap", "First fix built and tested", "Training for your team"],
    steps: ["We learn how your business runs.", "We find the bottlenecks and write the roadmap.", "We build the first fix and train your team."],
    useCases: ["Slow replies to leads", "Too much copy and paste", "Not sure where to start with AI"],
    faqs: [{ question: "Do I need to understand AI?", answer: "No. You know your business, and that is what we need from you." }],
    related: ["ai-automation", "ai-chatbot-development", "web-application-development"],
  },
  {
    slug: "website-development", title: "Website & Webflow development", category: "Development", icon: "web",
    description: "Fast, modern business websites in Webflow or Next.js that bring you inquiries.",
    keywords: ["website development services", "Webflow development", "responsive website design", "business website design"],
    logos: [S("webflow", "Webflow"), S("nextjs", "Next.js"), S("react", "React")],
    deliverables: ["Custom design in your brand style", "Works perfectly on phone and laptop", "Contact form and WhatsApp button", "Basic SEO set up from day one", "Pages you can edit yourself"],
    steps: ["You tell us about your business and share any examples you like.", "We design the home page and you approve it.", "We build the full site, test it and put it live."],
    useCases: ["New business website", "Redesign of an old website", "Landing page for one offer"],
    faqs: [
      { question: "Webflow or a custom website?", answer: "Webflow is great for sites you edit often. Next.js is better when you need custom features. We suggest the right one after a quick call." },
      { question: "Can I edit it after launch?", answer: "Yes. We set up editable pages and show you how to update them." },
    ], related: ["web-application-development", "seo-growth-services", "graphic-design-branding"],
  },
  {
    slug: "web-application-development", title: "Custom web applications", category: "Development", icon: "app",
    description: "Dashboards, portals and booking or order systems that replace your spreadsheets and paper registers.",
    keywords: ["custom web application development", "full-stack development", "MERN stack development", "Supabase development"],
    logos: [S("react", "React"), S("nextjs", "Next.js"), S("supabase", "Supabase")],
    deliverables: ["Staff logins with roles and permissions", "All your records in one secure place", "Reports with Excel export", "Works on phone and laptop", "Full source code handed over"],
    steps: ["We map how your business works today.", "We build the main screens first so you can try them early.", "We add the rest, test with your team and launch."],
    useCases: ["Fleet or transport management", "Booking and order systems", "Customer or staff portals"],
    faqs: [
      { question: "Have you built one before?", answer: "Yes. The Gujjar Brother Transport web app in our portfolio runs a full fleet office." },
      { question: "Who owns the code?", answer: "You do. The full source code is handed over at the end." },
    ], related: ["ai-consulting", "ai-automation", "website-development"],
  },
  {
    slug: "shopify-development", title: "Shopify & e-commerce", category: "Development", icon: "shop",
    description: "Shopify stores that look premium and make buying easy.",
    keywords: ["Shopify store design", "Shopify theme customization", "Shopify redesign", "e-commerce development"],
    logos: [S("shopify", "Shopify")],
    deliverables: ["Store set up or redesign", "Custom theme sections", "Products, collections and menus organised", "Payments and shipping set up", "Mobile friendly checkout"],
    steps: ["We review your products and current store.", "We design the home, collection and product pages.", "We test the full buying journey and launch."],
    useCases: ["First online store", "Redesign of an existing store", "Store with confusing navigation"],
    faqs: [
      { question: "Can you edit my current theme?", answer: "Yes. Often a few custom sections are enough, without a full rebuild." },
      { question: "Are Shopify and app fees included?", answer: "No. Platform and app fees are paid to Shopify directly. We list them before we start." },
    ], related: ["website-development", "graphic-design-branding", "seo-growth-services"],
  },
  {
    slug: "ai-automation", title: "AI & business automation", category: "AI & automation", icon: "automation",
    description: "Let tools do the repetitive work: leads replied to, data copied between apps and tasks routed automatically.",
    keywords: ["AI automation services", "business process automation", "workflow automation", "API integration services"],
    logos: [S("n8n", "n8n"), S("zapier", "Zapier"), S("make", "Make")],
    deliverables: ["New leads replied to and saved automatically", "Data synced between your apps", "AI that sorts, summarises or drafts replies", "Alerts when something needs a person"],
    steps: ["We list the tasks your team repeats every day.", "We automate one task first and test it.", "We add more once it runs smoothly."],
    useCases: ["Replying to new leads fast", "Copying orders or forms into sheets", "Sorting support messages"],
    faqs: [
      { question: "Can you connect my current tools?", answer: "Usually yes, if the tool has an API or an integration. We check before we promise." },
      { question: "What if the AI makes a mistake?", answer: "Important steps can wait for a person to approve before anything is sent or saved." },
    ], related: ["ai-consulting", "ai-chatbot-development", "llm-rag-development"],
  },
  {
    slug: "ai-chatbot-development", title: "AI chatbot development", category: "AI & automation", icon: "chat",
    description: "AI chatbots for your website or WhatsApp that answer customers 24/7 from your own information.",
    keywords: ["AI chatbot development", "website chatbot development", "customer support chatbot", "custom AI assistant"],
    logos: [O("chatgpt", "ChatGPT"), S("whatsapp", "WhatsApp")],
    deliverables: ["Chatbot trained on your services and FAQs", "Website or WhatsApp chat", "Collects leads and contact details", "Hands over to your team when needed"],
    steps: ["You share your common customer questions.", "We build and test the bot with real questions.", "We add it to your website or WhatsApp."],
    useCases: ["Answering common questions", "Collecting project inquiries", "After hours customer support"],
    faqs: [
      { question: "Can it answer from my own documents?", answer: "Yes. It answers from the information you approve, and says so when it does not know." },
      { question: "Can it be added to my current website?", answer: "Usually yes. We check your platform first." },
    ], related: ["ai-consulting", "ai-automation", "llm-rag-development"],
  },
  {
    slug: "llm-rag-development", title: "LLM & RAG development", category: "AI & automation", icon: "database",
    description: "AI assistants that answer from your own documents and policies instead of guessing.",
    keywords: ["LLM development services", "RAG development", "retrieval augmented generation", "AI knowledge base development"],
    logos: [O("chatgpt", "ChatGPT"), O("claude", "Claude"), O("gemini", "Gemini")],
    deliverables: ["Your documents prepared and indexed", "Answers with the source shown", "Access rules so staff see only what they should", "Tested on real questions before launch"],
    steps: ["You choose the documents the assistant should use.", "We build a first version and test it on real questions.", "We improve it and connect it to your team's tools."],
    useCases: ["Staff help desk", "Searching policies and reports", "Product documentation assistant"],
    faqs: [
      { question: "Is this the same as training a new model?", answer: "No. RAG looks up your documents at answer time, so it stays up to date without retraining." },
      { question: "Will it never be wrong?", answer: "No AI is perfect. Showing the source with every answer makes mistakes easy to spot." },
    ], related: ["ai-consulting", "ai-automation", "ai-chatbot-development"],
  },
  {
    slug: "chatgpt-gemini-services", title: "ChatGPT & Gemini access", category: "AI & automation", icon: "spark",
    description: "ChatGPT for PKR 1,000 for one month (crazy offer). Gemini for PKR 1,000 for 3 months.",
    keywords: ["ChatGPT Pakistan price", "ChatGPT monthly access", "Gemini 3 month package", "Gemini price Pakistan"],
    logos: [O("chatgpt", "ChatGPT"), O("gemini", "Gemini")],
    deliverables: ["ChatGPT: single user, 1 month, PKR 1,000", "Gemini: 3 months, PKR 1,000", "Plan details confirmed before you pay", "Help with activation on WhatsApp"],
    steps: ["Pick ChatGPT or Gemini.", "Message us on WhatsApp to confirm the plan.", "Pay and get activated."],
    useCases: ["Students and freelancers", "Writing and research", "Everyday work help"],
    faqs: [
      { question: "Which features are included?", answer: "We confirm the exact plan and features with you on WhatsApp before you pay." },
      { question: "Is this a custom chatbot?", answer: "No. These are access packages. A custom chatbot is a separate project." },
    ], related: ["ai-chatbot-development", "ai-automation", "llm-rag-development"],
  },
  {
    slug: "graphic-design-branding", title: "Graphic design & branding", category: "Creative", icon: "design",
    description: "Logos, brand identity and social media designs that make your business look professional.",
    keywords: ["graphic design services", "brand identity design", "social media design", "marketing design agency"],
    logos: [O("canva", "Canva"), O("adobe", "Adobe"), S("figma", "Figma")],
    deliverables: ["Logo design or refresh", "Brand colours and fonts", "Social media posts and banners", "Editable files delivered"],
    steps: ["You tell us about your brand and audience.", "We share first designs for your feedback.", "We finalise and deliver all files."],
    useCases: ["New business identity", "Consistent social media posts", "Campaign or launch graphics"],
    faqs: [
      { question: "Can you work with my current logo?", answer: "Yes. We can design new posts and graphics in your existing style." },
      { question: "Do I get editable files?", answer: "Yes. Editable files and final exports are included." },
    ], related: ["video-editing-ai-video", "website-development", "shopify-development"],
  },
  {
    slug: "video-editing-ai-video", title: "Video editing & AI video", category: "Creative", icon: "video",
    description: "Reels, ads and product videos edited to keep people watching, plus AI video when it fits.",
    keywords: ["video editing services", "AI video production", "motion graphics services", "short-form video editing"],
    logos: [O("capcut", "CapCut"), O("adobe", "Adobe"), O("heygen", "HeyGen")],
    deliverables: ["Reels and short videos", "Captions, music and motion text", "AI avatar and AI video", "Sizes for Instagram, TikTok and YouTube"],
    steps: ["You send footage or tell us the idea.", "We send the first cut.", "We polish it after your feedback and deliver."],
    useCases: ["Instagram and TikTok reels", "Product and ad videos", "AI spokesperson videos"],
    faqs: [
      { question: "Can you edit my own footage?", answer: "Yes. Send your clips and we cut them into a finished video." },
      { question: "Are captions included?", answer: "Yes, captions and the sizes you need are included." },
    ], related: ["graphic-design-branding", "shopify-development", "seo-growth-services"],
  },
  {
    slug: "seo-growth-services", title: "SEO & digital growth", category: "Growth", icon: "growth",
    description: "Get found on Google: technical SEO, link building, content strategy and faster pages.",
    keywords: ["technical SEO services", "on-page SEO services", "SEO content strategy", "link building services"],
    logos: [O("google", "Google"), S("googlesearchconsole", "Google Search Console"), S("googleanalytics", "Google Analytics")],
    deliverables: ["Full SEO audit", "Technical SEO fixes", "Link building", "Content strategy and service pages", "Monthly progress report"],
    steps: ["We audit your site and competitors.", "We fix the biggest problems first.", "We build content and links, then report progress."],
    useCases: ["Website not showing on Google", "New website that needs traffic", "Site with slow or broken pages"],
    faqs: [
      { question: "Can you guarantee first place on Google?", answer: "No one honestly can. We focus on the work that improves rankings over time and show you the results." },
      { question: "How long until I see results?", answer: "Usually a few months, depending on your competition." },
    ], related: ["website-development", "shopify-development", "graphic-design-branding"],
  },
  {
    slug: "wordpress-development", title: "WordPress development", category: "Development", icon: "wordpress",
    description: "WordPress and WooCommerce websites that load fast and are easy to update yourself.",
    keywords: ["WordPress development", "WordPress website design", "WooCommerce development", "WordPress speed optimization"],
    logos: [S("wordpress", "WordPress"), S("elementor", "Elementor"), S("woocommerce", "WooCommerce")],
    deliverables: ["Custom theme or page builder design", "WooCommerce store set up", "Speed and security fixes", "Backups and updates", "Easy editing walkthrough"],
    steps: ["We review your site or content.", "We build on a test copy you can check.", "We put it live once you approve."],
    useCases: ["New WordPress website", "Slow or broken WordPress site", "WooCommerce store"],
    faqs: [
      { question: "Can you fix my existing WordPress site?", answer: "Yes. We fix what is slow or broken instead of rebuilding without reason." },
      { question: "Can I edit the site myself?", answer: "Yes, from the normal WordPress dashboard. We show you how." },
    ], related: ["website-development", "shopify-development", "seo-growth-services"],
  },
  {
    slug: "game-development", title: "Game development", category: "Development", icon: "game",
    description: "PC and browser games and 3D worlds, built in Godot and published to platforms like VIVERSE.",
    keywords: ["game development", "Godot game development", "3D world development", "browser game development"],
    logos: [S("godot", "Godot"), S("blender", "Blender")],
    deliverables: ["Game idea and controls", "3D levels and characters", "Gameplay, missions and menus", "Windows and web builds", "Publishing on VIVERSE"],
    steps: ["We agree the idea and build a small playable version.", "You play it and give feedback.", "We add levels and features and publish."],
    useCases: ["Virtual campus or venue", "Branded browser game", "Indie PC game"],
    faqs: [
      { question: "Have you published a game?", answer: "Yes. UMT Life: Campus Simulator is live on VIVERSE and plays in your browser." },
      { question: "Which engine do you use?", answer: "Mostly Godot, with 3D models made in Blender." },
    ], related: ["web-application-development", "video-editing-ai-video", "graphic-design-branding"],
  },
  {
    slug: "upwork-profile-optimization", title: "Upwork profile optimization", category: "Growth", icon: "profile",
    description: "An Upwork profile that gets more views, invites and interviews.",
    keywords: ["Upwork profile optimization", "Upwork profile writing", "freelancer profile optimization", "Upwork proposal help"],
    logos: [S("upwork", "Upwork")],
    deliverables: ["New title and overview", "Portfolio and skills set up", "Specialized profiles", "Proposal templates"],
    steps: ["We review your profile and target jobs.", "We rewrite every section.", "We adjust it after two weeks of real results."],
    useCases: ["New freelancer with no jobs yet", "Profile with views but no invites", "Changing your niche"],
    faqs: [
      { question: "Can you guarantee jobs?", answer: "No one honestly can. A better profile and proposals improve your chances." },
      { question: "Do you need my password?", answer: "No. We give you the new text and you make the changes, or we do it together on a call." },
    ], related: ["seo-growth-services", "graphic-design-branding", "video-editing-ai-video"],
  },
  {
    slug: "crypto-trading-advisory", title: "Crypto trading advisory", category: "Advisory", icon: "crypto",
    description: "Free crypto guidance from Mehar Mudassir Riaz, our Head of Operations and an official Binance ambassador.",
    keywords: ["crypto trading advisory", "Binance ambassador", "crypto trading guidance", "how to use Binance"],
    logos: [S("binance", "Binance")],
    deliverables: ["Setting up Binance step by step", "Keeping your account secure", "Risk management basics", "Reading charts and planning trades"],
    steps: ["Book a free session.", "Tell us your experience and goals.", "We guide you through what matters for you."],
    useCases: ["Complete beginners", "First time on Binance", "Traders who want a risk plan"],
    faqs: [
      { question: "Is this financial advice?", answer: "No. It is educational guidance. Crypto is risky and every decision is yours." },
      { question: "Will you ask for my password or funds?", answer: "Never. We never ask for passwords, seed phrases or money to trade for you." },
    ], related: ["upwork-profile-optimization", "seo-growth-services", "ai-automation"],
  },
];


export const aiAccessPackages = [
  { name: "ChatGPT", price: 1000, months: 1, duration: "1 month", label: "PERSONAL AI / SINGLE USER" },
  { name: "Gemini", price: 1000, months: 3, duration: "3 months", label: "MORE POSSIBILITIES / 3 MONTHS" },
] as const;

export function getService(slug: string) { return servicePages.find(service => service.slug === slug); }
