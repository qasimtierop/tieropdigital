/** AI consulting: Tierop Digital's main service. All copy for /services/ai-consulting and the home page section. Keep it short. */
export const AI_CONSULTING_PATH = "/services/ai-consulting";
export const AI_CALL_PATH = `/contact?service=${encodeURIComponent("AI consulting")}`;

export const consultingSteps = [
  { title: "Free call", text: "Tell us where you lose time or customers." },
  { title: "Clear plan", text: "We show you what to fix first, with a written quote." },
  { title: "We build it", text: "We set it up, test it and train your team." },
];

export const fixes = [
  { problem: "Leads wait for hours", fix: "Every lead gets a fast reply" },
  { problem: "Same questions all day", fix: "An AI assistant answers them" },
  { problem: "Orders copied by hand", fix: "One entry updates everything" },
  { problem: "Invoices pile up", fix: "Sorted daily, late payments flagged" },
  { problem: "No time for posts and reports", fix: "Drafts ready for you to approve" },
];

export const consultingFaqs = [
  { question: "Is the first call really free?", answer: "Yes. Nothing starts until you approve the plan and quote." },
  { question: "Do I need to understand AI?", answer: "No. You know your business. We handle the AI." },
  { question: "Is my business too small?", answer: "If your team repeats the same task every day, we can probably help. If not, we will tell you on the call." },
  { question: "Is my data safe?", answer: "You decide what the AI can see before we connect anything." },
];
