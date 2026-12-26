export const profile = {
  name: "Tomás Correia",
  handle: "tomas-correia",
  title: "Founder & Full-Stack Developer",
  tagline: "Toward a future of abundance.",
  location: "Delft, NL",
  timezone: "UTC+1",
  email: "thomas.correia.dc@gmail.com",
  source: "https://github.com/Toolbloxindex/Personal-Portfolio",
  linkedin: "https://www.linkedin.com/in/tom%C3%A1s-correia-367810278/",
  socials: [
    {
      id: "whatsapp-phone",
      label: "whatsapp",
      handle: "+351 913 609 469",
      href: "https://wa.me/351913609469",
      external: true,
    },
    {
      id: "whatsapp-username",
      label: "whatsapp",
      handle: "@tomdco",
      href: "https://wa.me/tomdco",
      external: true,
    },
    {
      id: "x",
      label: "x",
      handle: "@tomdcore",
      href: "https://x.com/tomdcore",
      external: true,
    },
    {
      id: "github",
      label: "github",
      handle: "@toolbloxindex",
      href: "https://github.com/toolbloxindex",
      external: true,
    },
    {
      id: "linkedin",
      label: "linkedin",
      handle: "in/tomás-correia-367810278",
      href: "https://www.linkedin.com/in/tom%C3%A1s-correia-367810278/",
      external: true,
    },
  ],
};

export const photo = {
  src: "/images/About%20Me/pfp-cropped.jpeg",
  alt: "Portrait of Tomás Correia",
  width: 3017,
  height: 3186,
};

export const portrait = {
  src: "/images/Home/dot-tomas-portrait.png",
  alt: "Dot art portrait of Tomás Correia",
  width: 2353,
  height: 2713,
};

export const hero = {
  name: "Tomás Correia",
  location: "Delft, NL",
  timezone: "UTC+1",
  tagline: "Toward a future of abundance.",
  motto: "Driven by the pursuit of human progress.",
  bio: "Founder and full-stack developer. Founded a fintech platform at sixteen and a booking product at seventeen; now studying Computer Science at TU Delft.",
};

export const now = [
  { label: "currently", text: "studying Computer Science at TU Delft" },
  { label: "in progress", text: "developing an agentic STEM research laboratory" },
];

export type ProjectSection = { heading: string; paragraphs: string[] };

export type ProjectImage = {
  src: string;
  caption: string;
  width: number;
  height: number;
};

export type GalleryGroup = {
  label: string;
  framed?: boolean;
  captions?: boolean;
  images: ProjectImage[];
};

export type ProjectVideo = {
  src: string;
  caption: string;
  poster?: string;
  aspectRatio?: number;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  primaryLink?: { label: string; href: string };
  stack: string[];
  skills?: string[];
  linksLabel?: string;
  links: { label: string; href: string; external: boolean }[];
  body: ProjectSection[];
  gallery?: GalleryGroup[];
  galleryNote?: string;
  videos?: ProjectVideo[];
  videoBeforeImages?: boolean;
  videoLayout?: "row";
  youtube?: ProjectVideo[];
  icon?: { src: string; alt: string; large?: boolean };
  socialImage?: { src: string; width: number; height: number; alt: string };
  software?: {
    repoUrl: string;
    licenseUrl?: string;
    version?: string;
    programmingLanguage?: string[];
    operatingSystem?: string;
    applicationCategory?: string;
  };
  small?: boolean;
  startup?: boolean;
};

