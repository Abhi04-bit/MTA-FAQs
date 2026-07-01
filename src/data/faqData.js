export const faqCategories = [
  { id: "general", name: "General", icon: "Rocket", count: 5 },
  { id: "hiring-experts", name: "Hiring Experts", icon: "UserCheck", count: 7 },
  { id: "marketing-services", name: "Marketing Services", icon: "Megaphone", count: 5 },
  { id: "expert-profiles", name: "Expert Profiles", icon: "User", count: 4 },
  { id: "registration", name: "Registration", icon: "UserPlus", count: 4 },
  { id: "search-discovery", name: "Search & Discovery", icon: "Search", count: 5 },
  { id: "projects-collaboration", name: "Projects & Collaboration", icon: "GitBranch", count: 6 },
  { id: "payments", name: "Payments", icon: "CreditCard", count: 2 },
  { id: "security-privacy", name: "Security & Privacy", icon: "Lock", count: 2 },
  { id: "support", name: "Support", icon: "LifeBuoy", count: 3 },
  { id: "for-experts", name: "For Experts", icon: "Award", count: 5 },
  { id: "platform", name: "Platform", icon: "Monitor", count: 2 }
];

export const faqData = [
  // General
  {
    id: "gen-1",
    category: "general",
    question: "What is MarTechAdda?",
    answer: "MarTechAdda is a platform that helps businesses discover and connect with verified marketing experts, consultants, and agencies based on their expertise and business needs.",
    keywords: ["what is", "about", "introduction", "platform", "agency"],
    likes: 12,
    dislikes: 0
  },
  {
    id: "gen-2",
    category: "general",
    question: "Who can use MarTechAdda?",
    answer: "Businesses, startups, enterprises, marketing agencies, freelancers, consultants, and professionals looking for marketing opportunities can use the platform.",
    keywords: ["who can use", "audience", "startups", "freelancers", "agencies"],
    likes: 8,
    dislikes: 0
  },
  {
    id: "gen-3",
    category: "general",
    question: "Is MarTechAdda a marketing agency?",
    answer: "No. MarTechAdda is a discovery platform that connects businesses with marketing experts.",
    keywords: ["agency", "about", "platform"],
    likes: 15,
    dislikes: 1
  },
  {
    id: "gen-4",
    category: "general",
    question: "How is MarTechAdda different from freelancer marketplaces?",
    answer: "MarTechAdda focuses on verified marketing professionals, curated profiles, and expertise-based discovery rather than general freelancing.",
    keywords: ["freelancer", "marketplaces", "difference", "comparison"],
    likes: 22,
    dislikes: 0
  },
  {
    id: "gen-5",
    category: "general",
    question: "Is MarTechAdda free to use?",
    answer: "Businesses can explore experts on the platform. Some premium features may vary depending on the available plans.",
    keywords: ["free", "pricing", "cost", "plans"],
    likes: 19,
    dislikes: 2
  },

  // Hiring Experts
  {
    id: "he-1",
    category: "hiring-experts",
    question: "How do I hire a marketing expert?",
    answer: "Browse experts, compare profiles, review their experience, and connect with the one that best matches your business needs.",
    keywords: ["how to hire", "hire expert", "process"],
    likes: 14,
    dislikes: 0
  },
  {
    id: "he-2",
    category: "hiring-experts",
    question: "How do I know an expert is genuine?",
    answer: "Experts go through a verification process before being listed on the platform.",
    keywords: ["verification", "genuine", "trust", "verified"],
    likes: 27,
    dislikes: 0
  },
  {
    id: "he-3",
    category: "hiring-experts",
    question: "Can I compare multiple experts before hiring?",
    answer: "Yes. You can review multiple profiles before making a decision.",
    keywords: ["compare", "profiles", "multiple experts"],
    likes: 11,
    dislikes: 0
  },
  {
    id: "he-4",
    category: "hiring-experts",
    question: "Can startups use MarTechAdda?",
    answer: "Yes. The platform is suitable for startups, SMEs, and large organizations.",
    keywords: ["startups", "smes", "businesses"],
    likes: 16,
    dislikes: 1
  },
  {
    id: "he-5",
    category: "hiring-experts",
    question: "Can I hire both agencies and individual consultants?",
    answer: "Yes. Businesses can connect with agencies, consultants, and freelancers.",
    keywords: ["agencies", "consultants", "freelancers", "hire"],
    likes: 20,
    dislikes: 0
  },
  {
    id: "he-6",
    category: "hiring-experts",
    question: "Can I contact multiple experts at the same time?",
    answer: "Yes. This allows you to compare proposals and choose the best fit.",
    keywords: ["contact", "multiple experts", "proposals"],
    likes: 18,
    dislikes: 1
  },
  {
    id: "he-7",
    category: "hiring-experts",
    question: "Does MarTechAdda guarantee project success?",
    answer: "No. MarTechAdda facilitates connections, while project outcomes depend on agreements between businesses and experts.",
    keywords: ["guarantee", "project success", "outcomes"],
    likes: 25,
    dislikes: 3
  },

  // Marketing Services
  {
    id: "ms-1",
    category: "marketing-services",
    question: "What marketing services are available on MarTechAdda?",
    answer: "Services include SEO, Social Media Marketing, Performance Marketing, Branding, Content Marketing, Paid Advertising, Email Marketing, Website Marketing, AI Marketing, and Marketing Automation.",
    keywords: ["services", "seo", "social media", "branding", "ai marketing"],
    likes: 31,
    dislikes: 0
  },
  {
    id: "ms-2",
    category: "marketing-services",
    question: "Can I hire experts for one-time projects?",
    answer: "Yes.",
    keywords: ["one-time projects", "short-term"],
    likes: 9,
    dislikes: 0
  },
  {
    id: "ms-3",
    category: "marketing-services",
    question: "Can I hire experts for long-term projects?",
    answer: "Yes.",
    keywords: ["long-term", "ongoing"],
    likes: 15,
    dislikes: 0
  },
  {
    id: "ms-4",
    category: "marketing-services",
    question: "Can experts specialize in specific industries?",
    answer: "Yes. Many experts focus on industries such as healthcare, education, technology, real estate, finance, and e-commerce.",
    keywords: ["industries", "specialize", "healthcare", "real estate"],
    likes: 22,
    dislikes: 1
  },
  {
    id: "ms-5",
    category: "marketing-services",
    question: "Can I request a customized marketing strategy?",
    answer: "Yes. You can discuss your business requirements directly with the selected expert.",
    keywords: ["customized strategy", "marketing strategy"],
    likes: 24,
    dislikes: 0
  },

  // Expert Profiles
  {
    id: "ep-1",
    category: "expert-profiles",
    question: "What information is available on an expert profile?",
    answer: "Profiles typically include skills, experience, services offered, industry expertise, and portfolio details.",
    keywords: ["profile details", "skills", "experience"],
    likes: 13,
    dislikes: 0
  },
  {
    id: "ep-2",
    category: "expert-profiles",
    question: "Can I view an expert's portfolio?",
    answer: "Yes, if the expert has shared previous work.",
    keywords: ["portfolio", "work samples"],
    likes: 17,
    dislikes: 0
  },
  {
    id: "ep-3",
    category: "expert-profiles",
    question: "Can experts update their profiles?",
    answer: "Yes.",
    keywords: ["update profile", "edit profile"],
    likes: 10,
    dislikes: 0
  },
  {
    id: "ep-4",
    category: "expert-profiles",
    question: "Why is profile verification important?",
    answer: "Verification helps maintain trust and improves the quality of professionals available on the platform.",
    keywords: ["verification", "trust", "quality"],
    likes: 28,
    dislikes: 1
  },

  // Registration
  {
    id: "reg-1",
    category: "registration",
    question: "How do businesses register on MarTechAdda?",
    answer: "Create an account and complete your business profile.",
    keywords: ["register", "businesses", "sign up"],
    likes: 14,
    dislikes: 0
  },
  {
    id: "reg-2",
    category: "registration",
    question: "How do marketing experts join MarTechAdda?",
    answer: "Experts register, complete their profile, and submit it for verification.",
    keywords: ["join", "experts", "register", "verification"],
    likes: 19,
    dislikes: 0
  },
  {
    id: "reg-3",
    category: "registration",
    question: "Is profile verification mandatory?",
    answer: "Yes.",
    keywords: ["verification", "mandatory", "required"],
    likes: 23,
    dislikes: 1
  },
  {
    id: "reg-4",
    category: "registration",
    question: "Can I edit my profile after registration?",
    answer: "Yes.",
    keywords: ["edit profile", "modify"],
    likes: 11,
    dislikes: 0
  },

  // Search & Discovery
  {
    id: "sd-1",
    category: "search-discovery",
    question: "Can I search experts by marketing category?",
    answer: "Yes.",
    keywords: ["search", "marketing category", "find"],
    likes: 16,
    dislikes: 0
  },
  {
    id: "sd-2",
    category: "search-discovery",
    question: "Can I search experts based on expertise?",
    answer: "Yes.",
    keywords: ["search", "expertise"],
    likes: 12,
    dislikes: 0
  },
  {
    id: "sd-3",
    category: "search-discovery",
    question: "Can I search experts by industry?",
    answer: "Yes.",
    keywords: ["search", "industry"],
    likes: 10,
    dislikes: 0
  },
  {
    id: "sd-4",
    category: "search-discovery",
    question: "Does MarTechAdda recommend experts based on my requirements?",
    answer: "Yes. The platform aims to help businesses discover professionals relevant to their needs.",
    keywords: ["recommendations", "requirements", "match"],
    likes: 20,
    dislikes: 1
  },
  {
    id: "sd-5",
    category: "search-discovery",
    question: "What should I consider before hiring an expert?",
    answer: "Review experience, services, portfolio, industry expertise, and communication before making a decision.",
    keywords: ["considerations", "hiring", "before hiring"],
    likes: 29,
    dislikes: 0
  },

  // Projects & Collaboration
  {
    id: "pc-1",
    category: "projects-collaboration",
    question: "Can I discuss project requirements before hiring?",
    answer: "Yes.",
    keywords: ["discuss", "requirements", "before hiring"],
    likes: 15,
    dislikes: 0
  },
  {
    id: "pc-2",
    category: "projects-collaboration",
    question: "Can I hire experts for remote projects?",
    answer: "Yes.",
    keywords: ["remote projects", "work from home"],
    likes: 18,
    dislikes: 0
  },
  {
    id: "pc-3",
    category: "projects-collaboration",
    question: "Can I hire experts for website marketing?",
    answer: "Yes.",
    keywords: ["website marketing", "web marketing"],
    likes: 14,
    dislikes: 0
  },
  {
    id: "pc-4",
    category: "projects-collaboration",
    question: "Can I hire experts for AI marketing services?",
    answer: "Yes.",
    keywords: ["ai marketing", "artificial intelligence"],
    likes: 24,
    dislikes: 0
  },
  {
    id: "pc-5",
    category: "projects-collaboration",
    question: "Can I hire experts for SEO audits only?",
    answer: "Yes.",
    keywords: ["seo audits", "seo search"],
    likes: 17,
    dislikes: 0
  },
  {
    id: "pc-6",
    category: "projects-collaboration",
    question: "Can I hire branding specialists?",
    answer: "Yes.",
    keywords: ["branding specialists", "brand identity"],
    likes: 21,
    dislikes: 0
  },

  // Payments
  {
    id: "pay-1",
    category: "payments",
    question: "Does MarTechAdda manage project payments?",
    answer: "Payment arrangements depend on the agreement between businesses and experts unless otherwise specified.",
    keywords: ["payments", "manage", "agreements"],
    likes: 19,
    dislikes: 2
  },
  {
    id: "pay-2",
    category: "payments",
    question: "Are subscription plans available?",
    answer: "Availability depends on the platform's offerings.",
    keywords: ["subscription plans", "pricing"],
    likes: 12,
    dislikes: 1
  },

  // Security & Privacy
  {
    id: "sp-1",
    category: "security-privacy",
    question: "Is my information secure?",
    answer: "Yes. User information is handled according to the platform's privacy practices.",
    keywords: ["security", "privacy", "secure data"],
    likes: 26,
    dislikes: 0
  },
  {
    id: "sp-2",
    category: "security-privacy",
    question: "Will my business information be publicly visible?",
    answer: "Only the information you choose to share publicly.",
    keywords: ["publicly visible", "business details"],
    likes: 15,
    dislikes: 0
  },

  // Support
  {
    id: "sup-1",
    category: "support",
    question: "How can I contact MarTechAdda support?",
    answer: "Use the Contact Us page or the support options provided on the platform.",
    keywords: ["contact support", "helpdesk"],
    likes: 18,
    dislikes: 1
  },
  {
    id: "sup-2",
    category: "support",
    question: "Can I report a fake profile?",
    answer: "Yes.",
    keywords: ["fake profile", "report"],
    likes: 31,
    dislikes: 0
  },
  {
    id: "sup-3",
    category: "support",
    question: "Can I report inappropriate behavior?",
    answer: "Yes.",
    keywords: ["inappropriate behavior", "report user"],
    likes: 25,
    dislikes: 0
  },

  // For Experts
  {
    id: "exp-1",
    category: "for-experts",
    question: "Why should marketing experts join MarTechAdda?",
    answer: "It provides opportunities to connect with businesses actively looking for marketing services.",
    keywords: ["why join", "experts advantages"],
    likes: 22,
    dislikes: 0
  },
  {
    id: "exp-2",
    category: "for-experts",
    question: "Can freelancers join MarTechAdda?",
    answer: "Yes.",
    keywords: ["freelancers", "join"],
    likes: 14,
    dislikes: 0
  },
  {
    id: "exp-3",
    category: "for-experts",
    question: "Can marketing consultants join MarTechAdda?",
    answer: "Yes.",
    keywords: ["marketing consultants", "join"],
    likes: 16,
    dislikes: 0
  },
  {
    id: "exp-4",
    category: "for-experts",
    question: "Can agencies offer multiple services?",
    answer: "Yes.",
    keywords: ["agencies", "multiple services"],
    likes: 19,
    dislikes: 0
  },
  {
    id: "exp-5",
    category: "for-experts",
    question: "How can experts improve their profile visibility?",
    answer: "Keep your profile complete, update your portfolio, highlight your expertise, and maintain accurate information.",
    keywords: ["profile visibility", "improve", "exposure"],
    likes: 28,
    dislikes: 1
  },

  // Platform
  {
    id: "plat-1",
    category: "platform",
    question: "What industries does MarTechAdda serve?",
    answer: "The platform supports businesses across industries such as technology, healthcare, education, finance, real estate, retail, manufacturing, and e-commerce.",
    keywords: ["industries served", "sectors"],
    likes: 24,
    dislikes: 1
  },
  {
    id: "plat-2",
    category: "platform",
    question: "How do I get started with MarTechAdda?",
    answer: "Create an account, define your business requirements, browse verified experts, compare profiles, and connect with the professional that best fits your needs.",
    keywords: ["get started", "registration process"],
    likes: 33,
    dislikes: 0
  }
];
