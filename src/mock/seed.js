/**
 * Demo data for mock mode. Field names mirror the Mongoose models in src/models,
 * so the same forms/tables work unchanged once the real API is connected.
 */

const DAY = 86400000;
const daysAgo = (n) => new Date(Date.now() - n * DAY).toISOString();
const daysAhead = (n) => new Date(Date.now() + n * DAY).toISOString();
const id = (prefix, i) => `${prefix}_${String(i + 1).padStart(3, "0")}`;
const pick = (arr, i) => arr[i % arr.length];

const firstNames = ["Aarav", "Priya", "Rohan", "Ananya", "Vikram", "Sneha", "Karan", "Isha", "Arjun", "Meera", "Rahul", "Nisha", "Aditya", "Pooja", "Siddharth", "Kavya"];
const lastNames = ["Sharma", "Verma", "Patel", "Iyer", "Reddy", "Gupta", "Mehta", "Nair", "Singh", "Kapoor", "Joshi", "Das"];
const companies = ["Nimbus Retail", "GreenLeaf Organics", "Bharat Logistics", "UrbanNest Realty", "MediCore Labs", "EduSpark Academy", "FinEdge Capital", "Trailblaze Travels", "Spice Route Foods", "Zenith Motors", "CloudKart", "Pixel Studio"];
const cities = ["Bengaluru", "Mumbai", "Delhi", "Pune", "Hyderabad", "Chennai", "Noida", "Jaipur"];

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

/* -------------------------------- Employees ------------------------------- */
const designations = [
  ["Tech Lead", "Development"], ["Full Stack Developer", "Development"], ["Frontend Developer", "Development"],
  ["DevOps Engineer", "DevOps"], ["UI/UX Designer", "Design"], ["QA Engineer", "QA"],
  ["Project Manager", "Management"], ["Sales Executive", "Sales"], ["Support Engineer", "Support"],
  ["Backend Developer", "Development"],
];
const employees = designations.map(([designation, department], i) => {
  const firstName = pick(firstNames, i + 1);
  const lastName = pick(lastNames, i + 4);
  return {
    _id: id("emp", i),
    employeeId: `SUH${String(101 + i)}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@suhtech.in`,
    phone: phone(i + 30),
    designation,
    department,
    skills: department === "Development" ? ["React", "Node.js"] : [department],
    joiningDate: daysAgo(200 + i * 60),
    employeeType: i === 9 ? "Intern" : "Full-time",
    status: i === 8 ? "On Leave" : "Active",
    workMode: pick(["On-site", "Hybrid", "Remote"], i),
    city: pick(cities, i),
    salary: 35000 + i * 8500,
    gender: i % 2 ? "Female" : "Male",
    bloodGroup: pick(["O+", "B+", "A+", "AB+"], i),
    emergencyContact: { name: person(i + 11), phone: phone(i + 60), relation: "Parent" },
    bankDetails: { bankName: pick(["HDFC Bank", "ICICI Bank", "SBI"], i), accountNumber: `50100${2345678 + i}`, ifscCode: "HDFC0001234" },
    isActive: true,
    createdAt: daysAgo(200 + i * 60),
  };
});

/* --------------------------------- Salaries ------------------------------- */
const salaries = employees.slice(0, 8).map((e, i) => {
  const basic = Math.round(e.salary * 0.6);
  const HRA = Math.round(e.salary * 0.25);
  const Special = e.salary - basic - HRA;
  const PF = Math.round(basic * 0.12);
  const Tax = Math.round(e.salary * 0.05);
  return {
    _id: id("sal", i),
    employeeId: e.employeeId,
    name: `${e.firstName} ${e.lastName}`,
    role: e.designation,
    department: e.department,
    phone: e.phone,
    email: e.email,
    paymentDate: daysAgo(i < 5 ? 10 : -2),
    paymentMode: "Bank Transfer",
    status: i < 5 ? "Paid" : "Pending",
    breakdown: { basic, allowances: { HRA, Special }, deductions: { PF, Tax } },
    net: basic + HRA + Special - PF - Tax,
    createdAt: daysAgo(12),
  };
});

