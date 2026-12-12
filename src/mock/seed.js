/**
 * Demo data for mock mode. Field names mirror the Mongoose models in src/models,
 * so the same forms/tables work unchanged once the real API is connected.
 */

const DAY = 86400000;
const daysAgo = (n) => new Date(Date.now() - n * DAY).toISOString();
const id = (prefix, i) => `${prefix}_${String(i + 1).padStart(3, "0")}`;
const pick = (arr, i) => arr[i % arr.length];

const firstNames = ["Aarav", "Priya", "Rohan", "Ananya", "Vikram", "Sneha", "Karan", "Isha", "Arjun", "Meera", "Rahul", "Nisha", "Aditya", "Pooja", "Siddharth", "Kavya"];
const lastNames = ["Sharma", "Verma", "Patel", "Iyer", "Reddy", "Gupta", "Mehta", "Nair", "Singh", "Kapoor", "Joshi", "Das"];
const companies = ["Nimbus Retail", "GreenLeaf Organics", "Bharat Logistics", "UrbanNest Realty", "MediCore Labs", "EduSpark Academy", "FinEdge Capital", "Trailblaze Travels", "Spice Route Foods", "Zenith Motors", "CloudKart", "Pixel Studio"];

const person = (i) => `${pick(firstNames, i)} ${pick(lastNames, i * 3 + 1)}`;
const emailOf = (name, domain = "gmail.com") => `${name.toLowerCase().replace(/\s+/g, ".")}@${domain}`;
const phone = (i) => `+91 9${String(812345670 + i * 7919).slice(0, 9)}`;

/* ---------------------------------- Leads --------------------------------- */
const leadMessages = [
  "Need an e-commerce website with payment gateway and inventory management.",
  "Looking for DevOps support to migrate our app to AWS with CI/CD.",
  "Want a mobile app for our restaurant chain with online ordering.",
  "Can you redesign our corporate website? Budget around 2-3 lakhs.",
  "We need a custom CRM for our sales team of 40 people.",
  "Interested in your AMC plans for our existing website.",
];
const contacts = Array.from({ length: 18 }, (_, i) => {
  const name = person(i + 2);
  return {
    _id: id("lead", i),
    name,
    email: emailOf(name),
    phone: phone(i),
    message: pick(leadMessages, i),
    source: pick(["Website", "Meta Ads", "Google Ads", "Referral", "LinkedIn"], i),
    status: pick(["New", "Contacted", "Qualified", "New", "Converted", "Lost"], i),
    createdAt: daysAgo(i * 2 + (i % 3)),
  };
});

/* ------------------------------- Newsletter ------------------------------- */
const newsletter = Array.from({ length: 24 }, (_, i) => ({
  _id: id("sub", i),
  email: emailOf(person(i + 5), pick(["gmail.com", "outlook.com", "yahoo.in", "company.in"], i)),
  isActive: i % 7 !== 3,
  subscribedAt: daysAgo(i * 4),
  createdAt: daysAgo(i * 4),
}));

/* ---------------------------------- Blogs --------------------------------- */
const blogTitles = [
  ["Why Every Indian SMB Needs a Fast Website in 2026", "Business"],
  ["CI/CD Pipelines Explained: From Commit to Production", "DevOps"],
  ["Next.js vs React: Choosing the Right Stack", "Development"],
  ["Kubernetes for Startups: When Is It Worth It?", "DevOps"],
  ["10 SEO Mistakes That Kill Your Website Traffic", "Marketing"],
  ["How We Cut AWS Costs by 40% for a Client", "Cloud"],
  ["A Practical Guide to Website Maintenance (AMC)", "Business"],
];
const blogs = blogTitles.map(([title, category], i) => ({
  _id: id("blog", i),
  title,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  excerpt: `${title} — practical insights from the SUH Tech engineering team.`,
  content: `<p>${title}. This is sample content. Replace it with the real article body.</p>`,
  imageUrl: `https://picsum.photos/seed/suhblog${i}/800/450`,
  author: pick(["Yuvraj Singh", "SUH Tech Team", "Priya Sharma"], i),
  tags: [category, "SUH Tech"],
  category,
  isPublished: i % 4 !== 3,
  publishedAt: daysAgo(i * 9 + 2),
  views: 300 + ((i * 937) % 4200),
  createdAt: daysAgo(i * 9 + 3),
}));

