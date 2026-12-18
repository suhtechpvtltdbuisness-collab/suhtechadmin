import { Home, Info, LayoutList, Mail, Menu, Search } from "lucide-react";

/**
 * Website CMS schema. Each tab is one API page (same slug) edited in /content.
 * To expose a new editable block: add a section + fields here and give it a
 * default below — the editor and API payload follow automatically.
 * Field types are the same as resource forms (text, textarea, image, tags, repeater, switch…).
 *
 * Saved to the `content` object of /admin/pages (see services/cms.service.js).
 */
const rows = (name, label, itemLabel, fields) => ({ name, label, type: "repeater", itemLabel, fields, full: true });

export const cmsPages = [
  {
    key: "home",
    label: "Home",
    icon: Home,
    description: "Everything on the landing page, top to bottom.",
    sections: [
      {
        title: "Hero",
        fields: [
          { name: "hero.badge", label: "Badge text", placeholder: "Next-Gen IT Solutions" },
          { name: "hero.headline", label: "Headline", full: true, hint: "Line breaks are kept." , type: "textarea", rows: 2 },
          { name: "hero.subheadline", label: "Sub-headline", type: "textarea", rows: 3, full: true },
          { name: "hero.primaryCta", label: "Primary button" },
          { name: "hero.primaryHref", label: "Primary button link" },
          { name: "hero.secondaryCta", label: "Secondary button" },
          { name: "hero.secondaryHref", label: "Secondary button link" },
          { name: "hero.image", label: "Hero image", type: "image", full: true },
        ],
      },
      {
        title: "Hero stats",
        description: "The four counters under the hero.",
        fields: [rows("heroStats", "Stats", "Stat", [
          { name: "value", label: "Value", span: 2 },
          { name: "label", label: "Label", span: 2 },
          { name: "caption", label: "Caption", span: 2 },
        ])],
      },
      {
        title: "About block",
        fields: [
          { name: "about.eyebrow", label: "Eyebrow" },
          { name: "about.heading", label: "Heading", type: "textarea", rows: 2 },
          { name: "about.body", label: "Body", type: "textarea", rows: 4, full: true },
          { name: "about.ctaLabel", label: "Button label" },
          rows("aboutStats", "Counters", "Counter", [
            { name: "value", label: "Value", span: 3 },
            { name: "label", label: "Label", span: 3 },
          ]),
        ],
      },
      {
        title: "Services section",
        description: "Heading only. The service cards come from Website → Services.",
        fields: [
          { name: "servicesSection.eyebrow", label: "Eyebrow" },
          { name: "servicesSection.heading", label: "Heading" },
          { name: "servicesSection.subheading", label: "Sub-heading", full: true },
        ],
      },
      {
        title: "Featured project",
        fields: [
          { name: "featured.eyebrow", label: "Eyebrow" },
          { name: "featured.title", label: "Project name" },
          { name: "featured.description", label: "Description", type: "textarea", rows: 3, full: true },
          { name: "featured.href", label: "Link" },
          { name: "featured.image", label: "Image", type: "image" },
          rows("featured.metrics", "Metrics", "Metric", [
            { name: "value", label: "Value", span: 3 },
            { name: "label", label: "Label", span: 3 },
          ]),
        ],
      },
      {
        title: "Technology stack",
        fields: [
          { name: "tech.eyebrow", label: "Eyebrow" },
          { name: "tech.heading", label: "Heading" },
          { name: "tech.subheading", label: "Sub-heading", full: true },
          rows("tech.groups", "Technology groups", "Group", [
            { name: "name", label: "Group", span: 2 },
            { name: "items", label: "Technologies (comma separated)", span: 4 },
          ]),
        ],
      },
      {
        title: "Process",
        fields: [
          { name: "process.eyebrow", label: "Eyebrow" },
          { name: "process.heading", label: "Heading" },
          { name: "process.subheading", label: "Sub-heading", full: true },
          rows("process.steps", "Steps", "Step", [
            { name: "title", label: "Title", span: 2 },
            { name: "description", label: "Description", span: 4 },
          ]),
        ],
      },
      {
        title: "Pricing",
        fields: [
          { name: "pricing.eyebrow", label: "Eyebrow" },
          { name: "pricing.heading", label: "Heading" },
          { name: "pricing.subheading", label: "Sub-heading", full: true },
          { name: "pricing.note", label: "Note under price", placeholder: "18% GST Applicable On All Orders", full: true },
          rows("pricing.plans", "Plans", "Plan", [
            { name: "name", label: "Plan name", span: 2 },
            { name: "price", label: "Price (₹)", span: 2 },
            { name: "popular", label: "Badge (e.g. Popular)", span: 2 },
            { name: "features", label: "Features (one per line)", type: "textarea", rows: 4, span: 6 },
          ]),
        ],
      },
    ],
  },
  {
    key: "about",
    label: "About",
    icon: Info,
    description: "The About Us page (suhtech.top/industries).",
    sections: [
      {
        title: "Intro",
        fields: [
          { name: "heading", label: "Heading", full: true },
          { name: "intro", label: "Intro", type: "textarea", rows: 4, full: true },
          { name: "heroImage", label: "Hero image", type: "image" },
        ],
      },
      {
        title: "Mission & vision",
        fields: [
          { name: "mission", label: "Mission", type: "textarea", rows: 3 },
          { name: "vision", label: "Vision", type: "textarea", rows: 3 },
        ],
      },
      {
        title: "Values",
        fields: [rows("values", "Values", "Value", [
          { name: "title", label: "Title", span: 2 },
          { name: "description", label: "Description", span: 4 },
        ])],
      },
    ],
  },
  {
    key: "contact",
    label: "Contact & footer",
    icon: Mail,
    description: "Contact details, social links and the site footer.",
    sections: [
      {
        title: "Contact page",
        fields: [
          { name: "heading", label: "Heading" },
          { name: "subheading", label: "Sub-heading" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "address", label: "Address", type: "textarea", rows: 2, full: true, hint: "Not shown on the Contact page. Add office addresses in Other sections → Office addresses." },
          { name: "mapUrl", label: "Google Maps embed URL", type: "url", full: true },
          { name: "hours", label: "Working hours", placeholder: "Mon–Sat, 10am–7pm IST" },
        ],
      },
      {
        title: "Footer",
        fields: [
          { name: "footer.about", label: "Footer blurb", type: "textarea", rows: 2, full: true },
          { name: "footer.copyright", label: "Copyright line", full: true, hint: "Leave empty to show the default line with the current year." },
          { name: "social.linkedin", label: "LinkedIn", type: "url" },
          { name: "social.twitter", label: "X / Twitter", type: "url" },
          { name: "social.facebook", label: "Facebook", type: "url" },
          { name: "social.instagram", label: "Instagram", type: "url" },
        ],
      },
    ],
  },
  {
    key: "navigation",
    label: "Header",
    icon: Menu,
    description: "Top navigation and call-to-action buttons.",
    sections: [
      {
        title: "Navigation links",
        fields: [rows("links", "Links", "Link", [
          { name: "label", label: "Label", span: 3 },
          { name: "href", label: "Link", span: 3 },
        ])],
      },
      {
        title: "Header buttons",
        fields: [
          { name: "ctaLabel", label: "Primary button" },
          { name: "ctaHref", label: "Primary button link" },
          { name: "demoLabel", label: "Demo button" },
          { name: "demoHref", label: "Demo button link" },
        ],
      },
    ],
  },
  {
    key: "sections",
    label: "Other sections",
    icon: LayoutList,
    description: "Industries, Why choose us, cities, Services and Careers banners, office addresses, footer links, popup, Privacy and Terms.",
    // The form is built from the saved content, so it needs no field list here.
    generate: (content) => sectionsFromContent(content),
  },
  {
    key: "seo",
    label: "SEO",
    icon: Search,
    description: "Title, description and social preview for each page.",
    sections: ["home", "about", "services", "portfolio", "insights", "careers", "contact"].map((p) => ({
      title: p[0].toUpperCase() + p.slice(1),
      fields: [
        { name: `${p}.title`, label: "Meta title", full: true },
        { name: `${p}.description`, label: "Meta description", type: "textarea", rows: 2, full: true },
        { name: `${p}.keywords`, label: "Keywords", type: "tags", full: true },
        { name: `${p}.ogImage`, label: "Social share image", type: "image" },
      ],
    })),
  },
];