/* -------------------------------- Projects -------------------------------- */
const projectDefs = [
  ["Nimbus Storefront Revamp", "Web Development", "In Progress"],
  ["MediCore Reports Portal", "Custom Software", "Completed"],
  ["Bharat Fleet Tracker v2", "Web Development", "In Progress"],
  ["CloudKart AWS Migration", "DevOps", "In Progress"],
  ["EduSpark Mobile App", "Mobile Development", "Planning"],
  ["FinEdge AMC 2026", "Maintenance", "In Progress"],
  ["Zenith Motors Website", "Web Development", "Completed"],
  ["Spice Route Ordering App", "Mobile Development", "On Hold"],
  ["Pixel Studio Cloud Setup", "Cloud Services", "Completed"],
  ["UrbanNest CRM", "Custom Software", "Planning"],
];
const projects = projectDefs.map(([projectName, serviceType, status], i) => {
  const clientName = pick(companies, i);
  const budget = 80000 + ((i * 47000) % 420000);
  return {
    _id: id("prj", i),
    projectName,
    projectCode: `PRJ-26${String(i + 1).padStart(2, "0")}`,
    clientName,
    clientEmail: `contact@${clientName.toLowerCase().replace(/\s+/g, "")}.in`,
    clientPhone: phone(i + 90),
    description: `${projectName} for ${clientName}.`,
    serviceType,
    startDate: daysAgo(150 - i * 12),
    endDate: daysAhead(30 + i * 10),
    status,
    budget,
    spentAmount: status === "Completed" ? budget * 0.92 : Math.round(budget * (0.15 + (i % 5) * 0.12)),
    technologies: pick([["Next.js", "Node.js"], ["React Native"], ["AWS", "Terraform"], ["Flutter", "Firebase"]], i),
    isActive: true,
    createdAt: daysAgo(150 - i * 12),
  };
});

/* ---------------------------------- Sales --------------------------------- */
const sales = Array.from({ length: 16 }, (_, i) => ({
  _id: id("sale", i),
  clientName: pick(companies, i + 2),
  contactPerson: person(i + 3),
  email: emailOf(person(i + 3), "company.in"),
  phone: phone(i + 120),
  projectTitle: pick(["Website Development", "Mobile App", "DevOps Setup", "AMC Renewal", "SEO Package", "Cloud Migration"], i),
  amount: 25000 + ((i * 38500) % 260000),
  paymentMethod: pick(["Bank Transfer", "UPI", "Cheque"], i),
  status: pick(["Completed", "In Progress", "Completed", "Pending"], i),
  date: daysAgo(i * 11 + 2),
  createdAt: daysAgo(i * 11 + 2),
}));

/* -------------------------------- Invoices -------------------------------- */
const invoices = Array.from({ length: 12 }, (_, i) => {
  const subtotal = 40000 + ((i * 29000) % 220000);
  const taxAmount = Math.round(subtotal * 0.18);
  const status = pick(["Paid", "Pending", "Sent", "Paid", "Overdue", "Draft"], i);
  const prj = projects[i % projects.length];
  return {
    _id: id("inv", i),
    invoiceNumber: `SUH/26/${String(i + 101)}`,
    documentType: i % 5 === 2 ? "Quotation" : "Invoice",
    projectCode: prj.projectCode,
    projectName: prj.projectName,
    clientName: prj.clientName,
    clientEmail: prj.clientEmail,
    clientPhone: prj.clientPhone,
    clientAddress: `${pick(cities, i)}, India`,
    serviceType: pick(["One-Time Project", "AMC", "Monthly Deliverables"], i),
    paymentTerms: pick(["Net 15", "Net 30", "50% Advance, 50% on Delivery"], i),
    services: [
      { description: "Development", serviceCategory: "Development", quantity: 1, unit: "project", rate: Math.round(subtotal * 0.7), amount: Math.round(subtotal * 0.7) },
      { description: "Deployment & Support", serviceCategory: "Support", quantity: 1, unit: "project", rate: subtotal - Math.round(subtotal * 0.7), amount: subtotal - Math.round(subtotal * 0.7) },
    ],
    subtotal,
    taxRate: 18,
    taxAmount,
    discount: 0,
    total: subtotal + taxAmount,
    invoiceDate: daysAgo(i * 13 + 3),
    dueDate: status === "Overdue" ? daysAgo(5) : daysAhead(15 - i),
    status,
    paymentDate: status === "Paid" ? daysAgo(i * 13) : null,
    createdAt: daysAgo(i * 13 + 3),
  };
});

