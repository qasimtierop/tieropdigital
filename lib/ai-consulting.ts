/** AI consulting: Tierop Digital's main service. All copy for /services/ai-consulting and the home page section. */
export const AI_CONSULTING_PATH = "/services/ai-consulting";
export const AI_CALL_PATH = `/contact?service=${encodeURIComponent("AI consulting")}`;

export const consultingSteps = [
  { title: "Discovery call", short: "You tell us how your business runs and what frustrates you.", detail: "A free call about your business: what you sell, who does what, and where the day gets stuck. We ask questions. We do not pitch tools.", get: "An honest answer on whether AI can help you now" },
  { title: "Find the bottlenecks", short: "We follow the work step by step and see where time and money leak.", detail: "We follow one job from the first inquiry to the final payment, look at the tools you already pay for, and talk to the people who do the repetitive work.", get: "A clear map of how work moves and where it gets stuck" },
  { title: "Write the roadmap", short: "You get a ranked plan: what to fix first, what to fix later, what to skip.", detail: "Every fix is ranked by how much it helps and how hard it is. Things that are not worth doing yet go on a list too, with the reason.", get: "A written plan in simple words, yours to keep" },
  { title: "Build the first fix", short: "We build one fix, connect it to your tools and test it on real work.", detail: "We start with one fix and agree how we will measure it before we begin. It connects to the tools you already use, and a person approves the important steps.", get: "One working system, measured against the number we agreed" },
  { title: "Train and improve", short: "Your team learns to use it, and we move to the next fix.", detail: "We show your team how to use it, check its work and correct it. When it runs well, we take the next item from the roadmap.", get: "A team that can run it without us in the room" },
];

export const departments = [
  { name: "Sales", today: "Leads from WhatsApp, Instagram and calls wait for hours. Some never get a reply.", fixed: "Every lead gets a quick first reply, lands in one list, and your team is reminded to follow up." },
  { name: "Customer support", today: "Your team types the same answers all day.", fixed: "An assistant answers common questions from your own information and passes the hard ones to a person." },
  { name: "Operations", today: "Orders are copied by hand between paper, WhatsApp and Excel.", fixed: "One entry updates every place, and you see late work before the customer calls." },
  { name: "Accounts", today: "Invoices and payments are matched by hand at the end of the month.", fixed: "Invoices are read and sorted every day, and overdue payments are flagged for a person to check." },
  { name: "Marketing", today: "Posts and reports wait until someone has free time.", fixed: "Drafts, captions and weekly reports are prepared for you to approve." },
  { name: "Hiring and staff", today: "CVs pile up, and new staff keep asking the same questions.", fixed: "CVs are organised for a person to review, and staff get answers from your own policies." },
];

/** Shown on the page as a labelled example, never as a real client's plan. */
export const sampleRoadmap = [
  { fix: "Reply to new messages within minutes", help: "High", effort: "Low", decision: "Do first" },
  { fix: "Move orders from chat into one sheet", help: "High", effort: "Medium", decision: "Next" },
  { fix: "Weekly sales and stock report", help: "Medium", effort: "Low", decision: "Next" },
  { fix: "Let AI set the prices", help: "Low", effort: "High", decision: "Not now", reason: "Too little sales data so far" },
];

export const promises = [
  { title: "Process first, tools second.", text: "We do not suggest a tool until we have seen how the work is done." },
  { title: "Not everything needs AI.", text: "Sometimes the fix is a better form, or a tool you already pay for. We will say so." },
  { title: "No made up savings.", text: "We agree what to measure before we build, then show you the real result." },
  { title: "People stay in charge.", text: "Messages, payments and decisions that matter can wait for a person to approve." },
];

export const consultingFaqs = [
  { question: "What does an AI consultant do?", answer: "We learn how your business works, find the tasks that waste time or lose customers, and plan which ones AI should take. Then we build it and train your team. You get a working system, not only advice." },
  { question: "Do I need to understand AI?", answer: "No. You know your business, and that is what we need from you. We explain everything in simple words, in Urdu or English." },
  { question: "Is the first call free?", answer: "Yes. After the call we send a written plan and quote. Nothing starts until you approve it." },
  { question: "Is my business too small?", answer: "If your team repeats the same task every day, there may be something to fix. If there is not, we will tell you on the free call." },
  { question: "Will AI replace my staff?", answer: "That is not the goal. We take away the repeated work so your team has time for customers and decisions." },
  { question: "What about my private data?", answer: "Before we connect anything, we agree which information the AI may see. Anything sensitive stays out unless you approve it." },
  { question: "Can you guarantee how much I will save?", answer: "No one honestly can before seeing the work. We agree one number to measure, test on real work and show you the result." },
];

/** What we build once the roadmap is clear. */
export const buildSlugs = ["ai-automation", "ai-chatbot-development", "llm-rag-development", "web-application-development"];
/** Everything else we do, linked under the home page section. */
export const alsoSlugs = ["website-development", "shopify-development", "web-application-development", "game-development", "graphic-design-branding", "video-editing-ai-video", "seo-growth-services"];

export const survey = {
  url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  source: "McKinsey Global Survey, The state of AI in 2026 (1,719 people, 97 nations)",
};