const words = (key) => {
  const text = key.replace(/([A-Z])/g, " $1").toLowerCase();
  return text[0].toUpperCase() + text.slice(1);
};

const LONG = /^(html|text|intro|description|content|items|expertise|address|subheading|links)$/i;

function fieldFor(name, key, value) {
  const label = words(key);
  if (Array.isArray(value)) {
    const row = Object.assign({}, ...value);
    return rows(name, label, "Item", Object.entries(row).map(([k, v]) => ({ ...fieldFor(k, k, v), span: 6 })));
  }
  if (typeof value === "boolean") return { name, label, type: "switch" };
  if (/image/i.test(key)) return { name, label, type: "image", full: true };
  if (key === "html") return { name, label: "Page text (HTML)", type: "richtext", rows: 24, full: true };
  const long = LONG.test(key) || String(value).length > 80 || String(value).includes("\n");
  return long ? { name, label, type: "textarea", rows: 4, full: true, hint: "One item per line for lists; **text** is bold." } : { name, label };
}

/** Chip and card titles that read better than the block key. */
const TITLES = { offices: "Office addresses" };

/** One form section per top-level block of the "sections" page. */
function sectionsFromContent(content) {
  return Object.entries(content || {}).map(([block, values]) => ({
    title: TITLES[block] || words(block),
    fields: Object.entries(values || {}).map(([key, value]) => fieldFor(`${block}.${key}`, key, value)),
  }));
}