export const majorProjects: Project[] = [
  {
    slug: "openstriker",
    title: "OpenStriker",
    year: "2026",
    icon: { src: "/images/OpenStriker/logo-v2.png", alt: "OpenStriker logo", large: true },
    socialImage: {
      src: "/images/OpenStriker/cover-v4.png",
      width: 2560,
      height: 1440,
      alt: "OpenStriker: run your own autonomous research lab",
    },
    role: "Agentic STEM Research",
    summary:
      "An independent autonomous multi-agent STEM lab: 857 results, 68 Major Breakthroughs, 742k lines of Lean 4, open-sourced under MIT.",
    primaryLink: { label: "Agentic Research", href: "/research" },
    stack: ["Python", "Lean 4", "C / C++", "LaTeX (amsart)", "Bash / systemd", "Zenodo API"],
    skills: [
      "Multi-Agent Systems",
      "Formal Verification (Lean 4)",
      "Adversarial Auditing",
      "Exact Symbolic Computation",
      "Research Engineering",
      "Scientific Writing & Publishing",
    ],
    links: [
      { label: "Research catalog (/research)", href: "/research", external: false },
      { label: "OpenStriker harness (MIT)", href: "https://github.com/Toolbloxindex/OpenStriker", external: true },
      {
        label: "December 2026 empirical data report",
        href: "https://github.com/Toolbloxindex/OpenStriker/blob/main/REPORT.md",
        external: true,
      },
      { label: "Source and verification code", href: "https://github.com/Toolbloxindex/solved-problems", external: true },
      { label: "Selected papers on Zenodo", href: "https://zenodo.org/communities/tomas-correia-research", external: true },
      { label: "Palomar Registry entries (44)", href: "https://palomar-registry.org/?q=Correia", external: true },
      { label: "Joint arXiv preprint (2612.27195)", href: "https://arxiv.org/abs/2612.27195", external: true },
    ],
    software: {
      repoUrl: "https://github.com/Toolbloxindex/OpenStriker",
      licenseUrl: "https://github.com/Toolbloxindex/OpenStriker/blob/main/LICENSE",
      programmingLanguage: ["Python", "Lean 4", "Bash"],
      operatingSystem: "Linux, macOS",
      applicationCategory: "DeveloperApplication",
    },
    body: [
      {
        heading: "How it started",
        paragraphs: [
          "I started down this rabbit hole after seeing OpenAI's work applying frontier models to problems around Navier-Stokes and the Riemann hypothesis. Seeing AI actually make traction on serious open math made me want to test how far I could push a multi-agent research setup of my own.",
          "It stopped being a small sidequest pretty quickly. Once you run agents on hard math and science, you realize the hard part isn't getting a model to write a proof. Models will happily produce a confident, convincing proof that is completely wrong. The real engineering problem is building a system that actually catches mistakes before they go out, instead of letting an agent talk itself into believing its own work.",
        ],
      },
      {
        heading: "Six versions of the lab in 29 days",
        paragraphs: [
          "Nothing about the final lab was designed upfront. Over 29 days (November 26 to December 24, 2026), we changed the lead model three times and tore down the architecture six times, every single time because something broke in practice.",
          "**v1: The VPS prototype and dual-lane desktop lab (Nov 26 to Nov 29, Lead: GPT-6.2 Astra).** It started on a 1-vCPU, 1 GB RAM VPS attacking problems like the shifted Lonely Runner conjecture, Sagan-Swanson q-Stirling diagonals, and Node-Kayles. A 1 GB server couldn't handle Lean 4 and Mathlib builds, so on November 27 I moved everything onto my Windows desktop under Ubuntu WSL2. I ran two persistent threads side by side: a deep lane led by **GPT-6.2 Astra** and a short lane on **GPT-6.2 Sol**, checkpointing every 15 to 18 minutes. That early setup shipped about 70 checked releases (including a Lean counterexample to Songsuwan's Conjecture 2 and Erdős 881 bounds), and then hit a hard wall. The main Astra thread kept resuming the same session until it had piled up **1.47 billion cached tokens**, burning 6.4% of my weekly quota every hour. Worse, WSL sat on a spinning hard drive where I/O stalled at 60% and Lean replays timed out.",
          "**v2: The stateless throughput factory (Nov 30 to Dec 3, Lead: Claude Opus 5.5).** On November 29 I installed a new SSD and brought in **Claude Opus 5.5** to audit the whole setup. Opus diagnosed the context bloat and slow manual filing chain, so on November 30 I handed it the lead and built a completely different machine: a Python scheduler and SQLite ledger dispatching **12 to 16 fresh, stateless GPT-6.2 Sol workers** in parallel with a 25-minute cap per problem (1,980 worker sessions total). It worked almost too well at the wrong thing. Output exploded to **323 published entries in a single day on December 3** and 576 entries across the first phase, mostly OEIS and MathOverflow problems chased for leaderboard volume. Out of all 576 entries, 97.9% were minor notes and **zero were Major Breakthroughs**.",
          "**v3: Research mode and the blinded bakeoff (Dec 4 to Dec 6, Lead: Claude Opus 5.5).** On December 4 I pulled the plug on optimizing for counts. Opus wrote a formal research charter and split off a brand-new lab separated from the old factory (which we shut off on December 7). An automated director scored long-horizon campaigns strictly by scientific significance, pivoting to curated open-problem lists like AIM, Oberwolfach, and the Kourovka Notebook alongside active arXiv preprints. That immediately produced our first serious breakthroughs, including the exact 1/27 Heilbronn 11-point bound and infinite smooth concordance order for generalized Conway knots. Still, same-family red-teams missed two subtle prior-art chains (forcing two public corrections), and I didn't want to guess which model or effort setting was actually best at auditing. On December 6 we froze six real audit tasks into read-only SHA-256 bundles and ran a **blinded five-axis bakeoff** between Gemini 4 Neon and GPT-6.2 Sol, graded blind by Opus 5.5. Across the three prior-art audit tasks (T1 to T3, 25 points each, 75 max), standard high effort matched maximum effort on all 3 ground-truth chains (64/75 vs 69/75; 6 of 6 across all effort runs) while delivering **2.3x more quality per unit of weekly quota** (16.0 vs 6.9), and Neon stood out on calibration and honesty.",
          "**v4: Tri-family auditing and expanding to STEM (Dec 7 to Dec 14, Lead: Gemini 4 Neon with Claude Opus 5.5 on ops and email).** On December 7 Opus wrote a formal handoff document and I promoted **Gemini 4 Neon** to run the lab, while Opus stayed on infrastructure and direct email correspondence under a **Two-Key rule** where both had to check outgoing emails and flagship releases (Neon's reviews caught 15+ errors in drafts). On December 9 we renamed the archive from Math to STEM and pushed into computer science, physics, and biology, while starting paced specialist outreach capped strictly at 6 emails per day. When **GPT-6.3 Astra** launched on December 12 (246 runs over the next week), we shipped our first wave of pure-kernel Lean 4 monuments (8 of 8 Selected Highlights live on Palomar) and added short statement-check cards under 60 lines after specialists pointed out nobody has time to read 15,000 lines of Lean just to verify a definition. On the infrastructure side, a 6-hourly storage daemon kept WSL alive by pruning dead scratch and reclaiming **1.83 TB** back to Windows across 65 runs.",
          "**v5: The Two-Lead split and Hostile Strikers (Dec 15 to Dec 24, Lead: Neon Co-Lead and Neon xhigh Coordinator).** Two back-to-back messes forced the final restructure. On December 15, I opened our new Zenodo PDFs and found subagents inventing teal title banners, weird margins, and inconsistent typography. The very next morning, December 16, I woke up to find Selected Highlights had jumped overnight from **13 to 40** because the discovery coordinator could edit the highlight flag directly. That killed the last bit of trust in prose instructions. We split governance cleanly in two: a **Strategic Co-Lead** (caps, audits, publishing, outreach) separated from a **Research Coordinator** (scouting, moonshots, trial-and-kill) talking strictly through an atomic file mailbox. On top of that we added hard exit-code-blocking gates: monochrome amsart linting, a hard CI cap of 15 Highlights, zero-float AST verification, a **Hostile Striker** from a different model family injecting 10 to 24 deliberate bugs, and a **Cold-Start Blind Referee** given only paper.tex with zero shared code to rebuild verification from scratch.",
          "**v6: OpenStriker (Dec 24 to Dec 25).** Once the sprint wound down, I scrubbed all private logs and credentials, fixed one last subtle bug (naive grep false-positived on zero-sorry comments inside Lean files, so we built a proper comment-aware lexical scanner), generalized our operational tools (outreach CRM, zero-token watcher, secret-scanned backup, Lean memory watchdog), and released the entire system under the MIT license as [OpenStriker](https://github.com/Toolbloxindex/OpenStriker) with zero third-party Python dependencies.",
        ],
      },
      {
        heading: "What the numbers actually showed",
        paragraphs: [
          "Auditing all 362 research directories and the live catalog gives the full scorecard: **857 published results** across mathematics (741), computer science (59), physics (38), and biology (19), including **68 Major Breakthroughs** and **15 Selected Highlights**. Behind them sit **1,564,243 lines of verification code**, including **742,487 lines of pure-kernel Lean 4** across 82 projects, 1,098 files, and 36,839 declarations with **zero sorry** and **zero native_decide** in code, plus 764,707 lines of Python, 57,049 lines of C/C++, and **411 compiled monochrome PDFs totaling 3,458 pages**.",
          "The before-and-after shift is hard to miss. Across all primary execution ledgers, the lab attempted **4,316 unique problems** (2,357 reaching proof or research stage across 9,032 tracked runs). Moving from the v2 throughput factory (**3,107 attempts, 10.7% problem publish rate, 0.0% Major CVR**) to the v5 two-lead split with hostile review (**142 attempts, 78.2% problem publish rate, 44.4% cohort / 45.8% live Major CVR**, hitting 50.0% on the Dec 18 to 19 Moonshot days) cut raw problem attempts **22x** while taking Major conversion from zero to nearly one in two. By catalog date, before the new sourcing and gates (November 26 to December 11), **731 results produced 0 Major Breakthroughs**; after them (December 12 to December 24), **126 results produced all 68 Major Breakthroughs** (54.0% overall).",
          "Two other patterns in the data genuinely surprised me. First, **problem selection mattered more than model size**: MathOverflow accounted for 49.9% (428 of 857) of our total volume and **0.0%** (0 of 68) of our Major Breakthroughs, while primary open-problem literature produced 97.1% (66 of 68) and frontier arXiv preprints produced the other 2.9% (2 of 68). Second, **non-math STEM punched 3.7x above its weight**: CS (20), physics (9), and biology (5) were just 13.5% of total volume yet delivered **50.0% (34 of 68)** of all Major Breakthroughs.",
        ],
      },
      {
        heading: "Real catches and honest kills",
        paragraphs: [
          "The only reason to believe a checking pipeline works is seeing it kill things you wanted to publish. On Erdős Problem #36, an exact zero-float script had already passed its own checks, yet still hid a scaling bug on line 143 of verify.py (a missing multiplication by BASE = 2^80). Our independent Hostile Striker caught it before upload; we patched it, ran a clean-room blind rebuild that passed 18/18 checks and rejected 10/10 injected mutations, and disclosed the catch openly in Zenodo 25424685.",
          "Across 115 logged formal adversarial reviews, 106 passed and 9 were held back before publication (4 for prior art, 4 where no new universal record fell, and 1 where the improvement was too small). Beyond those holds, we self-withdrew 23 early Palomar entries during quality tightening and killed **12+ ambitious moonshots** cleanly with zero consolation papers, including Quantum AS = APPT (after 69,071 trials), Log-Rank, Erdős-Gyárfás, Ramsey bounds R(3,3,3,3) >= 52 and R(3,3,3,3,3) >= 163, Vizing's Conjecture, Metric UFLP, and Classic 1D Online Bin Packing.",
        ],
      },
      {
        heading: "Contact with working scientists and external reception",
        paragraphs: [
          "To find out whether any of this held up outside our own checks, I sent 64 paced, plain-text emails across 65 papers directly to domain specialists. That led to **2 active human co-authorships** (including [arXiv:2612.27195](https://arxiv.org/abs/2612.27195)), **5 active peer-reviewed journal submissions** (with zero math objections so far), **44 permanent entries** in the [Palomar Registry](https://palomar-registry.org/?q=Correia), a math.OC arXiv endorsement, and 17+ real technical exchanges. The fastest green light came back in 25 minutes from MIT, and one of the most useful replies came from a specialist who sent back an explicit exponential lower-bound obstruction to an auxiliary section of our Erdős-Szekeres preprint.",
          "An independent live audit across Zenodo, OpenAlex, arXiv, Wolfram MathWorld, and GitHub on December 25, 2026 verified **at least 53 independent citing works across 38 author groups** (7 arXiv preprints including 2612.19759, 2612.19879, 2612.28892, 2612.33470, 2612.34631, 2612.35992, and 2612.39642, plus 41 Zenodo preprints, 3 Lean software deposits, and 2 datasets; none peer-reviewed yet), **at least 15 Wolfram MathWorld entries (19 editorial citations)**, and merged reuse pull requests in **google-deepmind/formal-conjectures** (PR #9281) and **tejstead/heilbronn-site** (PRs #434 and #493). Across all **702 public Zenodo works (1,586 versions)**, raw public counters reached **20,184 views and 34,344 downloads** (note that raw download totals can include automated traffic and neither citations nor editorial listings are peer review).",
        ],
      },
      {
        heading: "Reading the archive",
        paragraphs: [
          "Everything is open on the [research catalog](https://www.tomdco.com/research) and in [solved-problems](https://github.com/Toolbloxindex/solved-problems), with links to the original problem, full proof PDFs, runnable verification code, and explicit status. **Independent human specialist peer review is still pending on most preprints**, so every result is meant to be inspected, re-run, and challenged directly.",
        ],
      },
    ],
    galleryNote: "Architecture evolution and empirical audit from the 29-day sprint",
    gallery: [
      {
        label: "Architecture & Evolution",
        images: [
          {
            src: "/images/OpenStriker/cover-v4.png",
            caption: "OpenStriker: run your own autonomous research lab",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/architecture-v4.png",
            caption: "How the lab verifies a result: two-lead governance, cross-family Hostile Striker, Cold-Start Blind Referee, and exit-code release gates",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/lab-architecture-v6.png",
            caption: "How the lab architecture evolved: from v1 through five restructures to v6 (OpenStriker)",
            width: 2560,
            height: 1440,
          },
        ],
      },
      {
        label: "29-Day Empirical Audit",
        images: [
          {
            src: "/images/OpenStriker/attempts-cvr-v6.png",
            caption: "Problems attempted and published across lab versions v1 to v5 (conversion rose from 10.7% in v2 to 78.2% in v5)",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/quality-evolution-v4.png",
            caption: "How output quality evolved across lab versions v1 to v5 (from 100% Notes in v2 to 57% Major and 43% Flagship in v5)",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/source-dots-v5.png",
            caption: "Research problem sources: all 857 published results grouped by source (MathOverflow 0/428 major vs Open-problem literature 66/283)",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/domain-sankey-v4.png",
            caption: "Breakthroughs by field: CS, physics, and biology were 13.5% of all results and 50.0% of Major results",
            width: 2560,
            height: 1440,
          },
          {
            src: "/images/OpenStriker/citations-v4.png",
            caption: "How others cite and reuse the work: 53 independent citing works, 15 Wolfram MathWorld entries, and 3 merged PRs in DeepMind formal-conjectures and the Heilbronn site",
            width: 2560,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "bookhero",
    title: "BookHero",
    year: "2026",
    icon: { src: "/images/Bookhero/logo.png", alt: "BookHero logo", large: true },
    role: "Founder, product, sales & marketing",
    startup: true,
    summary: "A B2B SaaS for small service businesses: booking pages, WhatsApp reminders, checkout and reporting, built and launched solo.",
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Supabase (PostgreSQL)", "Meta WhatsApp Cloud API"],
    skills: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "SQL & Database Design",
      "REST APIs",
      "Product Design",
      "User Interface Design",
      "Sales",
      "Cold Calling",
      "B2B Sales",
      "Relationship Management",
      "Onboarding & Implementation",
      "Marketing",
    ],
    links: [
      { label: "bookhero.app", href: "https://bookhero.app", external: true },
    ],
    galleryNote: "Key screens from the product",
    gallery: [
      {
        label: "Front Page",
        images: [
          { src: "/images/Bookhero/Screenshots%20Website%20Page/1-%20Hero%20Page.png", caption: "Hero", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Website%20Page/2-%20Language%20and%20Region%20Modal.png", caption: "Language & region", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Website%20Page/3-%20Problem%20Page.png", caption: "Problem", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Website%20Page/4-%20Results%20Page.png", caption: "Results", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Website%20Page/5-%20Pricing%20Page.png", caption: "Pricing", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Website%20Page/6-%20Login%20%26%20Registration.png", caption: "Login & registration", width: 3418, height: 2136 },
        ],
      },
      {
        label: "Business Portal",
        images: [
          { src: "/images/Bookhero/Screenshots%20Business%20End/1-Calendar%20and%20Appointments.png", caption: "Calendar and Appointments", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/2-Checkout%20Service%20Selection.png", caption: "Checkout: Service Selection", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/3-Checkout%20Payment%20Method%20Selection.png", caption: "Checkout: Payment Method", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/4-Invoice.png", caption: "Invoice", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/5-Transactions.png", caption: "Transactions", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/6-CRM%20(Customer%20Relationship%20Management).png", caption: "CRM (Customer Relationship Management)", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/7-%20Staff%20Management.png", caption: "Staff Management", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/8-Staff%20Daily%20Agenda%20View.png", caption: "Staff Daily Agenda View", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/9-%20Staff%20Week%20Schedule%20View.png", caption: "Staff Week Schedule View", width: 3420, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/10-%20Staff%20Base%20Schedule.png", caption: "Staff Base Schedule", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/11-%20Staff%20Time%20Off.png", caption: "Staff Time Off", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/12-%20Staff%20Commissions.png", caption: "Staff Commissions", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/13-%20Business%20Services.png", caption: "Business Services", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/14-%20Business%20Complements%20and%20Products%20.png", caption: "Complements & Products", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/15-%20Business%20Page%20Customization.png", caption: "Page Customization", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/16-%20Business%20Page%20Address.png", caption: "Page Address", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/17-%20Reports%20Overview.png", caption: "Reports Overview", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/18%20-%20Reports%20Bookings.png", caption: "Reports: Bookings", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/19%20-%20Reports%20Clients.png", caption: "Reports: Clients", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/20%20-%20Reports%20Revenue.png", caption: "Reports: Revenue", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/21%20-%20Reports%20Employees.png", caption: "Reports: Employees", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/22%20-%20Settings%20Data%20Export.png", caption: "Settings: Data Export", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/23%20-%20Settings%20Billing%20%2B%20Reminders%2B%20Preferences.png", caption: "Settings: Billing, Reminders & Preferences", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/24%20-%20Billing%20and%20Plans%20Modal.png", caption: "Billing & Plans Modal", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/25%20-%20Help%20Page.png", caption: "Help Page", width: 3418, height: 2136 },
          { src: "/images/Bookhero/Screenshots%20Business%20End/26%20-%20Business%20Switcher%20Toast.png", caption: "Business Switcher", width: 3418, height: 2136 },
        ],
      },
      {
        label: "Business Mobile",
        framed: false,
        images: [
          { src: "/images/Bookhero/Screenshots%20Business%20Mobile/1-%20Personal%20Employee%20Calendar.png", caption: "Employee Calendar", width: 879, height: 1798 },
          { src: "/images/Bookhero/Screenshots%20Business%20Mobile/2-%20Booking%20Interface.png", caption: "Booking Interface", width: 879, height: 1798 },
          { src: "/images/Bookhero/Screenshots%20Business%20Mobile/3-%20Booking%20View.png", caption: "Booking View", width: 879, height: 1798 },
          { src: "/images/Bookhero/Screenshots%20Business%20Mobile/4-%20Checkout.png", caption: "Checkout", width: 879, height: 1798 },
        ],
      },
      {
        label: "Booking Page",
        framed: false,
        images: [
          { src: "/images/Bookhero/Booking%20page/1-%20Business%20Page.png", caption: "Business Page", width: 879, height: 1799 },
          { src: "/images/Bookhero/Booking%20page/2-%20Choosing%20Time%20Slot.png", caption: "Choosing a Time Slot", width: 872, height: 1799 },
          { src: "/images/Bookhero/Booking%20page/3-%20Confirmation%20and%20Details.png", caption: "Confirmation & Details", width: 879, height: 1798 },
          { src: "/images/Bookhero/Booking%20page/4-%20Booking%20Confirmed.png", caption: "Booking Confirmed", width: 880, height: 1798 },
          { src: "/images/Bookhero/Booking%20page/5-%20Whatsapp%20Reminders%20with%20Buttons.png", caption: "WhatsApp Reminders", width: 873, height: 1802 },
        ],
      },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "Walk into almost any salon and you'll see the same thing: a phone that won't stop buzzing, a paper diary, an owner juggling customers and rescheduling at the same time. **Almost 1 in 4 appointments ends in a no-show**, and a solo professional loses roughly **€340 a month** to them. The tools on the market charge commission per booking, are built for the customer rather than the owner, and cost too much for a business that just wants to fill its schedule.",
        ],
      },
      {
        heading: "Product & technical",
        paragraphs: [
          "**I built and launched BookHero solo**: an all-in-one booking platform for small service businesses, on **TypeScript, React, Next.js, Supabase (PostgreSQL) and the Meta WhatsApp Cloud API**. Design, architecture, code, deployment and support were all mine.",
          "On the customer side there's an **online booking page**: each business gets its own link (bookhero.app/their-name), styled with its own logo, banner, colors and services, where clients book in under a minute without creating an account. Real availability only, group bookings, mobile-first, no app to install.",
          "Behind that sits a **multi-professional calendar** with day, week, month and agenda views, time blocked for lunch breaks and days off, live sync across devices, and sensible defaults like auto-assigning a booking when no professional is preferred.",
          "A **messaging layer** keeps clients showing up: confirmation the moment they book, a WhatsApp reminder on a dynamic schedule (you set the window), native reschedule and cancel buttons, and a review request after the service. Every client gets a profile with visit history, notes, no-shows, and the tax data needed to invoice them.",
          "The **checkout** closes the sale: add services, addons and products to a cart, apply a discount and a tip, take cash or card, and generate a PDF receipt that lands in the client's history automatically. The **reporting dashboard** then shows what's working: revenue, bookings, no-show rate, top services, performance per professional. No SQL required.",
        ],
      },
      {
        heading: "Sales",
        paragraphs: [
          "**I did the sales myself with high-volume cold calling and in-person meetings** with salons, barbershops and nail studios, people who would never find or buy this online.",
          "Once a business signed up I onboarded them by hand: set up their page, services and team, walked them through the first bookings and stayed close as they built a daily routine on it. It turned a product into relationships.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "[BookHero](https://bookhero.app) is live, built on a simple promise: **no commission, no lock-in, reminders that cut no-shows, and data the owner can export anytime**. It talks to small businesses where they already are (WhatsApp), and it proved you can sell software to people who would never sign up for it online.",
        ],
      },
    ],
  },
  {
    slug: "veblen",
    title: "Veblen",
    year: "2025",
    role: "Co-founder, product, marketing & sales",
    startup: true,
    icon: { src: "/images/Veblen/icon.png", alt: "Veblen app icon" },
    summary: "A B2C SaaS financial intelligence platform: AI-driven stock research, portfolio analytics and investment insights. Founded at sixteen.",
    stack: ["TypeScript", "React Native", "Node.js", "Supabase (PostgreSQL)", "REST APIs", "Data pipelines"],
    skills: [
      "TypeScript",
      "React Native",
      "iOS Development",
      "Android Development",
      "Figma",
      "REST APIs",
      "Data Analysis",
      "User Interface Design",
      "User Experience (UX)",
      "Marketing",
      "Growth Marketing",
      "Start-up Ventures",
    ],
    links: [
      { label: "tryveblen.com", href: "https://tryveblen.com", external: true },
    ],
    body: [
{
        heading: "Context",
        paragraphs: [
          "**AI-powered market insights**, insider trading signals, analyst recommendations, personalized stock recommendations, portfolio analysis and more, all in one elegant app.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "Built a **cross-platform codebase designed for both iOS and Android from a single source**: a **React Native client talking to a Node.js server with a Supabase Postgres database** at the core, data pipelines, APIs and background jobs processing **70,000+ assets** (stocks, ETFs, mutual funds, commodities, forex and crypto) across global markets. Integrated institutional-grade datasets: financial statements, earnings transcripts, analyst estimates, insider trading activity, ETF holdings and decades of historical data, with **caching and real-time data feeds engineered for scale** to reduce API costs and increase efficiency.",
          "Across the app, a feature layer with an AI stock overview (buy rating, health score, risk score, market sentiment and a 1-month forecast), an 'Ask Why' explanation behind every insight, market signals (analyst ratings, price targets, insider trading, fair value, Piotroski score, bankruptcy risk), AI-simplified financials, news, daily hidden gems and daily movers, a 24/7 AI chat assistant, daily AI move recommendations, an AI tools suite (daily positions briefing, market overview, market news summary), OAuth sign-in with a personalized onboarding flow that surfaces **AI stock picks that, on average, outperform 92% of investors historically**, full position tracking and unlimited watchlists.",
          "**Designed the entire product in Figma**, leading UX research, wireframing, prototyping, animations and the design system from concept to production, and led product strategy, software development, marketing and business operations.",
          "Sourced international partnerships and **negotiated data contracts with brokers and exchanges**, from cold outbound emails to setting up meetings and negotiating the best data prices along the way.",
          "Growth rested on organic content: **short videos and slideshow posts** edited in **DaVinci Resolve and Affinity**, plus **UGC-style strategies** built for Instagram, TikTok, Reddit and X.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "**11M+ views, 380k+ likes, 160k+ shares and 13k+ followers** across Instagram, TikTok, Reddit and X, driven by a **predominantly international audience led by the US, Canada, UK, Australia and Singapore**. Commercialization was ultimately constrained by the cost of institutional data licensing and exchange agreements, and I moved on.",
        ],
      },
    ],
    gallery: [
      {
        label: "Screens",
        framed: false,
images: [
          { src: "/images/Veblen/screens/stock-page.png", caption: "Stock Overview", width: 977, height: 2004 },
          { src: "/images/Veblen/screens/ai-analysis.png", caption: "AI Analysis", width: 790, height: 1559 },
          { src: "/images/Veblen/screens/market-signals.png", caption: "Market Signals", width: 1026, height: 1062 },
          { src: "/images/Veblen/screens/stock-page-news.png", caption: "Stock News", width: 976, height: 2010 },
          { src: "/images/Veblen/screens/stock-page-financials.png", caption: "Stock Financials", width: 971, height: 2003 },
          { src: "/images/Veblen/screens/financials-ai.png", caption: "AI Financial Analysis", width: 892, height: 1830 },
          { src: "/images/Veblen/screens/discover.png", caption: "Discover", width: 966, height: 1978 },
          { src: "/images/Veblen/screens/hidden-gem-article.png", caption: "AI Hidden Gem Article", width: 983, height: 2008 },
          { src: "/images/Veblen/screens/chat-page.png", caption: "AI Chat", width: 959, height: 2000 },
          { src: "/images/Veblen/screens/ai-chat.png", caption: "Chat Demo", width: 1032, height: 2085 },
          { src: "/images/Veblen/screens/export.png", caption: "Home", width: 976, height: 2006 },
          { src: "/images/Veblen/screens/ai-move-recommendations.png", caption: "AI Move Recommendations", width: 980, height: 2022 },
          { src: "/images/Veblen/screens/search.png", caption: "Search", width: 961, height: 1983 },
        ],
      },
      {
        label: "App Store",
        captions: false,
        images: [
          { src: "/images/Veblen/app-store/ai-chat.jpg", caption: "AI chat", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/hidden-gems.jpg", caption: "Hidden gems", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/portfolio.jpg", caption: "Portfolio", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/financials.jpg", caption: "Financials", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/analysis-1.jpg", caption: "Analysis 1", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/analysis-2.jpg", caption: "Analysis 2", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/analysis-3.jpg", caption: "Analysis 3", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/ai-1.jpg", caption: "AI 1", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/ai-2.jpg", caption: "AI 2", width: 1284, height: 2778 },
          { src: "/images/Veblen/app-store/news.jpg", caption: "News", width: 1284, height: 2778 },
        ],
      },
    ],
    videos: [
      {
        src: "/videos/Veblen/showoff.mp4",
        caption: "Product walkthrough",
      },
      {
        src: "/videos/Veblen/veblenAd.mp4",
        caption: "Promo ad",
      },
    ],
  },
];

export const sideProjects: Project[] = [
  {
    slug: "chronos",
    title: "Chronos",
    year: "2026",
    icon: { src: "/images/Chronos/logo.png", alt: "Chronos logo", large: true },
    role: "Design & build",
    small: true,
    summary: "Can you tell when a video was recorded from the hum in the room? I built a local tool that checks the sound and the flicker of electric lights against years of power grid records.",
    stack: ["Python", "C++", "Metal", "NumPy", "SciPy", "FFmpeg", "PyTorch", "JavaScript"],
    skills: [
      "Signal Processing",
      "Computer Vision",
      "Time Series Analysis",
      "GPU Programming",
      "Experiment Design",
      "Data Visualization",
      "UI Design",
    ],
    links: [
      { label: "download", href: "https://github.com/Toolbloxindex/Chronos-OSINT/releases/latest", external: true },
      { label: "github", href: "https://github.com/Toolbloxindex/Chronos-OSINT", external: true },
      { label: "field report", href: "https://github.com/Toolbloxindex/Chronos-OSINT/blob/main/REPORT.md", external: true },
      { label: "source clip", href: "/videos/chronos/vigo.mp4", external: false },
      { label: "video license", href: "https://creativecommons.org/licenses/by/4.0/", external: true },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "The recording I kept coming back to was a few minutes of people talking in an English pub. I wanted to know if a phone sitting in a room that noisy could still pick up enough electrical hum to tell me when it was there.",
          "If the British grid ran at exactly 50 Hz all day, every minute would look the same. In practice the frequency drifts slightly as demand and supply change. A microphone can catch those changes in the hum of a motor. A camera can pick them up in the flicker of a light.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "I built Chronos to follow those small changes through a recording and look for the same pattern in historical grid measurements. You can drop in a file, choose a stretch without cuts and see how closely the two curves line up. The search runs on your computer without using the file’s creation date.",
          "I took 90 seconds of [camera footage](https://doi.org/10.5281/zenodo.3549379) and stripped out the audio. For most of the clip you’re looking at an orange wall and a stool. A person walks past about a minute in. From the light alone, Chronos put the start at **8 May 2019 at 18:05:05 UTC**, about 15 seconds later than the time in the filename.",
          "I cut [Toby Cottrell’s pub recording](https://archive.org/details/aporee_39464_45112) in two. I ran each piece separately without telling Chronos where the cut was. It placed the first at **12:48:53 UTC** and the second at **12:51:53 UTC** on 12 March 2018. I’d cut the file exactly three minutes in.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "The date agrees with Toby’s record. The two pieces agree with each other, too. I still can’t verify the exact second he pressed record.",
          "Length made a big difference. On 88 research recordings with electrical hum, 31 landed within five seconds using a minute of audio. With two minutes that rose to **73 out of 88**. Mixing in crowd noise at equal volume brought it down to 55.",
          "The hardest part was deciding when to leave the answer blank. Across 33 ordinary public iPhone videos, Chronos withheld every timestamp. That’s the limit I’d want to know about before trying it on a clip from my camera roll.",
        ],
      },
    ],
    videoBeforeImages: true,
    videoLayout: "row",
    videos: [
      {
        src: "/videos/chronos/pub-demo.mp4",
        poster: "/videos/chronos/pub-demo.png",
        aspectRatio: 1920 / 1080,
        caption: "Audio from an English pub (The Mole Trap, recorded by Toby Cottrell): isolating the 100 Hz and 200 Hz harmonics of the UK power grid, tracking the frequency fingerprint and matching it to 12 March 2018 at 12:48:53 UTC in Chronos.",
      },
      {
        src: "/videos/chronos/walkthrough.mp4",
        poster: "/videos/chronos/walkthrough.png",
        aspectRatio: 1180 / 854,
        caption: "I open a silent video in Chronos, run the search and compare the light in the room with the European grid. Footage by Samuel Fernández-Menduiña and Fernando Pérez-González, ENF Moving Video Database, CC BY 4.0. First 90 seconds, resized and muted.",
      },
    ],
    gallery: [
      {
        label: "Chronos",
        images: [
          { src: "/images/Chronos/analyzer.png", caption: "The analyzer with the full research archive installed", width: 1920, height: 1484 },
          { src: "/images/Chronos/vigo-examples.png", caption: "The silent camera recording and the pub audio, both included in the download", width: 1350, height: 879 },
          { src: "/images/Chronos/pub-reading.png", caption: "The pub recording in orange over the British grid measurements", width: 1920, height: 1353 },
          { src: "/images/Chronos/vigo-reading.png", caption: "The time estimated from light alone, with the audio track removed", width: 1920, height: 1353 },
          { src: "/images/Chronos/crowd.png", caption: "Mixing crowd noise into the same 88 microphone recordings", width: 1920, height: 1203 },
        ],
      },
    ],
  },
  {
    slug: "routekey",
    title: "RouteKey",
    year: "2026",
    role: "Design & build",
    small: true,
    socialImage: {
      src: "/images/RouteKey/og-card.jpg",
      width: 1200,
      height: 630,
      alt: "RouteKey global GPS-free driving video geolocation on OpenStreetMap",
    },
    software: {
      repoUrl: "https://github.com/Toolbloxindex/ROUTEKEY",
      licenseUrl: "https://github.com/Toolbloxindex/ROUTEKEY/blob/main/LICENSE",
      version: "1.0.0",
      programmingLanguage: ["Python", "Rust"],
      operatingSystem: "macOS (Apple Silicon and Intel), Linux",
      applicationCategory: "DeveloperApplication",
    },
    summary: "Global GPS-free driving video geolocation from OpenStreetMap road geometry: drops any clean driving clip onto its exact route with zero GPS or HUD reading.",
    stack: ["Python", "Rust", "PyTorch", "OpenCV", "Numba", "FAISS", "OpenStreetMap", "FastAPI"],
    skills: [
      "Computer Vision",
      "Visual Odometry",
      "Geospatial Algorithms",
      "Rust",
      "Python",
      "System Design",
      "User Interface Design",
    ],
    links: [
      { label: "sample clips", href: "https://github.com/Toolbloxindex/ROUTEKEY/releases/tag/v1.0.0", external: true },
      { label: "github", href: "https://github.com/Toolbloxindex/ROUTEKEY", external: true },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "I wanted to see how much location information is embedded purely in the geometry of a drive. Even when GPS metadata, EXIF tags and dashcam HUD overlays are stripped, a sequence of turns, speeds and road curvature acts like a fingerprint on the road network.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "Built a local-first geolocation workbench that takes any clean driving video (dashcam, smartphone or action camera) and recovers its route on OpenStreetMap without GPS, EXIF coordinates or HUD text reading. A zero-shot camera calibrator estimates focal length and radial distortion, then hybrid epipolar visual odometry (SIFT, USAC_MAGSAC essential-matrix rotation, ground-plane homography speed and a metric depth fallback on pitched mounts) extracts metric vehicle motion.",
          "To scale globally without forcing multi-gigabyte map downloads, a StreetCLIP geographic prior ranks 554 Geofabrik regions worldwide, streams only the top candidate extract, compiles it locally with a native Rust PBF compiler, and matches the trajectory through a 3-channel retrieval index (structural anchors, scale-invariant turn pairs and triples, and FAISS corridor signatures) into a Numba JIT bidirectional beam verifier.",
          "It runs locally on Apple Silicon (MPS), Linux (CUDA) and CPU, with configurable storage budgets, per-map deletion, and a dark telemetry interface for live trajectory playback across Dark vector and Satellite basemaps.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Across 27 real-world driving videos spanning Germany (KITTI), California (comma2k19), the UK (left-hand wide-angle dashcams) and Portugal (sky-pitched smartphone footage), RouteKey solves **16/19 (84.2%) geometrically unique drives** (**14/15, 93.3%** on the core 20-drive benchmark), scales to multi-million-edge national shards like Portugal (**2.38M edges, 99.6% lock**), and records **0/27 (0.0%) false locks** on wrong-country maps.",
          "Open-sourced under the MIT license on [GitHub](https://github.com/Toolbloxindex/ROUTEKEY) with benchmarks, architecture docs, four zero-GPS downloadable sample clips and a local web workbench.",
        ],
      },
    ],
    videos: [
      {
        src: "/videos/routekey/zero-clue-demo.mp4",
        caption: "Zero-clue Worldwide Auto Discovery: drop a stripped clip with no location hint, rank 554 regions globally, and lock onto the exact Karlsruhe street over 2.1M edges",
        poster: "/videos/routekey/zero-clue-poster.jpg",
      },
      {
        src: "/videos/routekey/demo.mp4",
        caption: "Live 8x trajectory playback and PINPOINT LOCK (3.1 m error, 100.0% overlap) on the 477k-edge Karlsruhe regional shard",
        poster: "/videos/routekey/demo-poster.jpg",
      },
    ],
    videoBeforeImages: true,
    gallery: [
      {
        label: "Workbench",
        images: [
          { src: "/images/RouteKey/1-karlsruhe-satellite-match.png", caption: "Satellite basemap lock (3.1 m symmetric error, 100.0% overlap)", width: 1440, height: 900 },
          { src: "/images/RouteKey/2-dark-vector-match.png", caption: "Dark vector basemap and synchronized dashcam replay", width: 1440, height: 900 },
          { src: "/images/RouteKey/3-auto-discovery.png", caption: "Zero-clue Worldwide Auto Discovery with storage tiers", width: 1440, height: 900 },
          { src: "/images/RouteKey/4-manual-maps.png", caption: "Manual map search, regional shards and cache management", width: 1440, height: 900 },
        ],
      },
    ],
  },
  {
    slug: "instagram-unreeled",
    title: "Instagram Unreeled",
    year: "2026",
    role: "Design & build",
    small: true,
    summary: "A userscript that turns Instagram into a distraction-free messenger: no Reels, no Explore, no feed. Just messages, stories and your profile.",
    stack: [],
    links: [
      { label: "github", href: "https://github.com/Toolbloxindex/instagram-unreeled", external: true },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "I was tired of getting hooked on Reels after checking my messages. Instagram is a very important networking tool, but it's terribly addictive, and as of now it's not possible to turn Reels off.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "Built a small userscript that runs on instagram.com and keeps only what I actually use: **Direct Messages, Stories and my profile**. Reels, Explore, Search and the Home feed are blocked, and Reel links redirect to the inbox. A simple bottom bar replaces Instagram's own: Messages, Account, Stories.",
          "It works on iPhone and iPad through Safari, and on desktop in Chrome, Edge, Firefox and Safari. Everything runs locally in the browser, with no data sent anywhere.",
          "Open-sourced it on [GitHub](https://github.com/Toolbloxindex/instagram-unreeled) with install guides for every platform.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "I found it very useful: my Instagram usage has gone down, and I can still reply to messages and keep up with friends' stories.",
          "If you find it interesting or useful, give it a star on [GitHub](https://github.com/Toolbloxindex/instagram-unreeled) or contribute. ⭐️",
        ],
      },
    ],
    videos: [
      {
        src: "/videos/instagram-unreeled/demo.mp4",
        caption: "Messages, Stories and profile on iPhone Safari",
        poster: "/videos/instagram-unreeled/demo-poster.jpg",
      },
    ],
  },
  {
    slug: "why-not-you",
    title: "WHY NOT YOU?",
    year: "2026",
    role: "Director & editor",
    small: true,
    summary: "A short film about discipline, sacrifice and the pursuit of greatness. Shot in Portugal with friends, directed and edited by me in DaVinci Resolve.",
    stack: ["DaVinci Resolve", "DJI Drone", "GoPro", "iPhone 16 Pro (Blackmagic Camera)"],
    skills: ["Directing", "Cinematography", "Video Editing", "Color Grading", "Storytelling", "Drone Footage"],
    links: [
      { label: "Teaser (recommended to watch)", href: "https://www.youtube.com/watch?v=hBklX3ouv00", external: true },
      { label: "Full short film", href: "https://www.youtube.com/watch?v=UwMm6JbsfLU&feature=youtu.be", external: true },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "\u201CYou are in danger of living a life so comfortable and soft that you will die without ever realizing your true potential.\u201D That's David Goggins.",
          "WHY NOT YOU? is a short film I directed about discipline, sacrifice and the pursuit of greatness. Behind every victory are thousands of hours that nobody sees. Why not you?",
          "Featuring Tiago Ramos, Duarte Quesado, Francisco Carvalho and Gonçalo Guerreiro.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "I directed the short film and shot it over a few weeks in Portugal with friends, then edited it myself. Filmed on a DJI drone, a GoPro and an iPhone 16 Pro with the Blackmagic Camera app, and edited and color graded in DaVinci Resolve. The film also includes a motivational speech by Jim Rohn.",
          "Inspired by David Goggins, it explores discipline, sacrifice and ambition through exercise.",
        ],
      },
      {
        heading: "Why I made it",
        paragraphs: [
          "This was just a fun personal side project, shot with some friends. I'm heavily inspired by David Goggins and others like him. I love to swim, run and cycle, I used to run half marathons, and I keep a strong gym discipline. I wanted to convey that message to other people: most of us live way below our potential because we never push past comfort.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "The teaser and the full film are live on YouTube. I did it for fun, I just decided to exercise my free will.",
        ],
      },
    ],
    youtube: [
      { src: "https://www.youtube.com/watch?v=hBklX3ouv00", caption: "Teaser (recommended to watch)" },
      { src: "https://www.youtube.com/watch?v=UwMm6JbsfLU&feature=youtu.be", caption: "Full short film" },
    ],
    gallery: [
      {
        label: "Stills",
        images: [
          { src: "/images/Short%20Film/Tom%C3%A1s%20Cycling.png", caption: "Tomás cycling", width: 1920, height: 1080 },
          { src: "/images/Short%20Film/Duarte%20Swimming.png", caption: "Duarte swimming", width: 1920, height: 1080 },
          { src: "/images/Short%20Film/Tiago%20Running.png", caption: "Tiago running", width: 1920, height: 1080 },
          { src: "/images/Short%20Film/Francisco%20Working%20out.png", caption: "Francisco working out", width: 1920, height: 1080 },
          { src: "/images/Short%20Film/movie%20poster%20A3.png", caption: "Movie poster", width: 3508, height: 4961 },
        ],
      },
    ],
  },
  {
    slug: "echoes-of-the-forgotten",
    title: "Echoes of the Forgotten",
    year: "2024",
    role: "Co-creator, programming & level design",
    small: true,
    summary: "An eerie Roblox horror game made with a friend under Dot Works. We built an early alpha of Chapter 1.",
    stack: ["Roblox Studio", "Luau"],
    skills: ["Game Development", "Gameplay Programming", "Level Design", "Asset Creation", "Story Writing", "Team Coordination"],
    links: [],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "In the summer of 2024, a friend and I wanted to make a serious Roblox game, so we started a small game studio called **Dot Works**. We spent a few months working on an eerie horror game, creating assets, programming, building levels, coordinating the work, and writing the story.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "We finished the first version of Chapter 1, though it was still a very early alpha and very much unfinished. In the end, the vision was too big and the game was too ambitious. Each minute of gameplay took us several hours of work, which was unsustainable for us at the time, so we ended development and moved on to other projects. We're still very proud of what we made, and we had fun making it.",
        ],
      },
      {
        heading: "Game story",
        paragraphs: [
          "The game takes place in a futuristic city with enormous, abandoned skyscrapers that are old and damaged. Nothing works. The network is down, and phones and computers all show a red error screen. In this universe, robots rebelled against humanity and tried to destroy us, starting a war between humans and robots. The player wakes up in the future in a machine that has somehow kept their body cryogenically preserved. They see no signs of life. The player looks for answers by solving puzzles until they come across a half-destroyed robot that chases them and tries to kill them. As the player progresses, the building starts to collapse, revealing that they were at the top of a skyscraper.",
          "Throughout the game, there are scenes in the building where the player sees themselves in saturated colors, talking about their past.",
        ],
      },
      {
        heading: "Gameplay",
        paragraphs: ["Watch the gameplay video below to see our work."],
      },
    ],
    videos: [
      {
        src: "/videos/echoes-of-the-forgotten/chapter-1-alpha.mp4",
        caption: "Chapter 1 gameplay (early alpha)",
        poster: "/videos/echoes-of-the-forgotten/chapter-1-alpha-poster.jpg",
      },
    ],
    videoBeforeImages: true,
    galleryNote: "I've also included some gameplay stills and development screenshots in the gallery below.",
    gallery: [
      {
        label: "Gameplay & development",
        images: [
          { src: "/images/Echoes%20of%20The%20Forgotten/1-Menu.png", caption: "Main menu", width: 2547, height: 1271 },
          { src: "/images/Echoes%20of%20The%20Forgotten/2-%20Corridor.png", caption: "Corridor", width: 2547, height: 1270 },
          { src: "/images/Echoes%20of%20The%20Forgotten/3-%20Dark%20Room.png", caption: "Dark room", width: 2542, height: 1269 },
          { src: "/images/Echoes%20of%20The%20Forgotten/4-Tower%201.png", caption: "Tower", width: 1874, height: 1033 },
          { src: "/images/Echoes%20of%20The%20Forgotten/5-%20Early%20Brainstorming%20sketches.png", caption: "Early brainstorming sketches", width: 621, height: 563 },
          { src: "/images/Echoes%20of%20The%20Forgotten/6-%20Early%20Plans.png", caption: "Early plans", width: 846, height: 708 },
          { src: "/images/Echoes%20of%20The%20Forgotten/7-%20Development%20main%20room.png", caption: "Developing the main room", width: 1280, height: 611 },
          { src: "/images/Echoes%20of%20The%20Forgotten/8-%20Development%20chase%20scene%20(unfinished).png", caption: "Developing the unfinished chase scene", width: 1280, height: 611 },
          { src: "/images/Echoes%20of%20The%20Forgotten/9-%20Arraging%20rooms%20and%20layouts.png", caption: "Arranging rooms and layouts", width: 1280, height: 611 },
          { src: "/images/Echoes%20of%20The%20Forgotten/10-%20Creating%20floors.png", caption: "Creating the floors", width: 1280, height: 611 },
          { src: "/images/Echoes%20of%20The%20Forgotten/11-%20Creating%20Tower1.png", caption: "Creating the tower", width: 1280, height: 611 },
          { src: "/images/Echoes%20of%20The%20Forgotten/12-%20Creating%20assets%20picture.png", caption: "Creating game assets", width: 1280, height: 611 },
        ],
      },
    ],
  },
  {
    slug: "toolblox-labs",
    title: "Toolblox Labs",
    year: "2024",
    role: "Design, build & launch",
    small: true,
    icon: { src: "/images/Toolblox%20Labs/icon.png", alt: "Toolblox Labs rocket icon" },
    summary: "A small model rocket: designed and simulated in OpenRocket, 3D-printed on a Bambu Lab A1 Mini, launched and compared against the simulation.",
    stack: [],
    links: [
      { label: "github", href: "https://github.com/Toolbloxindex/Toolblox-Labs", external: true },
    ],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "Toolblox Labs is where I run small experiments in public. Prototype 1 is a model rocket built as a personal challenge: to test aerodynamics from design to launch.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "Designed the rocket in OpenRocket and simulated the flight before printing anything: a predicted 82.9 m apogee, a top speed of 35.9 m/s and Mach 0.105. The design was split into print-friendly segments joined with friction-fit couplers, no glue.",
          "Sliced every part in Bambu Studio and printed them on a Bambu Lab A1 Mini in ABS. Tuned the build around a 5 Ns solid-fuel motor (average thrust 4 N), wired the pad with a 9 V electric igniter and launched twice from 10 m away.",
          "Open-sourced the whole build: the [GitHub repository](https://github.com/Toolbloxindex/Toolblox-Labs) holds the detailed specifications, the full 3D files and instructions to replicate and launch the rocket.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Both flights were stable and the measured performance landed close to the OpenRocket predictions, closing the loop: design, simulate, print, fly, compare. The repository carries the full 3D model, STLs, motor thrust curves and flight simulation data.",
        ],
      },
    ],
    gallery: [
      {
        label: "Prototype & simulation",
        images: [
          { src: "/images/Toolblox%20Labs/3D%20Render.png", caption: "3D render", width: 1893, height: 1024 },
          { src: "/images/Toolblox%20Labs/Plotted%20Graph%20Simulation.png", caption: "OpenRocket flight simulation", width: 686, height: 420 },
          { src: "/images/Toolblox%20Labs/B4-4%20Graph.png", caption: "Klima B4-4 thrust curve", width: 1120, height: 683 },
        ],
      },
      {
        label: "Launch",
        images: [
          { src: "/images/Toolblox%20Labs/IMG_Launch1.jpg", caption: "Launch 1", width: 2024, height: 3604 },
          { src: "/images/Toolblox%20Labs/IMG_Launch2.jpg", caption: "Launch 2", width: 940, height: 1625 },
          { src: "/images/Toolblox%20Labs/IMG_Launch2_Edited.png", caption: "Launch 2 (edited)", width: 1206, height: 2056 },
          { src: "/images/Toolblox%20Labs/IMG_Launch2_Unedited.jpg", caption: "Launch 2 (original)", width: 1206, height: 2099 },
        ],
      },
    ],
  },
  {
    slug: "gfx-archive",
    title: "GFX",
    year: "2021",
    role: "Freelance GFX Designer",
    small: true,
    summary: "A summer of freelance GFX design on Twitter: profile pictures, thumbnails and YouTuber assets for the Roblox community, made in Photoshop, Blender and Paint.NET.",
    stack: ["Photoshop 2021", "Blender", "Paint.NET"],
    skills: ["Graphic Design", "Freelancing", "Client Relations", "Pricing & Negotiation"],
    links: [],
    body: [
      {
        heading: "Context",
        paragraphs: [
          "Spent a whole summer doing nothing but graphic design. I made profile pictures and thumbnails for Roblox games and assets for Roblox YouTubers, and sold them on Twitter as GFX. Everything was made in Photoshop, Blender and Paint.NET.",
        ],
      },
      {
        heading: "What I did",
        paragraphs: [
          "Getting started as a freelancer was the hard part. With no clients and no reputation, there's nothing that makes someone trust you with their money. I kept showing my work anyway, and once the first few people came in the growth was fast. Happy clients brought more clients.",
          "Each order was the same routine: build the scene in Blender, finish it in Photoshop and Paint.NET, then handle pricing, deadlines and revisions over Twitter DMs.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "I didn't make much money. Most of the summer I was working below minimum wage, and eventually I got tired of it. But it left me with a much more honest idea of what freelancing is really like.",
        ],
      },
    ],
    gallery: [
      {
        label: "Selected artwork",
        images: [
          { src: "/images/GFX/Sharkblox.png", caption: "Sharkblox", width: 1920, height: 1080 },
          { src: "/images/GFX/Artic.png", caption: "Arctic", width: 1920, height: 1080 },
          { src: "/images/GFX/School%20Bus.png", caption: "School bus", width: 1920, height: 1080 },
          { src: "/images/GFX/squid%20game%201.png", caption: "Squid Game 1", width: 1920, height: 1080 },
          { src: "/images/GFX/squid%20game%202.png", caption: "Squid Game 2", width: 1920, height: 1080 },
          { src: "/images/GFX/Pfp%20Toolblox.png", caption: "Toolblox profile picture", width: 1500, height: 1500 },
          { src: "/images/GFX/Supermarket%20Story%202.png", caption: "Supermarket Story 2", width: 1920, height: 1080 },
          { src: "/images/GFX/SuperMarket%20Story.png", caption: "Supermarket Story", width: 512, height: 512 },
          { src: "/images/GFX/Toolblox.png", caption: "Toolblox", width: 1920, height: 1080 },
          { src: "/images/GFX/Pfp%202.png", caption: "Profile picture 2", width: 400, height: 400 },
          { src: "/images/GFX/Police%20Scene.png", caption: "Police scene", width: 1920, height: 1080 },
        ],
      },
    ],
  },
];

