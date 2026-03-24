const WebIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

const AppIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <path d="M12 18h.01"/>
    <path d="M9 6h6"/>
  </svg>
)

const SoftwareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
    <line x1="19" y1="12" x2="5" y2="12" strokeDasharray="2 2"/>
  </svg>
)

const MarketingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
)

const SecurityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)

const SharepointIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <path d="M14 17.5h7M17.5 14v7"/>
  </svg>
)

export const services = [
  {
    slug: 'web-development',
    num: '01',
    icon: <WebIcon />,
    title: 'Web Development',
    shortTitle: 'Web Development',
    tagline: 'Fast, beautiful websites and web platforms built to grow your business.',
    heroDesc: "Your website is your most powerful sales tool. We build high-performance websites, e-commerce stores, booking systems, and custom web platforms that look great, work flawlessly, and convert visitors into customers.",
    sections: [
      {
        heading: 'What We Build',
        body: "From sleek marketing websites to complex e-commerce platforms and bespoke web applications — we cover it all. We work with modern frameworks like React, Next.js, and more, ensuring your site is fast, secure, and built to scale.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          'Your current website looks outdated and drives customers away',
          "Your site doesn't work properly on mobile phones or tablets",
          'Customers have no way to buy, book, or enquire online',
          'Your website is slow and ranks poorly on Google',
          "You're paying for a template that doesn't represent your brand",
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ Fully custom design — no templates, no cookie-cutter layouts',
          '✓ Mobile-first, lightning-fast, SEO-ready from day one',
          '✓ E-commerce, booking systems, and payment integrations included',
          '✓ CMS so your team can update content without any coding',
          '✓ Hosting, security, and ongoing support all taken care of',
        ],
      },
    ],
    cta: 'Get Started — Build My Website',
  },
  {
    slug: 'app-development',
    num: '02',
    icon: <AppIcon />,
    title: 'App Development',
    shortTitle: 'App Development',
    tagline: 'Custom mobile & desktop apps built for your business — iOS, Android, and beyond.',
    heroDesc: "Whether you need a customer-facing mobile app, an internal tool for your team, or a cross-platform solution — we design and develop it from scratch, tailored exactly to how your business works.",
    sections: [
      {
        heading: 'What We Build',
        body: "We develop native iOS and Android apps, cross-platform mobile apps, progressive web apps (PWAs), and desktop applications. From concept to App Store launch, we handle every step — design, development, testing, and deployment.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          'Your business has no mobile presence and customers expect one',
          'Off-the-shelf apps don\'t fit your specific workflow or processes',
          'Manual tasks that could be automated with a custom app',
          'Your team needs a purpose-built tool to manage operations on the go',
          'You want to offer customers a seamless mobile booking or shopping experience',
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ Custom iOS & Android apps built to your exact requirements',
          '✓ Sleek, intuitive UI/UX design your users will love',
          '✓ Full App Store & Google Play submission handled for you',
          '✓ Ongoing maintenance, updates, and feature additions',
          '✓ Structured progress reporting throughout — clear milestones at every stage',
        ],
      },
    ],
    cta: 'Get Started — Build My App',
  },
  {
    slug: 'software-development',
    num: '03',
    icon: <SoftwareIcon />,
    title: 'Software Development',
    shortTitle: 'Software Development',
    tagline: 'Bespoke software engineered around the way your business actually works.',
    heroDesc: "Off-the-shelf software is built for everyone — which means it fits no one perfectly. We build custom software solutions tailored precisely to your workflows, your team, and your goals.",
    sections: [
      {
        heading: 'What We Build',
        body: "We design and develop custom desktop software, SaaS platforms, internal business tools, API integrations, ERP systems, CRM platforms, and automation solutions. Whatever your process, we can build software that makes it faster, more accurate, and more scalable.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          "You're using multiple disconnected tools that don't talk to each other",
          'Off-the-shelf software forces your team to work around its limitations',
          'Manual processes and spreadsheets are slowing your business down',
          "You need to integrate systems that don't have a ready-made connector",
          'Your business has grown and your current software can no longer keep up',
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ Fully custom software built around your exact business processes',
          '✓ Seamless integrations between all your existing tools and systems',
          '✓ Scalable architecture that grows as your business grows',
          '✓ Full documentation and staff training included',
          '✓ Ongoing support, maintenance, and feature development',
        ],
      },
    ],
    cta: 'Get Started — Build My Software',
  },
  {
    slug: 'digital-marketing',
    num: '04',
    icon: <MarketingIcon />,
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Get found online, attract the right customers, and grow your revenue.',
    heroDesc: "Having a great product means nothing if nobody can find you. We run data-driven digital marketing campaigns — SEO, paid ads, social media, and email — that put your business in front of the right people at the right time.",
    sections: [
      {
        heading: 'What We Do',
        body: "We handle your full digital marketing strategy — search engine optimisation (SEO), Google & Meta pay-per-click (PPC) advertising, social media management, content marketing, email campaigns, and detailed analytics reporting. Everything designed to drive real results.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          "Your website gets no traffic and you're invisible on Google",
          "You're spending on ads but not getting a return on your investment",
          "Your social media is inconsistent and isn't bringing in leads",
          'Competitors are ranking above you and winning customers you should have',
          "You don't know which marketing is working and which is wasted spend",
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ SEO strategy that gets you ranking on Google — sustainably',
          '✓ Google Ads & Meta Ads campaigns that maximise every penny spent',
          '✓ Social media content planned, created, and posted for you',
          "✓ Monthly performance reports with clear metrics and actionable insights",
          '✓ One dedicated marketing expert who knows your business inside out',
        ],
      },
    ],
    cta: 'Get Started — Grow My Business Online',
  },
  {
    slug: 'cyber-security-networking',
    num: '05',
    icon: <SecurityIcon />,
    title: 'Cyber Security & Networking',
    shortTitle: 'Cyber Security & Networking',
    tagline: 'Enterprise-grade protection and a rock-solid network — built for your business.',
    heroDesc: "Cyber threats and unreliable networks are two of the biggest risks to modern businesses. We deliver end-to-end security and networking solutions — from 24/7 threat monitoring and firewall management to fast, resilient network infrastructure across your entire organisation.",
    sections: [
      {
        heading: 'What We Cover',
        body: "We combine cyber security and network engineering into one seamless service. On the security side: threat monitoring, endpoint protection, penetration testing, and compliance (ISO 27001, GDPR, Cyber Essentials). On the networking side: LAN/WAN design, Wi-Fi deployment, SD-WAN, VPN, and firewall configuration — all monitored and managed by our engineers.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          'Ransomware, phishing, and data breaches threatening your business and reputation',
          "You don't know if your systems are actually secure — or just assumed to be",
          'Slow or patchy internet and Wi-Fi frustrating your team and customers',
          'Remote staff unable to connect securely to office systems',
          'Multiple sites or offices with no reliable, unified network connection',
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ 24/7 SOC monitoring — threats detected and neutralised before damage is done',
          '✓ Endpoint, email, and firewall protection across all devices and locations',
          '✓ Penetration testing and GDPR / Cyber Essentials compliance support',
          '✓ Fast, resilient network infrastructure — LAN, WAN, Wi-Fi, and SD-WAN',
          '✓ Secure remote access (VPN) so your team can work safely from anywhere',
        ],
      },
    ],
    cta: 'Get Started — Secure & Connect My Business',
  },
  {
    slug: 'sharepoint-power-platform',
    num: '06',
    icon: <SharepointIcon />,
    title: 'SharePoint & Power Platform',
    shortTitle: 'SharePoint & Power Platform',
    tagline: 'Collaborate smarter, automate the routine, and unlock your data — all within Microsoft 365.',
    heroDesc: "Microsoft 365 is far more powerful than most businesses realise. We unlock its full potential — building SharePoint intranets for seamless collaboration, and implementing Power Apps, Power Automate, and Power BI to eliminate manual work and give you real-time visibility of your business.",
    sections: [
      {
        heading: 'What We Build & Configure',
        body: "SharePoint: custom intranets, organised document libraries, team sites, and automated approval workflows. Power Platform: Power Apps for custom business applications, Power Automate to eliminate repetitive manual tasks, Power BI for clear real-time dashboards, and Power Virtual Agents for intelligent staff or customer chatbots. All built and configured around how your business actually works.",
      },
      {
        heading: 'What Problems Does It Solve?',
        points: [
          'Documents scattered across emails, desktops, and shared drives with no structure',
          'Staff spending hours on repetitive approvals, forms, and data entry',
          "Your business data sits in spreadsheets and you can't see what's really happening",
          'Remote and hybrid teams struggling to collaborate and stay aligned',
          'You want custom software benefits without the bespoke development cost',
        ],
      },
      {
        heading: 'What You Get',
        points: [
          '✓ A branded SharePoint intranet — one home for documents, news, and resources',
          '✓ Power Apps built for your exact processes — no coding required from you',
          '✓ Power Automate flows that cut out repetitive admin and human error',
          '✓ Power BI dashboards showing your key business numbers in real time',
          '✓ Full training and adoption support so your team gets maximum value fast',
        ],
      },
    ],
    cta: 'Get Started — Unlock Microsoft 365',
  },
]