/* -------------------------------- Portfolio ------------------------------- */
const portfolio = [
  ["Nimbus Retail E-commerce", "Headless storefront serving 50K monthly shoppers"],
  ["MediCore Lab Reports Portal", "Secure patient report delivery with OTP login"],
  ["Bharat Logistics Fleet Tracker", "Real-time GPS tracking dashboard for 300+ trucks"],
  ["EduSpark LMS", "Learning platform with live classes and quizzes"],
  ["FinEdge Loan Origination", "Digital KYC and loan workflow automation"],
].map(([title, subtitle], i) => ({
  _id: id("pf", i),
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  title,
  subtitle,
  primaryCta: "View Live",
  primaryLink: "https://www.suhtech.top",
  secondaryCta: "Contact Us",
  secondaryLink: "/contact",
  overviewBody: `${subtitle}. Built end-to-end by SUH Tech.`,
  overviewGoals: ["Improve conversion", "Reduce manual work"],
  overviewImage: `https://picsum.photos/seed/suhpf${i}/900/500`,
  problems: ["Slow legacy system", "No mobile experience"],
  solutions: ["Modern Next.js frontend", "Automated cloud deployment"],
  technologies: pick([["Next.js", "Node.js", "MongoDB"], ["React", "AWS", "PostgreSQL"], ["Flutter", "Firebase"]], i),
  results: ["2.4x faster load time", "35% more leads"],
  metrics: [
    { label: "Faster", value: `${2 + i}x` },
    { label: "Uptime", value: "99.9%" },
  ],
  isActive: i !== 4,
  createdAt: daysAgo(i * 20 + 5),
}));

/* -------------------------------- Services -------------------------------- */
const services = [
  ["Web Application Development", "Custom, scalable web apps built with Next.js & Node.js"],
  ["DevOps & CI/CD", "Automated pipelines, Docker, Kubernetes and monitoring"],
  ["Cloud Infrastructure", "AWS / Azure setup, migration and cost optimisation"],
  ["Mobile App Development", "Cross-platform apps with Flutter and React Native"],
  ["UI/UX Design", "Research-led product design and design systems"],
  ["Website Maintenance (AMC)", "Security updates, backups and priority support"],
].map(([title, subtitle], i) => ({
  _id: id("svc", i),
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  title,
  subtitle,
  overview: `${subtitle}. Delivered by a dedicated SUH Tech team.`,
  outcomes: ["Faster time to market", "Lower running costs"],
  process: ["Discovery", "Design", "Build", "Launch", "Support"],
  technologies: ["Next.js", "Node.js", "AWS"],
  pricing: [`Starting at ₹${(i + 1) * 25},000`],
  faqs: [{ q: "How long does it take?", a: "Most projects ship in 4–8 weeks." }],
  isActive: true,
  createdAt: daysAgo(i * 30 + 10),
}));

/* ------------------------------ Testimonials ------------------------------ */
const testimonials = Array.from({ length: 8 }, (_, i) => ({
  _id: id("tst", i),
  text: pick([
    "SUH Tech delivered our website ahead of schedule. Communication was excellent throughout.",
    "Their DevOps team set up our CI/CD in a week. Deployments are now stress-free.",
    "Professional, responsive and genuinely invested in our success.",
    "Our leads doubled after the redesign. Highly recommended!",
  ], i),
  author: person(i + 7),
  role: `${pick(["Founder", "CTO", "Marketing Head", "Director"], i)}, ${pick(companies, i)}`,
  rating: i % 5 === 4 ? 4 : 5,
  isActive: i !== 6,
  createdAt: daysAgo(i * 12),
}));

/* ---------------------------------- Jobs ---------------------------------- */
const jobs = [
  ["Senior Next.js Developer", "Full-time", "Bengaluru / Hybrid"],
  ["DevOps Engineer", "Full-time", "Remote"],
  ["UI/UX Designer", "Full-time", "Bengaluru"],
  ["Business Development Executive", "Full-time", "Delhi NCR"],
  ["Frontend Intern", "Internship", "Remote"],
].map(([title, type, location], i) => ({
  _id: id("job", i),
  title,
  type,
  location,
  description: `We are hiring a ${title} to join our growing team.`,
  responsibilities: ["Own features end to end", "Collaborate with design and QA"],
  requirements: ["Strong fundamentals", "Good communication"],
  isActive: i !== 3,
  createdAt: daysAgo(i * 6 + 1),
}));

/* ---------------------------------- Users --------------------------------- */
const users = [
  { _id: "admin-1", name: "Yuvraj Singh", email: "admin@suhtech.in", role: "admin", createdAt: daysAgo(400) },
  { _id: "usr_001", name: "Priya Sharma", email: "priya@suhtech.in", role: "employee", createdAt: daysAgo(200) },
  { _id: "usr_002", name: "Rohan Patel", email: "rohan@suhtech.in", role: "employee", createdAt: daysAgo(120) },
];

export const seedData = {
  contacts,
  newsletter,
  blogs,
  portfolio,
  services,
  testimonials,
  jobs,
  users,
};