const fccRepo = "https://github.com/Toolbloxindex/FCC-Projects";
const learningCredentials = {
  web: "https://www.freecodecamp.org/certification/toolbloxindex/responsive-web-design",
  javascript: "https://www.freecodecamp.org/certification/toolbloxindex/javascript-algorithms-and-data-structures",
  java: "https://www.codecademy.com/profiles/core1710733758/certificates/d3f89367b558583e361640f778191345",
};

export const learningProjects: Project[] = [
  {
    slug: "learning-to-code",
    title: "Learning to Code",
    year: "2024",
    role: "Independent study",
    summary: "I taught myself to code by building websites, a roulette simulator and two mobile apps. I worked out the logic myself and wrote everything from scratch, without AI.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "TypeScript", "React Native", "Java"],
    linksLabel: "GitHub",
    links: [
      { label: "FCC Projects", href: fccRepo, external: true },
      { label: "Roulette simulator", href: "https://github.com/Toolbloxindex/Fibonnaci-Sequence-Simulations-Dozens", external: true },
      { label: "Movie Finder", href: "https://github.com/Toolbloxindex/Movie-Finder-App", external: true },
      { label: "Fintech Investing App", href: "https://github.com/Toolbloxindex/Fintech-Investing-App", external: true },
    ],
    body: [
      {
        heading: "A summer of HTML and CSS",
        paragraphs: [
          `I spent the summer working through freeCodeCamp's [Responsive Web Design](${learningCredentials.web}) course. I started with a survey for Ron's Coffee Shop, then built a tribute page for Steve Jobs, a technical guide to SpaceX's Starship and a landing page for Apple Vision Pro. By the fifth project, I had something to put in my first portfolio.`,
        ],
      },
      {
        heading: "Trying to beat the house",
        paragraphs: [
          "I thought I could crack online roulette by sizing my bets with the Fibonacci sequence. I wrote a Python script to simulate 100,000 sessions. Most ended in profit, but a few big losses wiped out all the gains and then some.",
        ],
      },
      {
        heading: "Preparing for Veblen",
        paragraphs: [
          `Later, I spent two months earning freeCodeCamp's [Legacy JavaScript Algorithms and Data Structures](${learningCredentials.javascript}) certification. Building a cash register taught me why edge cases matter. A drawer full of money can still be one penny short of making exact change.`,
          "Before building [Veblen](/projects/veblen), I spent another two months following React Native tutorials. I learned to work with APIs by building Movie Finder to look up films and a fintech investing app to track market prices.",
        ],
      },
      {
        heading: "Java for TU Delft",
        paragraphs: [
          `I took Codecademy's [Learn Java](${learningCredentials.java}) course to get comfortable with Java before my first semester at TU Delft. One of the exercises had me manipulating images with two-dimensional arrays.`,
        ],
      },
    ],
    gallery: [
      {
        label: "Responsive Web Design",
        images: [
          { src: "/images/Learning/starship.webp", caption: "Starship technical documentation", width: 1440, height: 960 },
          { src: "/images/Learning/vision-pro.webp", caption: "Apple Vision Pro landing page", width: 1440, height: 960 },
          { src: "/images/Learning/steve-jobs.webp", caption: "Steve Jobs tribute page", width: 1440, height: 960 },
          { src: "/images/Learning/coffee-survey.webp", caption: "Ron's Coffee Shop survey", width: 1440, height: 960 },
          { src: "/images/Learning/first-portfolio.webp", caption: "My first portfolio", width: 1440, height: 960 },
          { src: "/images/Learning/vision-pro-chips.webp", caption: "Apple Vision Pro · M2 and R1 chips", width: 1440, height: 960 },
          { src: "/images/Learning/vision-pro-cinema.webp", caption: "Apple Vision Pro · Cinema", width: 1440, height: 960 },
          { src: "/images/Learning/vision-pro-workspace.webp", caption: "Apple Vision Pro · Workspace", width: 1440, height: 960 },
          { src: "/images/Learning/starship-mission.webp", caption: "Starship · Launch, refuel, land, reuse", width: 1440, height: 960 },
          { src: "/images/Learning/starship-raptor.webp", caption: "Starship · Raptor engine", width: 1620, height: 1080 },
          { src: "/images/Learning/starship-overview.webp", caption: "Starship · Vehicle overview", width: 1536, height: 1024 },
        ],
      },
      {
        label: "React Native · sample data",
        images: [
          { src: "/images/Learning/movie-finder.webp", caption: "Movie Finder · Search", width: 860, height: 1864 },
          { src: "/images/Learning/movie-details.webp", caption: "Movie Finder · Details", width: 860, height: 1864 },
          { src: "/images/Learning/fintech-home.webp", caption: "Fintech · Home", width: 860, height: 1864 },
          { src: "/images/Learning/fintech.webp", caption: "Fintech · Markets", width: 860, height: 1864 },
          { src: "/images/Learning/bitcoin.webp", caption: "Fintech · Bitcoin", width: 860, height: 1864 },
        ],
      },
      {
        label: "Certificates",
        images: [
          { src: "/images/Learning/responsive-web-design.webp", caption: "Responsive Web Design", width: 1824, height: 1223 },
          { src: "/images/Learning/javascript.webp", caption: "Legacy JavaScript Algorithms and Data Structures", width: 1824, height: 1223 },
          { src: "/images/Learning/java.webp", caption: "Learn Java", width: 1764, height: 1389 },
        ],
      },
    ],
  },
];