/* -------------------------------- Expenses -------------------------------- */
const expenseDefs = [
  ["Office Rent", "Rent", 65000], ["AWS Bill", "Software", 18400], ["Google Workspace", "Software", 4200],
  ["Electricity", "Utilities", 7800], ["Client Visit – Mumbai", "Travel", 12500], ["Meta Ads", "Marketing", 30000],
  ["MacBook Pro", "Equipment", 189000], ["Team Lunch", "Misc", 6500], ["Internet", "Utilities", 2999],
  ["Figma License", "Software", 3600], ["Google Ads", "Marketing", 22000], ["Office Rent", "Rent", 65000],
];
const expenses = expenseDefs.map(([title, category, amount], i) => ({
  _id: id("exp", i),
  title,
  category,
  amount,
  paymentMethod: pick(["Bank Transfer", "Credit Card", "UPI"], i),
  status: pick(["Paid", "Paid", "Approved", "Pending"], i),
  description: "",
  date: daysAgo(i * 14 + 1),
  createdAt: daysAgo(i * 14 + 1),
}));

/* ---------------------------------- Orders -------------------------------- */
const orders = Array.from({ length: 10 }, (_, i) => {
  const name = person(i + 4);
  const subtotal = 799 + ((i * 1299) % 5000);
  return {
    _id: id("ord", i),
    orderNumber: `ORD-${String(5001 + i)}`,
    customer: { name, email: emailOf(name), phone: phone(i + 150), address: { city: pick(cities, i), state: "", country: "IN", postal_code: "560001" } },
    items: [{ name: pick(["Custom T-Shirt", "QR Code Mug", "Hoodie"], i), quantity: 1 + (i % 3), price: subtotal }],
    subtotal,
    discount: i % 4 === 0 ? 100 : 0,
    total: subtotal - (i % 4 === 0 ? 100 : 0) + 99,
    couponCode: i % 4 === 0 ? "WELCOME100" : "",
    status: pick(["delivered", "shipped", "processing", "pending", "cancelled"], i),
    createdAt: daysAgo(i * 3 + 1),
  };
});

/* --------------------------------- Coupons -------------------------------- */
const coupons = [
  ["WELCOME100", "fixed", 100], ["FESTIVE20", "percentage", 20], ["NEWYEAR15", "percentage", 15], ["FLAT500", "fixed", 500],
].map(([code, type, value], i) => ({
  _id: id("cpn", i),
  code,
  type,
  value,
  maxDiscount: type === "percentage" ? 1000 : null,
  minPurchase: 499 + i * 500,
  validFrom: daysAgo(30),
  validUntil: daysAhead(30 + i * 15),
  usageLimit: 100,
  usedCount: 12 + i * 9,
  isActive: i !== 2,
  createdAt: daysAgo(30 + i),
}));

/* ---------------------------------- Users --------------------------------- */
const users = [
  { _id: "admin-1", name: "Yuvraj Singh", email: "admin@suhtech.in", role: "admin", createdAt: daysAgo(400) },
  ...employees.slice(0, 4).map((e, i) => ({
    _id: id("usr", i),
    name: `${e.firstName} ${e.lastName}`,
    email: e.email,
    role: "employee",
    createdAt: e.createdAt,
  })),
];

export const seedData = {
  contacts,
  newsletter,
  blogs,
  portfolio,
  services,
  testimonials,
  jobs,
  employees,
  salaries,
  projects,
  sales,
  invoices,
  expenses,
  orders,
  coupons,
  users,
};