const stat = (value, label, caption) => ({ value, label, caption });
const step = (title, description) => ({ title, description });

/** Defaults mirror what suhtech.top shows today, so the editor starts populated. */
export const cmsDefaults = {
  home: {
    hero: {
      badge: "Next-Gen IT Solutions",
      headline: "Build Secure, Web Applications & Future-Ready Tech.",
      subheadline:
        "We transform ambitious ideas into scalable technology. As a leading Web Development company, we engineer growth from AI-driven platforms to seamless mobile experiences.",
      primaryCta: "Start Your Project",
      primaryHref: "/contact",
      secondaryCta: "View Services",
      secondaryHref: "/services",
      image: "/images/Hero section Img (2).png",
    },
    heroStats: [
      stat("100+", "Clients Worldwide", "Trusted by startups and enterprises"),
      stat("98%", "Project Success Rate", "Delivering excellence consistently"),
      stat("15+", "Countries Served", "Global presence and impact"),
      stat("50+", "Industry Awards", "Recognized for innovation"),
    ],
    about: {
      eyebrow: "About Us",
      heading: "Driven by Innovation. Powered by People.",
      body: "SUH Tech Private Limited is a premier Web Development and IT services company. With years of experience in custom web applications, SaaS development, and cloud architecture, we empower businesses to adapt to changing technologies and thrive in the digital world.",
      ctaLabel: "Learn More",
    },
    aboutStats: [
      { value: "98%", label: "Client Satisfaction" },
      { value: "40%", label: "Efficiency Boost" },
      { value: "180+", label: "Projects Delivered" },
      { value: "10K+", label: "Hours of Coding" },
    ],
    servicesSection: { eyebrow: "Services", heading: "From Discovery to Scale", subheading: "Dedicated pods keep design, engineering, DevOps, and growth in sync." },
    featured: {
      eyebrow: "Featured Project",
      title: "SkillGuru LMS Platform",
      description:
        "Empowering continuous learning with a scalable, high-performance Learning Management System. Experience structured courses, real-time tracking, and a personalized learning journey designed for the modern era.",
      href: "/portfolio",
      image: "",
      metrics: [{ value: "100+", label: "Courses" }, { value: "5k+", label: "Learners" }],
    },
    tech: {
      eyebrow: "Technology Stack",
      heading: "Our Tech Ecosystem",
      subheading: "Cutting-edge technologies powering scalable, secure, and innovative solutions",
      groups: [
        { name: "Frontend", items: "React, Next.js, Vue.js, TypeScript, Tailwind CSS" },
        { name: "Backend", items: "Node.js, Python, Java, Go, GraphQL" },
        { name: "Database", items: "PostgreSQL, MongoDB, Redis, MySQL, Firebase" },
        { name: "Mobile", items: "React Native, Flutter, iOS, Android, Expo" },
        { name: "Cloud", items: "AWS, Azure, GCP, Docker, Kubernetes" },
        { name: "Security", items: "OAuth, JWT, SSL/TLS, Encryption, Firewall" },
      ],
    },
    process: {
      eyebrow: "Our Process",
      heading: "How We Build",
      subheading: "Our battle-tested 7-step process ensures your project succeeds from concept to launch.",
      steps: [
        step("Requirement Analysis", "We understand your vision and goals deeply. Our team conducts thorough research to capture every detail of your project requirements."),
        step("Solution Planning", "Beautiful, intuitive UI/UX crafted with care. We create detailed wireframes and prototypes to visualize the end product."),
        step("Design", "Solid foundation with scalable tech stack. Our designers create stunning interfaces that users love to interact with."),
        step("Development", "Clean, tested, production-ready code. Expert developers bring designs to life with robust and scalable solutions."),
        step("Testing", "Bulletproof quality assurance process. Rigorous testing ensures everything works flawlessly before launch."),
        step("Deployment", "Smooth launch with zero downtime. We handle the entire deployment process with precision and care."),
        step("Maintenance", "Continuous improvement and scaling. Ongoing support and updates to keep your product running smoothly."),
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      heading: "Choose the Plan That Fits You",
      subheading: "Compare features and pick what suits your needs.",
      note: "18% GST Applicable On All Orders",
      plans: [
        { name: "Startup", price: "4,999", popular: "", features: "Domain\nSSL Secure Hosting\nSocial Media Integration\nWebsite Color Customization\nMobile-Friendly Design\nSEO Friendly" },
        { name: "Enterprise", price: "17,999", popular: "Popular", features: "Domain\nSSL Secure Hosting\nSocial Media Integration\nWebsite Color Customization\nMobile-Friendly Design\nSEO Friendly\nLive Chat\nWhatsApp Integration\nGoogle Maps Integration\nLayout Customization\nEditor Access\nAdmin Access\nContent Management System (CMS)\nGoogle Analytics Setup\nGoogle Search Console Setup\nGoogle Ads Tracking Setup\nVideo Tutorials\nEcommerce Functionality\nNo Of Pages\nBusiness Email Accounts\nRevision Drafts\nAdd-On Content\nPost-Delivery Technical Support" },
        { name: "Business", price: "8,999", popular: "", features: "Domain\nSSL Secure Hosting\nSocial Media Integration\nWebsite Color Customization\nMobile-Friendly Design\nSEO Friendly\nLive Chat\nWhatsApp Integration\nGoogle Maps Integration\nLayout Customization\nEditor Access\nAdmin Access\nContent Management System (CMS)\nGoogle Analytics Setup\nGoogle Search Console Setup" },
      ],
    },
  },
  about: {
    heading: "Building Solutions That Truly Matter",
    intro:
      "We are dedicated to addressing the most challenging problems our customers face. Our focus is on creating innovative and impactful solutions that deliver real value and drive progress. By listening to our users, we build features that solve their core needs, making their work more efficient and effective.",
    heroImage: "/Building-solutuion.svg",
    mission: "To help businesses simplify operations through reliable, easy-to-use software.",
    vision: "To be a trusted technology partner for growing businesses.",
    values: [
      step("Integrity", "We believe in transparency and honesty in everything we do, building trust with our customers and partners."),
      step("Innovation", "We constantly push the boundaries of what's possible, challenging the status quo to deliver cutting-edge solutions."),
      step("Community", "We are committed to fostering a supportive and collaborative environment, both within our team and with our users."),
    ],
  },
  contact: {
    heading: "Got questions? We're always here to help",
    subheading: "We're open to feedback, collabs, or curious minds. Drop us a message.",
    email: "reply@suhtech.in",
    phone: "+91-8178939033",
    address: "Tower A, Global Technology Park, Marathahalli Outer Ring Road, Bengaluru",
    mapUrl: "",
    hours: "",
    footer: {
      about:
        "We are an end-to-end IT services and product engineering studio helping fintech, SaaS, health, and commerce teams launch secure, SEO-friendly digital experiences.",
      // Empty keeps the website's own line, which shows the current year.
      copyright: "",
    },
    social: {
      linkedin: "https://www.linkedin.com/company/suh-tech/",
      twitter: "",
      facebook: "https://www.facebook.com/profile.php?id=61571524414304#",
      instagram: "https://www.instagram.com/suhtechpvtltd/",
    },
  },
  navigation: {
    links: [
      { label: "About Us", href: "/industries" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Insights", href: "/insights" },
      { label: "Careers", href: "/careers" },
    ],
    ctaLabel: "Let's Connect",
    ctaHref: "/contact",
    demoLabel: "Book Demo",
    demoHref: "/contact",
  },
  seo: {
    home: {
      title: "Web App Development & DevOps Services | SUH Tech Private Limited",
      description: "India's #1 Website Development Company. Expert web application development, DevOps automation, cloud infrastructure, and digital transformation.",
      keywords: ["web development company", "devops services", "next.js development"],
      ogImage: "https://www.suhtech.top/og-image.jpg",
    },
  },
};