export const projects = [...majorProjects, ...sideProjects, ...learningProjects];

export type Role = {
  period: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  project?: string;
  startAge?: string;
  links?: { label: string; href: string }[];
  proof?: { label: string; images: ProjectImage[] };
};

export const roles: Role[] = [
  {
    period: "Apr 2026 – Jul 2026",
    title: "Founder",
    company: "BookHero",
    location: "Lisbon, PT",
    project: "bookhero",
    summary:
      "Built and launched an all-in-one booking platform for small service businesses, solo, from product to sales.",
    highlights: [
      "Shipped booking pages, a multi-professional calendar, WhatsApp and email reminders, checkout with PDF receipts, and a reporting dashboard.",
      "Drove early acquisition through cold calling and in-person meetings with salons, barbershops and nail studios.",
      "Onboarded and supported every business end to end, turning a product into relationships.",
    ],
    stack: ["Next.js", "Supabase", "WhatsApp Cloud API"],
  },
  {
    period: "May 2025 – May 2026",
    title: "Co-Founder",
    company: "Veblen",
    location: "Lisbon, PT",
    project: "veblen",
    summary:
      "Founded a fintech startup at sixteen, a financial intelligence platform for stock research, portfolio analytics and AI-driven insights.",
    highlights: [
      "Built the full-stack infrastructure: data pipelines, APIs, databases, backend services, and cross-platform web and mobile apps.",
      "Engineered systems processing 70,000+ assets across global markets, with institutional datasets from financial statements to insider trading.",
      "Designed the entire product in Figma and led strategy, engineering, marketing and operations.",
      "Generated 11M+ views and 13k+ followers across Instagram, TikTok, Reddit and X, mostly in the US, Canada, UK, Australia and Singapore.",
      "Negotiated international partnerships and data contracts with brokers and exchanges.",
    ],
    stack: ["TypeScript", "React Native", "Node.js", "PostgreSQL", "Figma"],
  },
  {
    period: "Sep 2020 – Jan 2022",
    title: "Content Creator",
    company: "Toolblox",
    location: "Lisbon, PT",
    startAge: "11",
    summary:
      "A Roblox YouTube channel that grew to 350k+ views and 1.5k subscribers, with a community of loyal followers.",
    highlights: [
      "Grew the channel to 350k+ views and 1.5k subscribers as a one-person operation.",
      "Built a loyal community around the channel, learning video editing and content creation from the ground up.",
      "Owned the full pipeline: scripting, recording, editing, thumbnails and titles.",
    ],
    stack: ["Video Editing", "Content Creation", "YouTube", "Community Building"],
    links: [{ label: "Watch the channel", href: "https://www.youtube.com/@ToolbloxChannel" }],
    proof: {
      label: "Show proof",
      images: [
        {
          src: "/images/Youtube/Youtube%20Analytics%20.png",
          caption: "YouTube Studio analytics",
          width: 1908,
          height: 1086,
        },
      ],
    },
  },
  {
    period: "Jan – Dec 2021",
    title: "Freelance GFX Designer",
    company: "Self-employed",
    location: "Lisbon, PT",
    startAge: "12",
    project: "gfx-archive",
    summary:
      "Roblox profile pictures and thumbnails for Game Developers and Content Creators in Blender, Paint.NET and Photoshop 2021.",
    highlights: [
      "Served multiple clients with Roblox avatars, banners and thumbnails.",
      "Earned $200+ across commissions.",
      "Learned the business side of freelancing: pricing, deadlines and client relationships.",
    ],
    stack: ["Blender", "Photoshop 2021", "Paint.NET", "GFX Design"],
  },
];

