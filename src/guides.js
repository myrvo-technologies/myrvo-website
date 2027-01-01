// MYRVO Technologies guides. Each guide becomes a page at /guides/<slug>,
// with Article and FAQ schema. Add new guides at the top of the list, then
// add the slug to scripts/prerender.mjs, public/sitemap.xml and public/llms.txt.
// Keep facts checkable: link official sources in `sources`.
// Optional seoTitle (tab title, max about 48 characters) and metaDescription
// (max 160 characters) keep Bing's length checks happy when the headline or
// description is longer.

const GUIDES = [
  {
    slug: "app-development-cost-uk",
    title: "How much does an app cost in the UK in 2027?",
    short: "App cost in the UK",
    description:
      "Typical UK price ranges for a simple, mid-range and complex app, what drives the cost, the running costs people forget, and how to spend less without cutting corners.",
    metaDescription:
      "UK app costs in 2027: typical prices for simple, mid-range and complex apps, what drives the cost, the running costs and how to spend less.",
    date: "2026-12-26",
    updated: "2026-12-27",
    related: [
      { before: "Planning an app? See how we approach ", label: "mobile app development for Android and iPhone", to: "/services#mobile-apps", after: ", from a first version to store launch." },
      { before: "You can try the three apps we built and published ourselves on our ", label: "products page", to: "/products", after: "." },
    ],
    readMins: 6,
    intro:
      "Most small and mid-sized business apps built by a UK agency cost between £15,000 and £100,000, with simple first versions at the lower end and complex platforms well above it. The feature list, not the platform, sets the price. Here is how the money breaks down, and what to budget after launch.",
    sections: [
      {
        h: "Typical UK price ranges",
        p: ["UK agency pricing guides published in 2026 broadly agree on these bands:"],
        list: [
          "Simple app or first version (MVP): about £15,000 to £40,000, usually 2 to 4 months. A handful of screens and one core job done well.",
          "Mid-range business app: about £40,000 to £100,000, usually 4 to 8 months. User accounts, payments, an admin panel and links to other systems.",
          "Complex platform: £100,000 and up, often 8 months or more. Marketplaces, real-time features, heavy integrations or strict compliance.",
        ],
        after: [
          "Freelancers and small studios can come in below these bands for a well-defined build, and offshore teams lower again, but you take on more of the project management yourself.",
        ],
      },
      {
        h: "What actually drives the cost",
        list: [
          "Number of screens and features. Every extra flow needs design, building and testing.",
          "Accounts and data. Sign-in, user profiles and a database add backend work and security.",
          "Payments, maps, chat and AI. Each integration adds build time, and AI features also have running costs per use.",
          "Platforms. One cross-platform codebase for Android and iPhone usually costs less than two separate native apps.",
          "Design. A custom look costs more than a clean, standard interface.",
        ],
      },
      {
        h: "The costs people forget",
        list: [
          "Store fees: Google Play charges a one-time $25 developer registration. Apple's developer programme is a yearly fee.",
          "Hosting, database and email services, usually monthly.",
          "Maintenance: budget roughly 15 to 25 percent of the build cost each year for updates, new phone versions and fixes.",
          "Paid services such as maps, SMS or AI, which grow with use.",
        ],
      },
      {
        h: "How to spend less without cutting corners",
        list: [
          "Start with one job. Launch the smallest version that solves the main problem, then grow it from real feedback.",
          "Consider a web app first. An installable web app (PWA) can work on every phone and computer from one codebase, and can later be wrapped for the app stores.",
          "Use one codebase for Android and iPhone where performance allows.",
          "Write down what the app must do before asking for quotes, so quotes are comparable.",
        ],
      },
      {
        h: "What we learned shipping our own apps",
        p: [
          "We built and published three apps of our own. Mhare AI runs as one web app on Android, iPhone and the web, so every new feature reaches all three at once. FindResto uses one codebase wrapped for both phone platforms. Life in 22 Taps is fully native Android because it needed to work offline and closely with the phone. Choosing the approach per app, rather than by habit, kept each build lean.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the cheapest way to get a business app?",
        a: "Build the smallest version that does one main job, ideally as an installable web app or one cross-platform codebase. Add features once real users show you what they need.",
      },
      {
        q: "How long does it take to build an app?",
        a: "A simple first version usually takes 2 to 4 months and a mid-range business app 4 to 8 months, including design, building and testing.",
      },
      {
        q: "How much does an app cost to run each year?",
        a: "Plan for roughly 15 to 25 percent of the build cost each year for maintenance and updates, plus hosting, store fees and any paid services such as maps or AI.",
      },
    ],
    sources: [
      { label: "Dotsquares: App development cost in London", url: "https://www.dotsquares.com/press-and-events/tech/app-development-cost-london" },
      { label: "Softomate Solutions: Mobile app development cost UK", url: "https://www.softomatesolutions.com/blog/mobile-app-development-cost-uk/" },
      { label: "Clutch: App development cost breakdown for small businesses (US survey, for comparison)", url: "https://clutch.co/resources/app-development-cost-breakdown" },
      { label: "Google Play Console Help", url: "https://support.google.com/googleplay/android-developer/" },
    ],
  },
  {
    slug: "website-or-app-small-business",
    title: "Website or app: which does a small business need?",
    short: "Website or app?",
    seoTitle: "Website or app for a small business?",
    description:
      "A plain guide to choosing between a website, an installable web app and a store app for a small business, with simple questions to decide.",
    date: "2026-12-26",
    related: [
      { before: "Starting with a website? See our ", label: "websites and portals service", to: "/services#websites", after: "." },
      { before: "Ready for an app? Read about our ", label: "Android and iPhone app development", to: "/services#mobile-apps", after: "." },
    ],
    readMins: 5,
    intro:
      "Almost every small business needs a good website first. An app is worth it when customers will come back often and the app does something a website cannot do as well. In between sits the installable web app, which gives you much of both for less.",
    sections: [
      {
        h: "Start with a website if",
        list: [
          "People mainly need to find you, see what you offer and get in touch.",
          "You want to be found on Google and in AI answers. Websites are what search engines and AI tools read.",
          "Most visitors come once or a few times a year.",
          "Your budget is limited. A fast, well-built website costs far less than an app and works on every device.",
        ],
      },
      {
        h: "Consider an app if",
        list: [
          "Customers use you every week or every day, such as for bookings, orders or loyalty.",
          "You need the phone itself: camera, location, notifications, offline use or fingerprint lock.",
          "A home-screen icon would genuinely bring people back.",
        ],
      },
      {
        h: "The middle option: an installable web app",
        p: [
          "A progressive web app (PWA) is a website that can be installed on a phone's home screen, works offline and can send notifications on most devices. It is one codebase for every device, updates instantly and can later be published to Google Play and the App Store inside a thin app wrapper.",
          "Our own Mhare AI works this way: one web app that runs in the browser, on Android through Google Play and on iPhone, so new features ship to everyone at once.",
        ],
      },
      {
        h: "Five questions to decide",
        list: [
          "How often will a typical customer use it? Weekly or more points to an app.",
          "Does it need the camera, location, notifications or offline use?",
          "Do you need to be found by new customers on Google? Then the website comes first.",
          "Who will keep it updated after launch, and what will that cost?",
          "Could an installable web app do the job for less?",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a small business need an app?",
        a: "Usually not at first. A fast website that is easy to find on Google comes first. An app makes sense when customers use you often or you need phone features such as notifications or offline use.",
      },
      {
        q: "What is a progressive web app?",
        a: "A website that can be installed on a phone's home screen, work offline and send notifications on most devices. It runs from one codebase on every device and can later be wrapped for the app stores.",
      },
      {
        q: "Is an app better than a website for SEO?",
        a: "No. Search engines and AI tools read websites, so your website does the work of being found. An app helps keep customers you already have.",
      },
    ],
    sources: [{ label: "web.dev: Progressive Web Apps", url: "https://web.dev/explore/progressive-web-apps" }],
  },
  {
    slug: "publish-app-google-play",
    title: "How to get your app onto Google Play",
    short: "Publishing on Google Play",
    description:
      "The steps to publish an Android app on Google Play, the 12-tester rule for new personal accounts, what the store listing needs, and lessons from publishing three apps.",
    metaDescription:
      "How to publish an app on Google Play: account types, the 12-tester rule for personal accounts, the store listing checklist and lessons from 3 apps.",
    date: "2026-12-26",
    related: [
      { before: "Would rather not do it yourself? We build apps and ", label: "publish them to Google Play and the App Store for you", to: "/services#mobile-apps", after: "." },
    ],
    readMins: 6,
    intro:
      "Publishing on Google Play takes a developer account, a tested app bundle, a complete store listing and a review by Google. The step that surprises most people is testing: new personal accounts must run a closed test before they can publish. Here is the whole path, based on publishing our own three apps.",
    sections: [
      {
        h: "1. Create the right developer account",
        p: [
          "Sign up at Google Play Console. Registration costs a one-time $25. Choose carefully between a personal account and an organisation account: businesses should register as an organisation, which needs company details and a D-U-N-S number but avoids the personal-account testing rule below.",
        ],
      },
      {
        h: "2. Know the 12-tester rule",
        p: [
          "Personal accounts created after 13 November 2023 must run a closed test with at least 12 testers who stay opted in for 14 days in a row before applying for production access. Internal and open tests do not count. Invite more than 12 people so one drop-out does not restart the clock.",
        ],
      },
      {
        h: "3. Prepare the store listing",
        list: [
          "App name up to 30 characters. Use it to say what the app does, for example \"Life in 22 Taps: App Organiser\".",
          "Short description, full description, app icon (512 × 512) and feature graphic (1024 × 500).",
          "At least two phone screenshots. Add captions that explain each benefit.",
          "A privacy policy link, the Data safety form, content rating questionnaire and target audience.",
        ],
      },
      {
        h: "4. Upload, test and submit",
        list: [
          "Build a signed Android App Bundle (.aab) and upload it to a testing track first.",
          "Fix anything flagged in the pre-launch report.",
          "Promote the release to production and send it for review. Reviews can take from hours to several days, longer for new accounts.",
        ],
      },
      {
        h: "Lessons from publishing three apps",
        list: [
          "Put the main benefit in the store name. Our store names say what each app does: Mhare AI: Shop Helper, FindResto™: Food Hygiene and Life in 22 Taps: App Organiser.",
          "Fill in the Data safety form honestly and to match your privacy policy. Mismatches are a common reason for rejection.",
          "Turn on managed publishing so approved updates wait for you to press Publish, rather than going live at an awkward moment.",
          "Treat screenshots as adverts: one clear message per screen.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to publish an app on Google Play?",
        a: "Google Play charges a one-time $25 developer registration fee. There is no yearly fee for Google Play.",
      },
      {
        q: "Do I need 12 testers to publish on Google Play?",
        a: "Only for personal developer accounts created after 13 November 2023. They must run a closed test with at least 12 testers opted in for 14 days in a row before applying for production access.",
      },
      {
        q: "How long does Google Play review take?",
        a: "Usually from a few hours to several days. New accounts and apps that use sensitive permissions can take longer.",
      },
    ],
    sources: [
      { label: "Google Play Console Help: App testing requirements for new personal developer accounts", url: "https://support.google.com/googleplay/android-developer/answer/14151465" },
    ],
  },
  {
    slug: "ai-customer-data-uk-gdpr",
    title: "Using AI safely with customer data: a UK small business guide",
    short: "AI and customer data",
    seoTitle: "Using AI safely with customer data (UK GDPR)",
    description:
      "Practical rules for small UK businesses using ChatGPT, Gemini and other AI tools with customer information, in line with UK GDPR and ICO guidance.",
    date: "2026-12-26",
    related: [
      { before: "Want AI help without the data worries? See our ", label: "AI and automation service", to: "/services#ai-automation", after: ", built with UK GDPR in mind." },
    ],
    readMins: 5,
    intro:
      "AI tools can save a small business hours every week, but customer information is personal data, and UK data protection law applies to small businesses too. The safest approach is simple: share as little as possible, choose tools with clear data terms, tell people, and keep a human in charge.",
    sections: [
      {
        h: "The law still applies to small businesses",
        p: [
          "The Information Commissioner's Office (ICO) is clear that data protection law probably applies to your business, however small. Putting customer details into an AI tool is processing personal data, so the usual UK GDPR principles apply. The Data (Use and Access) Act 2025 updated parts of the law, and the ICO's AI guidance is being reviewed in light of it, so check the ICO website for the latest position.",
        ],
      },
      {
        h: "Seven practical rules",
        list: [
          "Share the minimum. Remove names, phone numbers, addresses and order numbers before pasting text into a chatbot, unless the tool is approved for that data.",
          "Check the tool's data terms. Prefer business versions that do not use your inputs to train their models, and switch off training or history where you can.",
          "Never paste payment card details, passwords, health information or ID documents into general AI tools.",
          "Tell people. If you use AI with customer information, say so in your privacy notice.",
          "Keep a human in charge. Check AI-written replies, prices and facts before they go to a customer, and do not let AI alone make decisions that seriously affect people.",
          "Do a quick risk check for bigger uses. Some AI uses need a Data Protection Impact Assessment (DPIA); the ICO has guidance and a toolkit.",
          "Write a one-page AI policy for your team: which tools are allowed, for what, and what must never be shared.",
        ],
      },
      {
        h: "How we design for this",
        p: [
          "When we build AI features, we send the AI only what it needs for the task, keep customer data in the business's own database, and make sure a person reviews anything that goes out. In Mhare AI, for example, the shop owner chooses which suggested reply to send, and the app is locked with a PIN, fingerprint or Face ID.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I put customer data into ChatGPT?",
        a: "Avoid it unless the tool's business terms cover that use. Remove names and contact details first, never share payment, health or ID information, and say in your privacy notice that you use AI.",
      },
      {
        q: "Does UK GDPR apply to small businesses using AI?",
        a: "Yes. The ICO says data protection law probably applies to your business however small, and using personal data in an AI tool is processing that data.",
      },
      {
        q: "Do I need a DPIA to use AI?",
        a: "Not for every use, but some AI uses involving personal data are likely to need one. The ICO's guidance on AI and data protection explains when, and its toolkit helps you do it.",
      },
    ],
    sources: [
      { label: "ICO: Guidance on AI and data protection", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/" },
      { label: "ICO: Data protection advice for small organisations", url: "https://ico.org.uk/for-organisations/advice-for-small-organisations/" },
    ],
    note: "This guide is general information, not legal advice.",
  },
];

export default GUIDES;
