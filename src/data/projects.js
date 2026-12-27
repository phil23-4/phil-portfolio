import amasunday from "../assets/images/amasunday.webp";
import vision from "../assets/images/visitzim-live.webp";

export const projects = [
  {
    slug: "visit-zimbabwe",
    title: "Visit Zimbabwe",
    category: "Full-stack",
    summary:
      "I built a tourism app for discovering Zimbabwe's destinations and experiences, with an API backend, a public-facing client and an admin panel.",
    link: "https://zim-tourism.vercel.app/",
    linkLabel: "Visit the live site",
    image: vision,
    imageAlt: "Preview of the Visit Zimbabwe tourism app",
    featured: true,
    credit: "Built for Zimbabwe's tourism sector",
    problem: {
      intro:
        "Zimbabwe's tourism sector reached a milestone of 2.3 million arrivals in 2025, driven by strong regional traffic (roughly 75% from Africa), KAZA UniVisa access and high-end safari recovery. However, Q1 2026 saw a sharp seasonal and geopolitical dip, with revenues down 34% quarter-on-quarter to $251M and average hotel occupancy sliding from 53% to 38%. Beneath the headline numbers, the industry suffers from structural digital, financial and logistical weaknesses, many of which a well-built private platform can directly solve.",
      points: [
        {
          heading: "Shallow e-commerce and fragmented booking",
          body: "While more than 70% of global travellers plan and book trips online, Zimbabwean tourism SMEs still rely heavily on manual emails, WhatsApp, PDF rate sheets and traditional B2B agents. E-commerce adoption is real but shallow, used mostly for marketing and social media rather than live, end-to-end transactional booking, and national parks and smaller operators lag far behind major hotel chains in real-time inventory and digital booking capability.",
          solution:
            "An instant-quote and live-availability booking layer built specifically for independent lodges, boutique stays, local guides and activity operators that cannot afford enterprise booking software, standardising pricing, cancellation terms and real-time availability so travellers no longer wait 48 hours for an email reply.",
        },
        {
          heading: "Multi-currency and payment friction",
          body: "Zimbabwe's multi-currency environment (USD, ZiG and South African rand in circulation) plus the government's planned transition toward a single domestic currency by 2030 confuse first-time international visitors and complicate local business planning. Small operators rely heavily on mobile money such as EcoCash as a de facto e-commerce channel, which foreign tourists cannot easily access.",
          solution:
            "A transparent, dual-audience checkout: international Visa, Mastercard, Apple Pay and USD settlement for foreign visitors, paired with local mobile money, ZiG and USD options for domestic and diaspora travellers. A plain-English money and tipping guide covering what notes to bring, card acceptance by park and ATM realities acts as a high-trust lead magnet.",
        },
        {
          heading: "Over-concentration on Victoria Falls",
          body: "Victoria Falls dominates international perception, and even during downturns its hotel occupancy stays resilient. Meanwhile, world-class destinations like Gonarezhou, Mana Pools, Matobo Hills, Lake Kariba/Binga and the Eastern Highlands suffer from poor online visibility and low off-season occupancy.",
          solution:
            "Positioning the platform as a multi-region itinerary builder. Instead of competing head-to-head with Victoria Falls-only booking sites, it packages Falls + X circuits, for example Victoria Falls to Hwange to Matobo, or Harare to Nyanga to Vumba, that cross-sell under-promoted lodges during the Q1 and Q2 low seasons.",
        },
        {
          heading: "Transport, road quality and connectivity uncertainty",
          body: "Industry leaders frequently cite poor road conditions, such as Harare to Kariba or Victoria Falls, expensive regional airfare, and unreliable power and internet inside parks as major deterrents for domestic and international travellers. Travellers lack reliable, up-to-date ground-truth data before driving or flying between destinations.",
          solution:
            "Acting as a single source of logistical truth: regularly updated road-condition reports, 4x4 versus sedan suitability, border wait times and fuel availability, with reliable transfers such as shuttle connections, verified private drivers and charter-flight aggregators bundled alongside accommodation so visitors can book the missing middle of their trip.",
        },
        {
          heading: "Information fragmentation and trust deficit",
          body: "Park entry fees, visa-on-arrival rules now covering 75 nationalities in 2026, KAZA UniVisa rules at $50 for Zimbabwe and Zambia, and operator licensing are scattered across government sites, PDFs and dated blogs. First-time travellers struggle to verify which small tour operators are legitimately registered with the Zimbabwe Tourism Authority (ZTA).",
          solution:
            "A ZTA-verified operator badge on every listing, paired with structured reviews, clear total-cost breakdowns that include ZimParks conservation and entry fees upfront with no hidden gate surprises, and up-to-date visa and entry checklists.",
        },
      ],
    },
    steps: [
      {
        title: "Store the application data",
        body: "I used MongoDB Atlas to store the tourism app's data.",
      },
      {
        title: "Build the API backend",
        body: "I built the API with Node.js and Express, connecting it to MongoDB Atlas to serve the application data.",
      },
      {
        title: "Build the public client",
        body: "I built the Next.js client in JavaScript and connected it to the API, presenting destinations, tours and trip-planning information.",
      },
      {
        title: "Add the admin panel",
        body: "I built an admin panel alongside the public client to manage the app's data through the API.",
      },
      {
        title: "Deploy the client",
        body: "I deployed the Next.js client on Vercel, making it publicly available.",
      },
    ],
    outcome:
      "Visitors can explore destinations and tours and enquire directly with local operators, while administrators can access a dedicated admin panel.",
    tools: ["Node.js", "MongoDB Atlas", "Express", "Next.js", "JavaScript"],
  },
  {
    slug: "ama-sunday-farmers-market",
    title: "AMA Sunday Farmers Market",
    category: "Front-end",
    summary:
      "A centralized, responsive web platform that connects farmers and buyers directly, with vendor registration and a dynamic gallery for seasonal produce.",
    link: "https://ama-sundays-market.vercel.app/",
    linkLabel: "Visit the live site",
    image: amasunday,
    imageAlt: "Preview of the AMA Sunday Farmers Market website",
    featured: false,
    credit: "Built for AMA Sunday Farmers Market",
    stats: [
      {
        value: "70",
        label: "farmers onboarded before launch",
      },
      {
        value: "50%",
        label: "faster vendor registration",
      },
    ],
    comparison: {
      before: {
        title: "Fragmented vendor coordination",
        body:
          "Farmers and buyers relied on decentralized communication and manual registration.",
      },
      after: {
        title: "One responsive marketplace",
        body:
          "A central platform brings vendor registration and seasonal produce discovery into one experience.",
      },
    },
    problem: {
      intro:
        "Local agricultural markets in Harare struggled with fragmented communication and decentralized vendor management, making it difficult for buyers and farmers to connect.",
      points: [],
    },
    steps: [],
    outcome:
      "Successfully onboarded 70 local farmers prior to launch and reduced vendor registration time by 50%.",
    tools: ["HTML", "React", "Tailwind CSS", "Next.js"],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