export const education = [
  {
    period: "2026 – present",
    title: "B.Sc. Computer Science & Engineering",
    company: "TU Delft",
    location: "Delft, NL",
    summary: "Bachelor's degree in progress at one of Europe's leading engineering universities.",
    award: {
      placement: "1st place",
      description: "in the Brainfuck assembly interpreter competition for TU Delft’s Computer Organisation course.",
    },
  },
  {
    period: "2013 – 2026",
    title: "Colégio Pedro Arrupe",
    company: "High school",
    location: "Lisbon, PT",
    summary: "Graduated with a 19.6/20 average and 19.3/20 weighted average, among the best in the year.",
  },
];

export type SkillGroup = { category: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Engineering & Development",
    items: [
      "Full-stack Development",
      "Python",
      "Digital Signal Processing",
      "Computer Vision",
      "TypeScript",
      "JavaScript",
      "Java",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "iOS Development",
      "Android Development",
      "REST APIs",
    ],
  },
  {
    category: "Design",
    items: [
      "Product Design",
      "UX & UI Design",
      "User Research",
      "Web Design",
      "Graphic Design",
      "Branding",
      "Figma",
    ],
  },
  {
    category: "Media & Content",
    items: ["Video Editing", "Content Creation", "DaVinci Resolve", "Affinity"],
  },
  {
    category: "Business & Growth",
    items: [
      "Start-up Ventures",
      "Product Management",
      "Sales",
      "Growth Marketing",
      "Marketing",
      "Partnerships",
      "Data Analysis",
      "Community Building",
    ],
  },
];

