import gamblershotline from "../assets/images/gambleshotlinezimbabwe.webp";
import gamblershotlineCard from "../assets/images/gambleshotlinezimbabwe-card.webp";
import financialPipeline from "../assets/images/financial-pipeline.svg";
import financialPipelineCard from "../assets/images/financial-pipeline.webp";
import zivazimLive from "../assets/images/zivazim-live.webp";
import {
  LIGHTHOUSE_CAPTION,
  lighthouseProjectMetrics,
} from "./lighthouse";
import { retrySnippet, schemasSnippet } from "./snippets";

export const projects = [
  {
    slug: "zivazim",
    title: "ZivaZim",
    category: "Full-stack",
    summary:
      "A full-stack Zimbabwe tourism platform with a Next.js traveller-facing application, a separate administrative interface and a Node.js/Express REST API backed by MongoDB.",
    liveLink: "https://zim-tourism.vercel.app/",
    liveLinkLabel: "Visit the live site",
    image: zivazimLive,
    imageAlt: "Preview of the ZivaZim tourism platform",
    imageWidth: 1600,
    imageHeight: 800,
    featured: true,
    credit: "Personal full-stack tourism platform",
    role: "Full-stack developer",
    timeline: "Personal project",
    constraints: [
      "Separate traveller-facing and administrative experiences",
      "MongoDB-backed REST API",
      "Docker and AWS staging preparation",
    ],
    architecture: [
      {
        title: "Next.js public client",
        body: "Presents destinations, tours and trip-planning information.",
      },
      {
        title: "Node.js and Express API",
        body: "Provides validated application endpoints and centralized error handling.",
      },
      {
        title: "MongoDB and Mongoose",
        body: "Stores tourism content, users and application records.",
      },
      {
        title: "Administrative interface",
        body: "Uses the API to manage application data separately from the public client.",
      },
    ],
    keyDecisions: [
      "Separated public and administrative concerns while sharing a common API.",
      "Used role-based access control to protect administrative capabilities.",
      "Prepared infrastructure with CDK and GitHub Actions instead of claiming production deployment.",
    ],
    challenges: [
      "Separating public and administrative workflows without duplicating API behavior.",
      "Preparing staging infrastructure while preserving explicit production go/no-go gates.",
    ],
    lessons: [
      "A shared API contract keeps public and administrative clients aligned.",
      "Infrastructure readiness should be described separately from production deployment.",
    ],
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
        body: "Designed MongoDB and Mongoose data structures for destinations, tours, users and application records.",
      },
      {
        title: "Build the API backend",
        body: "Built a Node.js/Express REST API with validation, centralized error handling, OpenAPI documentation and MongoDB integration.",
      },
      {
        title: "Implement authentication and access",
        body: "Implemented JWT authentication and role-based access control for traveller-facing and administrative capabilities.",
      },
      {
        title: "Build the public and administrative clients",
        body: "Created a Next.js public client for discovering destinations and tours alongside an administrative interface for managing application data.",
      },
      {
        title: "Prepare deployment and operations",
        body: "Prepared Dockerized deployments and AWS staging infrastructure with CDK, environment configuration and GitHub Actions automation.",
      },
    ],
    outcome:
      "Visitors can discover destinations and tours while administrators manage application data through a dedicated interface.",
    metrics: lighthouseProjectMetrics("zivazim"),
    metricsCaption: LIGHTHOUSE_CAPTION,
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT",
      "RBAC",
      "Next.js",
      "JavaScript",
      "Docker",
      "AWS CDK",
      "GitHub Actions",
    ],
  },
  {
    slug: "gamblers-hotline-zimbabwe",
    title: "Gamblers Hotline Zimbabwe",
    category: "Front-end",
    summary:
      "A working React and TypeScript prototype created for Cedric Ndoro to demonstrate a confidential, accessible support platform for people affected by problem gambling in Zimbabwe.",
    liveLink: "https://www.gamblershotlinezimbabwe.co.zw/",
    liveLinkLabel: "Visit the live site",
    image: gamblershotline,
    cardImage: gamblershotlineCard,
    imageAlt: "Preview of the Gamblers Hotline Zimbabwe support platform",
    imageWidth: 3380,
    imageHeight: 1848,
    cardImageWidth: 1600,
    cardImageHeight: 875,
    featured: false,
    credit: "Working prototype for Cedric Ndoro",
    role: "Front-end developer",
    timeline: "Client prototype",
    constraints: [
      "Confidential and anonymous support pathways",
      "Accessible, responsive experiences across device sizes",
      "Content management without a backend service",
      "Prototype planned for launch after approval and funding",
    ],
    architecture: [
      {
        title: "React and TypeScript application",
        body: "Uses routed pages and reusable components for public support workflows.",
      },
      {
        title: "Context-based state",
        body: "Coordinates administrative authentication and resource management.",
      },
      {
        title: "LocalStorage persistence",
        body: "Stores CMS resources and categories in the browser.",
      },
      {
        title: "Safety-focused UI",
        body: "Provides emergency exit behavior and clear crisis-navigation pathways.",
      },
    ],
    keyDecisions: [
      "Kept the public experience anonymous and removed the need for account creation.",
      "Used a LocalStorage-backed CMS to keep the project lightweight and deployable.",
      "Prioritized emergency exit, responsive layout and accessibility-focused interactions.",
      "Kept the implementation explicitly positioned as a prototype pending approval and funding.",
    ],
    challenges: [
      "Keeping support pathways anonymous while presenting professional-help options.",
      "Providing CMS functionality without adding a backend service.",
    ],
    lessons: [
      "Safety and accessibility are product requirements, not optional polish.",
      "LocalStorage is useful for a lightweight prototype but not a durable multi-user backend.",
      "Prototype scope should clearly distinguish working UX from a production launch.",
    ],
    problem: {
      intro:
        "People affected by problem gambling need confidential, accessible pathways to crisis support, educational resources and professional help. The project brings those pathways into one responsive web experience.",
      points: [
        {
          heading: "Stigma keeps people away from help",
          body: "Someone worried about their gambling often avoids services that ask them to identify themselves, create an account or explain their situation before they can read anything useful. Front-loading friction loses the people who most need the service.",
          solution:
            "A public experience with no account creation, no identifying fields and an always-available emergency exit, so a visitor can read, self-assess and find help without leaving a trace or committing to a sign-up.",
        },
        {
          heading: "Support is split across unconnected services",
          body: "Helplines, self-assessment tools, educational material, peer support and professional directories usually live on separate sites with different vocabularies, so someone in distress has to assemble a plan from several places.",
          solution:
            "A single hub that links crisis navigation, self-assessment, recovery content, appointment and self-exclusion workflows and a professional-help directory behind one consistent, plain-language interface.",
        },
        {
          heading: "Crisis moments leave no room for complexity",
          body: "When someone is in distress, dense navigation, small touch targets and keyboard traps turn a supportive tool into another obstacle. Accessibility is a product requirement here, not polish.",
          solution:
            "Keyboard-friendly navigation, responsive layouts, readable type and accessibility-focused pages and controls, with an emergency exit that is reachable from every view.",
        },
      ],
    },
    steps: [
      {
        title: "Build the public support experience",
        body: "Created a responsive React and TypeScript interface with routing, crisis-navigation tools, self-assessment, educational resources, FAQs and professional-help directories.",
      },
      {
        title: "Add appointment and recovery workflows",
        body: "Built appointment, self-exclusion, peer-support and recovery-content interfaces to guide visitors through different support pathways.",
      },
      {
        title: "Create a content-management interface",
        body: "Added an authenticated administrative dashboard for managing resources and categories, with LocalStorage persistence and JSON import/export.",
      },
      {
        title: "Prioritize safety and accessibility",
        body: "Included emergency exit behavior, keyboard-friendly navigation, responsive layouts and accessibility-focused pages and controls.",
      },
    ],
    outcome:
      "Delivered a cohesive, responsive working prototype with support pathways, accessible resources and a content-management interface for Cedric Ndoro's planned launch after the relevant approval and funding.",
    metrics: lighthouseProjectMetrics("gamblers-hotline-zimbabwe"),
    metricsCaption: LIGHTHOUSE_CAPTION,
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "shadcn/ui",
      "Context API",
      "LocalStorage",
      "Vercel Analytics",
    ],
  },
  {
    slug: "financial-pipeline",
    title: "Financial Pipeline Extractor",
    category: "Data engineering",
    summary:
      "A Python ingestion pipeline for financial filings that extracts PDF and HTML/XBRL content, validates filing records and persists companies and filing relationships into SurrealDB.",
    sourceLink: "https://github.com/phil23-4/financial-pipeline",
    sourceLinkLabel: "View source",
    image: financialPipeline,
    imageAlt: "Architecture diagram for the Financial Pipeline Extractor",
    imageWidth: 1351,
    imageHeight: 686,
    cardImage: financialPipelineCard,
    cardImageWidth: 1351,
    cardImageHeight: 686,
    featured: false,
    credit: "Personal financial-document ingestion project",
    role: "Python data engineer",
    timeline: "Personal project",
    constraints: [
      "Local PDF and HTML/XBRL inputs",
      "OCR fallback for scanned documents",
      "Validated persistence to SurrealDB",
    ],
    architecture: [
      {
        title: "CLI and source detection",
        body: "Accepts local folders, SEC-style HTML directories, CSV references and single files.",
      },
      {
        title: "Parser layer",
        body: "Extracts PDF text, tables and metadata, with OCR fallback and BeautifulSoup/XBRL parsing.",
      },
      {
        title: "Pydantic validation",
        body: "Normalizes filing metadata before database writes.",
      },
      {
        title: "SurrealDB persistence",
        body: "Creates company and filing records plus graph relationships.",
      },
    ],
    keyDecisions: [
      "Used a common normalized schema for PDF and HTML/XBRL inputs.",
      "Applied retries, connection pooling and stale-record cleanup to database operations.",
      "Kept caller-provided metadata authoritative during extraction.",
    ],
    challenges: [
      "Handling inconsistent metadata and layouts across PDF and HTML filings.",
      "Recovering from OCR failures and partial database writes.",
    ],
    lessons: [
      "Normalize source-specific fields before Pydantic validation.",
      "Retries and stale-record cleanup are essential for repeatable ingestion.",
    ],
    problem: {
      intro:
        "Financial filings arrive in inconsistent PDF and HTML formats, making it difficult to extract reliable text, tables and metadata for downstream analysis.",
      points: [
        {
          heading: "Filings arrive in incompatible formats",
          body: "The same filing can arrive as a text-layer PDF, a scanned image PDF, a static HTML table or Inline XBRL. Extraction logic written for one shape silently produces empty or garbled output on another.",
          solution:
            "A parser layer that detects the source shape and dispatches to the right extractor, then normalizes every result into one schema so downstream code never branches on the original format.",
        },
        {
          heading: "Scanned filings defeat straightforward extraction",
          body: "Older filings and some exhibits have no text layer at all, so a normal PDF text extraction returns nothing and the record looks successfully processed while carrying no content.",
          solution:
            "An OCR fallback that engages when native extraction comes back empty, so image-only documents still yield text, tables and metadata instead of quietly empty records.",
        },
        {
          heading: "Interrupted batches corrupt the dataset",
          body: "Long ingestion runs hit rate limits, dropped connections and transient database errors. Without care, a failed mid-batch write leaves half-written records and stale rows that quietly skew later analysis.",
          solution:
            "Retry-aware database calls with exponential backoff, connection pooling for repeated writes, and stale-record cleanup so a re-run converges on the same clean state.",
        },
      ],
    },
    steps: [
      {
        title: "Ingest PDF and HTML filings",
        body: "Built a CLI-driven ingestion flow that detects document types, extracts native PDF text and tables, and falls back to OCR for scanned documents.",
      },
      {
        title: "Normalize filing metadata",
        body: "Extracted and normalized company names, filing dates, form types, exchanges and CIK values across PDF and Inline XBRL sources.",
      },
      {
        title: "Validate and persist records",
        body: "Validated extracted records with Pydantic before writing filing data and company-to-filing graph relationships to SurrealDB.",
      },
      {
        title: "Add resilient database operations",
        body: "Added retry-aware database calls, connection pooling, stale-record cleanup and batch retry behavior for incomplete or failed writes.",
      },
      {
        title: "Automate and test ingestion workflows",
        body: "Added CLI commands for local folders, SEC-style HTML directories, CSV references and single-file ingestion, supported by pytest coverage.",
      },
    ],
    outcome:
      "A reusable Python package that converts financial filings into validated, structured records and graph relationships for analysis.",
    metrics: [
      { value: "2,590", label: "Lines of Python" },
      { value: "29", label: "Modules" },
      { value: "5", label: "Test files" },
    ],
    metricsCaption: "Counted from the public repository, December 2026.",
    codeSamples: [schemasSnippet, retrySnippet],
    tools: [
      "Python",
      "Pydantic",
      "PDFPlumber",
      "PyPDF",
      "Tesseract OCR",
      "BeautifulSoup",
      "SurrealDB",
      "SurrealQL",
      "Click",
      "Loguru",
      "pytest",
    ],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNavigation(slug) {
  const index = projects.findIndex((project) => project.slug === slug);

  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}
