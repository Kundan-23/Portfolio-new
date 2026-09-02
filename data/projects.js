export const projects = [
  {
    id: "about-me",
    title: "Kundan Chaudhari",
    slug: "about",
    type: "about",
    description: "UX Designer at the intersection of human intuition and machine intelligence. I design experiences that don't just look good — they convert, retain, and delight. Specialising in AI-integrated product design and conversion-focused UX strategy, I bring together deep user research, behavioural psychology, and modern AI tooling to build interfaces that feel inevitable.",
    aiExpertise: [
      { label: "AI-Assisted Design", detail: "Leveraging generative AI tools (Midjourney, Runway, Stable Diffusion) to rapidly prototype and concept visual directions, compressing weeks of exploration into hours." },
      { label: "Prompt Engineering for UX", detail: "Crafting precise prompts for LLMs to generate UX copy, microcopy, user personas, and journey maps — accelerating research and ideation pipelines." },
      { label: "AI Video & Motion", detail: "Producing AI-generated video content for brands using Runway Gen-2 and Kling AI, bridging the gap between visual design and motion storytelling." },
      { label: "Conversational UI Design", detail: "Designing chat interfaces, AI assistants, and voice-first experiences with a focus on natural language flows and zero-friction task completion." },
    ],
    conversionUX: [
      "Friction Audit & Reduction — Systematically identify and eliminate every micro-hesitation in user flows that prevents conversion.",
      "Behavioural Psychology in Design — Applying Fogg's Behaviour Model, Hick's Law, and Cialdini's principles directly to interface decisions.",
      "A/B Testing Frameworks — Designing controlled experiments that produce statistically significant insights, not just gut feelings.",
      "Emotional Design Triggers — Crafting moments of delight, urgency, and trust at precisely the right points in the user journey.",
    ],
    education: [
      { degree: "Master of Computer Applications [M.C.A]", year: "2025", school: "Bharati Vidyapeeth's Institute of Management and Information Technology" },
      { degree: "Bachelor of Science [B.Sc.CS]", year: "2023", school: "ICLE's Motilal Jhunjhunwala College of Science Commerce & Arts" }
    ],
    skills: {
      "UX Design": ["Wireframing", "Prototyping", "User Personas", "User Journeys", "Usability Testing"],
      "AI & Emerging Tech": ["Generative AI Tools", "Prompt Engineering", "Conversational UI", "AI Video Production", "LLM Interfaces"],
      "Conversion UX": ["Friction Mapping", "Behavioural Psychology", "A/B Testing", "Funnel Optimisation", "Emotional Design"],
      "Tools": ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Runway", "Midjourney"],
    },
    certifications: [
      "Meta Android Developer (Coursera)",
      "Google UI/UX Design (Coursera)",
      "UI/UX Design Specialization (Coursera / CALARTS)"
    ],
    contact: {
      email: "kundan7chaudhari@gmail.com",
      phone: "+917738213393"
    },
    media: []
  },
  {
    id: "mahapolice-ems",
    title: "Evidence Management System",
    slug: "maha police",
    description: "End-to-end UI/UX design for a government-level Evidence Management System developed for Maharashtra Government / Navi Mumbai Police. Designed structured dashboards for tracking, storing, and retrieving case evidence efficiently while minimizing cognitive load for officers in high-pressure environments.",
    techStack: ["FIGMA", "REACT", "TAILWIND CSS", "AI DEVELOPMENT TOOLS"],
    media: [
      "Screenshot 2026-07-06 132847.png",
      "Screenshot 2026-07-06 133009.png",
      "Screenshot 2026-07-06 133301.png",
      "Screenshot 2026-07-06 133440.png",
      "Screenshot 2026-07-06 133527.png",
    ].map(file => ({ type: "image", url: `/projects/Mahapolice EMS/${file}` }))
  },
  {
    id: "gicl-sports",
    title: "GICL Sports Platform",
    slug: "gicl sports",
    description: "Digital product design for the GICL Sports ecosystem, optimizing player roster sheets, tournament scheduling, and player statistics visualization with a stark, data-first user interface.",
    techStack: ["FIGMA", "EXCEL DATA PIPELINES", "WEBAPP DESIGN"],
    media: [
      "Screenshot 2026-07-06 133721.png",
      "Screenshot 2026-07-06 133746.png",
      "Screenshot 2026-07-06 133759.png",
      "Screenshot 2026-07-06 133814.png",
      "Screenshot 2026-07-06 133827.png",
      "Screenshot 2026-07-06 133858.png",
    ].map(file => ({ type: "image", url: `/projects/GICL Sports/${file}` }))
  },
  {
    id: "ai-visuals",
    title: "AI Visuals - Generative Imagery & Concept Art",
    slug: "ai visuals",
    description: "A curated collection of AI-generated conceptual artwork, dynamic sports silhouettes, and complex visual prompts exploring form, lighting, and narrative composition.",
    techStack: ["MIDJOURNEY", "STABLE DIFFUSION", "PROMPT ENGINEERING", "PHOTOSHOP"],
    media: [
      "Stadium Crowd Flashes.png",
      "Volleyball Player Tunnel Silhouette.png",
      "Volleyball Spike Silhouette.png",
      "carving.png",
      "warrior elephant.png",
    ].map(file => ({ type: "image", url: `/projects/Ai visuals/${file}` }))
  },
  {
    id: "ai-videos",
    title: "AI & NLP - Generative Video Pipeline",
    slug: "ai videos",
    description: "A series of conceptual and promotional video generation experiments leveraging advanced AI video synthesis models combined with NLP workflows for script-to-visual automation.",
    techStack: ["STABLE DIFFUSION", "RUNWAY GEN-2", "PYTHON", "FFMPEG"],
    media: [
      { type: "video", url: "https://drive.google.com/uc?export=download&id=1xywoQi0_9eJudppeWle2nj5rFPTNybAL" },
      { type: "video", url: "https://drive.google.com/uc?export=download&id=13uqk_qhKI8TWZ5tCXqQo8tSef6G91kOz" },
      { type: "video", url: "https://drive.google.com/uc?export=download&id=1pJLjIpCusbinmGPVSRdN8yzV-aZVajtV" },
      { type: "video", url: "https://drive.google.com/uc?export=download&id=1AfsUz8dEwP9Q5Ie9-9Bd-MXTjFM0fwl4" },
      { type: "video", url: "https://drive.google.com/uc?export=download&id=1bqMTLtU8OS0TtkOnr_yCZxSqHOVxvzrU" },
    ]
  },
  {
    id: "fashion-work",
    title: "Fashion Work - Editorial E-Commerce",
    slug: "fashion work",
    description: "A brutalist exploration of modern fashion e-commerce. Focused on high-contrast imagery, negative space, and rigid grid structures to emphasize garment texture and silhouette.",
    techStack: ["NEXT.JS", "TAILWIND CSS", "FIGMA", "SHOPIFY HYDROGEN"],
    media: Array.from({ length: 10 }, (_, i) => ({ type: "image", url: `/projects/fashion work/${i + 1}.png` }))
  },
  {
    id: "salad-soch",
    title: "Salad Soch - Health Tech Platform",
    slug: "salad soch",
    description: "A comprehensive digital ecosystem for a modern health food brand. The interface utilizes a clinical, stark design language to convey transparency, hygiene, and precision in nutrition tracking.",
    techStack: ["REACT NATIVE", "NODE.JS", "MONGODB", "AWS"],
    media: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26].map(num => ({ type: "image", url: `/projects/salad soch/${num}.png` }))
  },
  {
    id: "varq-jewels",
    title: "Varq Jewels - Luxury Branding",
    slug: "varq jewels",
    description: "A stark, minimalist digital presence for high-end jewelry. By relying heavily on negative space and monochromatic typography, the interface allows the intrinsic value of the physical pieces to dominate.",
    techStack: ["WEBGL", "FRAMER MOTION", "REACT", "GSAP"],
    media: [1, 3, 4].map(num => ({ type: "image", url: `/projects/varq jewels/${num}.png` }))
  }
];