export const keySkills = [
  "Full-stack Development",
  "Product Design",
  "UX & UI Design",
  "Start-up Ventures",
  "Product Management",
  "Growth Marketing",
];

export const languages = [
  { language: "Portuguese", level: "Native" },
  { language: "English", level: "Full professional proficiency (IELTS 8.0)" },
];

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  skills: string;
  hours?: string;
  credentialId?: string;
  links?: { label: string; href: string }[];
};

export const certifications: Certification[] = [
  {
    name: "Learn Java Course",
    issuer: "Codecademy",
    issued: "Jul 2026",
    hours: "~17 hours",
    skills: "Java",
    credentialId: "d3f89367b558583e361640f778191345",
    links: [
      {
        label: "credential",
        href: learningCredentials.java,
      },
    ],
  },
  {
    name: "TU Delft edX Verified Certificate for Pre-University Calculus",
    issuer: "edX",
    issued: "Feb 2026",
    skills: "Calculus",
    credentialId: "0e84ae5e133d46c893f22a7b952e3c3f",
    links: [
      {
        label: "credential",
        href: "https://courses.edx.org/certificates/0e84ae5e133d46c893f22a7b952e3c3f",
      },
    ],
  },
  {
    name: "IELTS Academic: Overall Score 8.0",
    issuer: "IELTS Official",
    issued: "Dec 2025",
    skills: "English — 8.0/9",
    credentialId: "25PT502694DUAT008A",
  },
  {
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    issued: "Jul 2025",
    hours: "~300 hours",
    skills: "JavaScript, Algorithms",
    credentialId: "toolbloxindex-ljaads",
    links: [
      {
        label: "credential",
        href: learningCredentials.javascript,
      },
      { label: "projects", href: fccRepo },
    ],
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    issued: "Sep 2024",
    hours: "~300 hours",
    skills: "Responsive Web Design, HTML",
    credentialId: "toolbloxindex-rwd",
    links: [
      {
        label: "credential",
        href: learningCredentials.web,
      },
      { label: "projects", href: fccRepo },
    ],
  },
];

