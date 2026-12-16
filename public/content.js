// All structured content lives here so the dossier sections stay declarative
// and easy to edit. Slugs / IDs are stable so the renderers can reference them.

window.AMT = {
  experience: [
    {
      id: "exp-nimble",
      role: "Artificial Intelligence Consultant",
      org: "Nimble Portal",
      start: "2019",
      end: "PRESENT",
      desc:
        "Owned components of client-facing computer-vision, document-understanding and " +
        "speech systems for insurance and healthcare operations.",
      points: [
        ["Document understanding", " for medical-expense reimbursement: ~150k invoices a month, 70%+ settled without human review. PyTorch models behind FastAPI; I designed the human-review path for the rest."],
        ["Vehicle-damage detection", " for underwriting and fraud prevention: trained the detection models, built the annotation platform the labelling team ran on (annotations stored in MongoDB), and shipped the inference service."],
        ["Deployment", ": packaged the document-understanding and damage-detection models as Docker services for Azure Kubernetes deployment, validated them in-container and optimised inference for GPU and multi-threaded CPU. Currently evaluating NVIDIA Triton Inference Server to consolidate model serving."],
        ["Call-centre speech", ": fine-tuned Whisper for domain-specific transcription, with speaker diarization and LLM summarisation for call analytics."],
        ["Also", ": consulting on a medical-imaging data platform, from 2D/3D labelling to integrated model training."],
      ],
      stats: [["~150k", "invoices a month"], ["70%+", "settled without human review"]],
      tag: "INDUSTRY",
    },
    {
      id: "exp-phd",
      role: "PhD Researcher",
      org: "Instituto de Telecomunicações",
      start: "2015",
      end: "2019",
      desc:
        "PhD in Electrical and Computer Engineering at Instituto Superior Técnico (final grade " +
        "19/20). Image restoration, MRI reconstruction and remote-sensing image fusion, " +
        "supervised by Prof. Mário Figueiredo. IBM Scientific Prize 2019.",
            tag: "RESEARCH",
    },
    {
      id: "exp-fellow",
      role: "Research Fellow",
      org: "Instituto de Telecomunicações",
      start: "2014",
      end: "2015",
      desc:
        "Project PAConvex: non-convex optimization and game-theoretic approaches for " +
        "imaging inverse problems. Improved Gaussian-mixture-based image denoising algorithms.",
      tag: "RESEARCH",
    },
    {
      id: "exp-argus",
      role: "Research Intern",
      org: "INESC-ID",
      start: "2013",
      end: "2013",
      desc:
        "Project ARGUS: activity recognition and object tracking. Built an interface " +
        "for trajectory monitoring and abnormal-event detection.",
      tag: "INTERNSHIP",
    },
  ],

  projects: [
    {
      id: "proj-shinkachi",
      lead: true,
      idLabel: "AI SYSTEM",
      badge: "LIVE",
      title: "Shinkachi",
      short: "Shinkachi",
      oneLine: "Value-investing verdicts",
      desc:
        "Born from my passion for investing. It's the tool I use to analyse stocks and " +
        "opportunities. Scores each stock criterion by criterion against published methods " +
        "(Graham, Buffett, Lynch, Greenblatt, Piotroski), and a tool-calling LLM agent " +
        "writes the analysis, kept visibly separate from the computed figures. The screener, " +
        "verdicts and valuations work without an account or API key; the AI features use your own key.",
      specs: [
        ["TYPE",   "AI research tool · web"],
        ["RUNS ON", "Self-hosted · Docker Compose · nginx"],
        ["STATUS",  "Public demo · no account or key needed to start"],
      ],
      stack: ["FastAPI", "Next.js", "OpenRouter"],
      links: [
        { href: "https://192-227-212-42.sslip.io/", label: "TRY APP ↗", primary: true },
      ],
      schematic: "verdict",
    },
    {
      id: "proj-nomly",
      lead: true,
      idLabel: "PRODUCT",
      badge: "LIVE",
      title: "Nomly",
      short: "Nomly",
      oneLine: "Gluten-free companion",
      desc:
        "Coeliac disease is part of daily life at home, and finding safe products and " +
        "restaurants was a constant struggle. So I built Nomly: scan a barcode, or photograph an unfamiliar ingredient " +
        "label and let the AI read it for hidden gluten. It also maps certified gluten-free " +
        "restaurants in 30+ countries, keeps a shelf of your saved products, and has a travel mode.",
      specs: [
        ["TYPE",   "Consumer app · mobile-first"],
        ["RUNS ON", "Production · installable web app"],
        ["STATUS",  "Active"],
      ],
      stack: ["React", "PWA", "AI label reading"],
      links: [
        { href: "https://www.nomly.xyz", label: "VISIT SITE ↗", primary: true },
      ],
      schematic: "scan",
    },
    {
      id: "proj-fires",
      lead: false,
      idLabel: "REMOTE SENSING",
      badge: "DEMO",
      title: "Portugal Fire Detection",
      short: "Fire detection",
      oneLine: "Satellite fire alerts",
      desc:
        "Motivated by Portugal's fire seasons. Ingests NASA FIRMS, Meteosat and Sentinel-2/3 data, " +
        "runs a MobileViT classifier over Sentinel-2 tiles, and emails alerts for areas you draw. " +
        "Public demo (a frozen August 2025 snapshot) and source.",
      specs: [
        ["TYPE",   "Remote sensing · CV"],
        ["DATA",    "FIRMS · Meteosat · Sentinel-2/3"],
        ["STATUS",  "Open · demo + source"],
      ],
      stack: ["PyTorch", "FastAPI", "MobileViT"],
      links: [
        { href: "https://huggingface.co/spaces/ateodoro/portugal-fires", label: "TRY DEMO ↗", primary: true },
        { href: "https://github.com/amteodoro/portugal-fire-detection", label: "VIEW CODE ↗", primary: false },
      ],
      schematic: "satellite",
    },
  ],

  papers: [
    { title: "A convergent image fusion algorithm using scene-adapted Gaussian-mixture-based denoising", venue: "IEEE Transactions on Image Processing", year: 2019 },
    { title: "Image restoration and reconstruction using targeted plug-and-play priors", venue: "IEEE Transactions on Computational Imaging", year: 2019 },
    { title: "Image restoration and reconstruction using variable splitting and class-adapted image priors", venue: "IEEE ICIP", year: 2016 },
  ],


  suggestedPrompts: [
    "What does Afonso actually do?",
    "Why hire Afonso?",
    "Tell me about Shinkachi",
    "Is Afonso open to new roles?",
    "What was the PhD about?",
  ],
};