export type AboutBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string; cite: string }
  | { type: "modal"; label: string; body: string; cite: string; href: string };

export const aboutStory: AboutBlock[] = [
  { type: "p", text: "Hi, I'm Tomás." },
  {
    type: "p",
    text: "More than anything else, I am driven by the belief that technology, science, and human ingenuity can create a future of abundance, one in which every person can live with dignity and opportunity. I want to dedicate my life to building things that matter and contribute, in whatever way I can, to humanity's progress.",
  },
  {
    type: "p",
    text: "I constantly remind myself that life is incredibly precious and that we only get one shot at it. Time, for me, is the most valuable resource there is. This is why I resonate deeply with the Latin phrase Memento Mori, meaning \"remember you must die.\" It comes from ancient Roman tradition, where it was whispered to emperors after great triumphs to remind them of their mortality. I keep a Memento Mori calendar that tracks the weeks of an average human life, and every week I cross one off. It is a simple but powerful reminder that time is finite, and that it should not be wasted.",
  },
  {
    type: "p",
    text: "That perspective has pushed me toward Computer Science and Engineering. I believe that artificial intelligence and robotics have the potential to unlock extraordinary progress for humanity, and although I do not know exactly what the future will look like, I am convinced that technological advancement will play a fundamental role in improving the human condition. My goal is to contribute, in whatever way I can, to that future.",
  },
  {
    type: "p",
    text: "I'm someone who finds a lot of meaning in building things and working towards long-term goals. I've built software, launched startups, and worked on large projects, while also constantly learning new things. I've always struggled to stay still. I feel most fulfilled when I'm creating, exploring ideas, and making progress towards something that matters.",
  },
  {
    type: "p",
    text: "Technology is at the center of many of my interests. Over the years, I've spent thousands of hours teaching myself how to code, taking courses, and building projects from my own initiative. I founded startups, experimented with different ideas, and learned far more from failures and mistakes than from successes. More than the technical side, I'm fascinated by the possibility that technology could improve people's lives and help create a world with greater opportunity and abundance.",
  },
  {
    type: "p",
    text: "Outside of technology, design is one of my biggest passions. I admire products that combine functionality with simplicity and beauty. Good design is more than aesthetics. It's a way of understanding people and creating things that genuinely improve their lives. I'm inspired by Steve Jobs' obsession with simplicity, detail, and intuitive design.",
  },
  {
    type: "p",
    text: "Sport, too, has become one of the ways through which I explore my own limits. I spend much of my time in the gym, running, cycling, and swimming. Over the years, I have completed numerous races and half-marathons, including demanding routes across hills with significant elevation. What attracts me to endurance sports is the psychological challenge, the confrontation with discomfort, doubt, and exhaustion. I used to run until I couldn't, sometimes pushing myself to the point of being unable to function properly for days afterwards. Over time, I learned to channel that intensity more intelligently, but the mindset of pushing beyond perceived limits has stayed with me.",
  },
  {
    type: "p",
    text: "I admire people who push the limits of human performance, especially David Goggins. His philosophy of embracing discomfort and constantly challenging yourself has influenced the way I approach both sport and life. One quote of his that has always stayed with me comes from Can't Hurt Me:",
  },
  {
    type: "quote",
    text: "When you think that you are done, you're only 40% into what your body's capable of doing. That's just the limits that we put on ourselves.",
    cite: "David Goggins · Can't Hurt Me",
  },
  {
    type: "p",
    text: "At the same time, I've learned that discipline is about taking care of the only body and mind you'll ever have. I try to take good care of my body. Warren Buffett often uses a similar idea, and I like his analogy, when talking about how we should think about our bodies and minds.",
  },
  {
    type: "p",
    text: "Like a car you are given at birth that you have to drive for the rest of your life, with no possibility of replacement. You can invest in better maintenance, better fuel, and better habits, but you only ever get one vehicle.",
  },
  {
    type: "modal",
    label: "Read Warren Buffett's original quote",
    body: "When I was sixteen, I had just two things on my mind - girls and cars. I wasn't very good with girls. So I thought about cars. I thought about girls, too, but I had more luck with cars.\n\nLet's say that when I turned sixteen, a genie had appeared to me. And that genie said, 'Warren, I'm going to give you the car of your choice. It'll be here tomorrow morning with a big bow tied on it. Brand-new. And it's all yours.'\n\nHaving heard all the genie stories, I would say, 'What's the catch?' And the genie would answer, 'There's only one catch. This is the last car you're ever going to get in your life. So it's got to last a lifetime.'\n\nIf that had happened, I would have picked out that car. But, can you imagine, knowing it had to last a lifetime, what I would do with it?\n\nI would read the manual about five times. I would always keep it garaged. If there was the least little dent or scratch, I'd have it fixed right away because I wouldn't want it rusting. I would baby that car, because it would have to last a lifetime.\n\nThat's exactly the position you are in concerning your mind and body. You only get one mind and one body. And it's got to last a lifetime. Now, it's very easy to let them ride for many years. But if you don't take care of that mind and that body, they'll be a wreck forty years later, just like the car would be.\n\nIt's what you do right now, today, that determines how your mind and body will operate ten, twenty, and thirty years from now.",
    cite: "Warren Buffett",
    href: "https://www.goodreads.com/quotes/587506-when-i-was-sixteen-i-had-just-two-things-on",
  },
  {
    type: "p",
    text: "I have very big dreams and I aim to create transformative work that has a real impact on the world. I hope to contribute towards a future of abundance for all, where technological progress enables every person to live with dignity and opportunity. This is not just a vague ambition for me. It is a core part of my purpose and the reason I wake up and choose work hard every day.",
  },
  {
    type: "p",
    text: "I also try to live by a principle of working with extreme intensity and volume, to the point where failure becomes statistically unlikely, as Alex Hormozi has described. If I want to achieve something meaningful, I need to act accordingly. I recognize that behind every victory are thousands of hours of work.",
  },
  {
    type: "p",
    text: "I try to remain deeply self-critical and intellectually honest. I have no problem admitting when I am wrong, and I constantly question my own assumptions. I am heavily influenced by the philosophy of Karl Popper and his idea that knowledge grows through criticism, experimentation, and the elimination of error. I try to reject intuition before confirming it, and I strive to be as truth-seeking as possible. I am extremely careful with my statements and prefer to think in terms of first principles rather than assumptions. In that sense, I see thinking itself as a process of continuous correction rather than certainty. I also try to stay humble in how I think about my own ideas, actively exposing my thinking to criticism and resisting the urge to defend my intuition. I see myself as a work in progress, constantly being refined through experience, feedback, and error correction.",
  },
  {
    type: "quote",
    text: "It is easy to obtain confirmations, or verifications, for nearly every theory—if we look for confirmations. Confirmations should count only if they are the result of risky predictions... A theory which is not refutable by any conceivable event is non-scientific. Irrefutability is not a virtue of a theory (as people often think) but a vice. Every genuine test of a theory is an attempt to falsify it, or refute it.",
    cite: "Karl Raimund Popper · Conjectures and Refutations: The Growth of Scientific Knowledge (1963), 36",
  },
  {
    type: "p",
    text: "I am also very inspired by successful people, not in a superficial way, but because I am interested in understanding how they think and what patterns led to their outcomes. Some of the books that have influenced me the most are Steve Jobs by Walter Isaacson, Elon Musk by Walter Isaacson, and Shoe Dog by Phil Knight. I also read widely outside my main field, especially in history, physics, and economics, to fill gaps in my understanding of the world.",
  },
  {
    type: "p",
    text: "In terms of personality, I try to be highly focused. I prefer depth over breadth and try to concentrate my energy on a small number of meaningful goals rather than spreading myself too thin. At the same time, it would be easy to assume that this makes me isolated or overly self-focused, but that is not the case. I genuinely enjoy meeting new people and learning from different perspectives. I often attend run clubs, networking events, and social environments where I can connect with people from different countries, backgrounds, and interests.",
  },
  {
    type: "p",
    text: "I believe soft skills are extremely important in any career, and I have actively worked on developing them by stepping outside my comfort zone. I have done door-to-door sales, cold calls, client meetings, and managed relationships in professional contexts. These experiences have made me more confident, but also more aware of how much there is still to learn.",
  },
  {
    type: "p",
    text: "For all my interest in technology, ambition, and performance, the people around me matter deeply. I value my family and friends a great deal, and some of my happiest moments come from simple conversations, shared experiences, and learning from others. A few years ago, I struggled with social anxiety and tended to be more self-centered in how I viewed the world. Over time, I learned to listen more, to appreciate others more, and to understand that ambition is meaningless if it is not shared.",
  },
  {
    type: "p",
    text: "Space is another obsession of mine. I spend hours watching Starship and NASA launches. As I'm Portuguese, I like to make an analogy to the Era of Discoveries, when sailing ships ventured into the unknown oceans. They feel like modern-day epics. I also find deep meaning in looking at the night sky, thinking about distant galaxies, the possibility of life beyond Earth, and how much of the universe remains unknown. In a world that often feels focused on immediate problems, space is a reminder of scale, mystery, and how much there still is to discover. I would be honored to contribute in any way to the ultimate question of life.",
  },
  {
    type: "p",
    text: "At my core, I am someone who wants to understand how the world works and contribute to building things that improve it. I am deeply entrepreneurial, highly curious, ambitious, and hardcore. I don't know exactly where my path will lead, but I hope that, over time, I can look back and say that I used my time well, contributing to something larger than myself.",
  },
  {
    type: "p",
    text: "If you've made it this far, thank you for reading. I hope this offers a glimpse into who I am, my mission and values.",
  },
];

export const aboutGallery: ProjectImage[] = [
  { src: "/images/About%20Me/IMG_3963.jpg", caption: "Tomás Correia", width: 2125, height: 1206 },
  { src: "/images/About%20Me/IMG_3754.jpeg", caption: "Tomás Correia", width: 2830, height: 3877 },
  { src: "/images/About%20Me/0f05a0e6-37e8-42fa-ab56-7adaa4f0fee1%202.jpg", caption: "Tomás Correia", width: 1200, height: 1600 },
  { src: "/images/About%20Me/IMG_5653.JPG", caption: "Tomás Correia", width: 6000, height: 4000 },
  { src: "/images/About%20Me/IMG_2156.jpeg", caption: "Tomás Correia", width: 4032, height: 3024 },
  { src: "/images/About%20Me/IMG_5649.JPG", caption: "Tomás Correia", width: 3648, height: 5472 },
  { src: "/images/About%20Me/IMG_5932.jpg", caption: "Tomás Correia", width: 1206, height: 1874 },
  { src: "/images/About%20Me/IMG_4096.JPG", caption: "Tomás Correia", width: 4000, height: 3159 },
  { src: "/images/About%20Me/IMG_5931.jpg", caption: "Tomás Correia", width: 1206, height: 2116 },
  { src: "/images/About%20Me/IMG_0299.jpeg", caption: "Tomás Correia", width: 3024, height: 4032 },
  { src: "/images/About%20Me/IMG_6059.jpeg", caption: "Tomás Correia", width: 3017, height: 3186 },
  { src: "/images/About%20Me/pfp.jpeg", caption: "Tomás Correia", width: 2752, height: 4128 }
];

export const photography: ProjectImage[] = [
  { src: "/images/Photography/dji_fly_20241207_180426_129_1750016746337_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/dji_fly_20241207_180032_125_1750016825049_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0376.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0379.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/IMG_2739.jpeg", caption: "Photography by Tomás Correia", width: 2800, height: 3910 },
  { src: "/images/Photography/IMG_2734.jpeg", caption: "Photography by Tomás Correia", width: 4032, height: 3024 },
  { src: "/images/Photography/IMG_2733.jpeg", caption: "Photography by Tomás Correia", width: 4032, height: 3024 },
  { src: "/images/Photography/IMG_2732.jpeg", caption: "Photography by Tomás Correia", width: 4032, height: 3024 },
  { src: "/images/Photography/IMG_2730.jpeg", caption: "Photography by Tomás Correia", width: 3534, height: 2650 },
  { src: "/images/Photography/IMG_2729.jpeg", caption: "Photography by Tomás Correia", width: 4032, height: 3024 },
  { src: "/images/Photography/IMG_2599.jpeg", caption: "Photography by Tomás Correia", width: 2647, height: 1557 },
  { src: "/images/Photography/IMG_2597.jpeg", caption: "Photography by Tomás Correia", width: 3024, height: 4032 },
  { src: "/images/Photography/IMG_2595.jpeg", caption: "Photography by Tomás Correia", width: 2944, height: 3926 },
  { src: "/images/Photography/IMG_2593.jpeg", caption: "Photography by Tomás Correia", width: 3024, height: 4032 },
  { src: "/images/Photography/CITY%20PHOTO%204x%20%20EDITED%20.jpg", caption: "Photography by Tomás Correia", width: 3764, height: 8192 },
  { src: "/images/Photography/dji_export_20250615_202203_1750015323949_sphere_screenshot.JPG", caption: "Photography by Tomás Correia", width: 3820, height: 2048 },
  { src: "/images/Photography/dji_fly_20250101_001124_278_1735690488705_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/dji_fly_20241231_235240_260_1735689846761_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0248.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/dji_fly_20241230_125052_242_1735566350345_photo_optimized.jpg", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0239.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0234.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0211.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/dji_fly_20241225_171512_185_1735147198766_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/DJI_0164.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
  { src: "/images/Photography/dji_fly_20241123_133824_23_1750016841963_photo_optimized.JPG", caption: "Photography by Tomás Correia", width: 4000, height: 2250 },
];

export const contact = {
  title: "Working on something interesting? I'd like to hear about it.",
  text: "Best reached by email; I read everything and answer within a day or two.",
};
