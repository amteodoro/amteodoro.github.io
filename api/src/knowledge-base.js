// Knowledge base chunks for RAG retrieval.
// Each chunk is a self-contained, first-person statement about Afonso Teodoro.
// Audience mix: AI/ML recruiters, prospective consulting clients, and curious peers.

export const KNOWLEDGE_CHUNKS = [
    // === IDENTITY & OVERVIEW ===
    {
        id: "identity-overview",
        category: "about",
        content: `My name is Afonso Teodoro. I am an AI engineer and researcher based in Lisbon, Portugal, currently working as an AI consultant. I hold a PhD in Electrical and Computer Engineering from Instituto Superior Técnico (IST), with a final grade of 19 out of 20. I have worked in machine learning since 2013: first in academic research, and since 2019 in industry, shipping solutions that solve real client problems.`
    },
    {
        id: "identity-focus",
        category: "about",
        content: `My core focus spans computer vision, NLP, and applied deep learning, with current work also covering LLM application systems: retrieval-augmented generation, prompt engineering, and workflow orchestration. I work across the path from data and modelling through evaluation, packaging, deployment, and the API or interface around it. I have owned components from model training through to the deployed API, working closely with the engineers and client stakeholders around them. I am happiest when the problem is technically real and the user is too.`
    },

    {
        id: "identity-languages",
        category: "about",
        content: `Languages I speak: Portuguese and fluent English (C2). Nationality: Portuguese, so I am an EU citizen and can work in any EU country without a visa or work permit.`
    },
    {
        id: "evidence-why-hire",
        category: "about",
        content: `Why hire me, and the evidence behind it: since 2019 I have shipped production machine learning for insurance operations. I helped build a document-understanding pipeline that processes around 150,000 invoices a month, with 70%+ of reimbursements settled without human review. For a vehicle-damage detection system used in underwriting and fraud prevention, I trained the detection models and built the annotation platform and the inference service. In a call-centre pilot I fine-tuned Whisper for domain-specific speech-to-text. On my own I designed, built and shipped Shinkachi (an explainable value-investing research app with a tool-calling LLM agent), Nomly (a gluten-free safety app that uses AI to read ingredient labels) and a satellite fire-detection service. My PhD at IST (19/20) won the IBM Scientific Prize 2019, and my research has 400+ citations. That track record of research depth plus shipped production systems is what I bring to a senior, lead or founding AI role.`
    },

    // === PROFESSIONAL EXPERIENCE ===
    {
        id: "exp-nimble",
        category: "experience",
        content: `Since 2019 I have been an AI consultant at Nimble Portal, working with client stakeholders and delivery teams to put machine-learning systems into use. In one anonymized insurance-operations engagement, I helped build a document-understanding workflow processing around 150,000 invoices per month, with 70%+ of reimbursements handled automatically. I also built the annotation platform for a vehicle-photo damage detector (annotations are stored in MongoDB, a document database), trained the models that supported insurance underwriting and fraud-prevention workflows, and exposed them through a service. In an insurance call-centre pilot, I fine-tuned Whisper for domain-specific speech-to-text and worked on diarization for analytics. On deployment: the document-understanding pipeline and the vehicle-damage detection models run on Azure with Kubernetes. I did not own the cluster itself; my part was packaging the models as Docker services, making sure they behaved as expected inside the containers, and optimising inference to run on GPU or multi-threaded CPU. I am currently evaluating NVIDIA Triton Inference Server as a way to consolidate model serving and handle model load better. My work spans data, modelling, annotation/review tooling, APIs, and delivery.`
    },
    {
        id: "exp-phd",
        category: "experience",
        content: `From 2015 to 2019 I held a PhD scholarship as a researcher at Instituto de Telecomunicações. I developed machine learning and optimization methods for image restoration (deblurring, super-resolution, denoising, inpainting), MRI reconstruction, and image fusion for remote sensing. The work produced several publications in IEEE journals and conferences.`
    },
    {
        id: "exp-msc-fellowship",
        category: "experience",
        content: `From 2014 to 2015 I held a research fellowship as an MSc holder at Instituto de Telecomunicações, working on Project PAConvex. The work centred on non-convex optimization and game-theoretic approaches to imaging inverse problems, and on improving Gaussian-mixture-based image denoising.`
    },
    {
        id: "exp-inesc",
        category: "experience",
        content: `In 2013 I held a scientific initiation scholarship at INESC-ID, working on Project ARGUS. I built tooling around activity recognition and object tracking, including a trajectory monitoring interface for abnormal event detection.`
    },

    // === EDUCATION ===
    {
        id: "edu-phd",
        category: "education",
        content: `I did my PhD in Electrical and Computer Engineering at Instituto Superior Técnico (IST) in Lisbon, one of Portugal’s leading engineering schools. My thesis, "Mixture Models for Inverse Imaging Problems — Going Beyond Denoising in a Plug-and-Play Fashion", was supervised by Professor Mário Figueiredo and covered image restoration and reconstruction with optimization methods and learned priors. I finished with a final grade of 19 out of 20.`
    },

    {
        id: "edu-msc",
        category: "education",
        content: `Before the PhD I did an MSc in Electrical and Computer Engineering at Instituto Superior Técnico (2012–2014), finishing with 18 out of 20. My MSc thesis, "Single-frame Image Denoising and Inpainting using Gaussian Mixture Models", was supervised by Professor Mário Figueiredo and Doctor Mariana Almeida.`
    },
    {
        id: "award-ibm",
        category: "education",
        content: `In 2019 I received the IBM Scientific Prize for my work "Adapt to survive – Targeted priors in plug-and-play image restoration", part of my PhD research.`
    },

    // === PUBLICATIONS (overview + top 3 by citations) ===
    {
        id: "pub-overview",
        category: "publications",
        content: `I have published in peer-reviewed venues including IEEE Transactions on Image Processing, IEEE Transactions on Computational Imaging, and IEEE Transactions on Geoscience and Remote Sensing. The work spans image restoration, plug-and-play priors, MRI reconstruction, and hyperspectral imaging. Google Scholar lists 400+ citations. The full list is on Google Scholar: https://scholar.google.com/citations?user=TV9RYGAAAAAJ&hl=en.`
    },
    {
        id: "pub-tip2018",
        category: "publications",
        content: `One of my most-cited papers is "A convergent image fusion algorithm using scene-adapted Gaussian-mixture-based denoising", published in IEEE Transactions on Image Processing (2019). It introduces an image fusion method based on Gaussian-mixture denoising with formal convergence guarantees. It is the paper I would point to first if you want a representative read of my PhD work.`
    },
    {
        id: "pub-icip2016",
        category: "publications",
        content: `"Image restoration and reconstruction using variable splitting and class-adapted image priors" was published at IEEE ICIP in 2016. It proposes a variable-splitting optimization scheme that uses class-adapted priors for image restoration. It was an early step toward the plug-and-play line of work I extended in later papers.`
    },
    {
        id: "pub-icpram2015",
        category: "publications",
        content: `"Single-frame Image Denoising and Inpainting Using Gaussian Mixtures" was published at ICPRAM in 2015. It addresses denoising and inpainting (filling in missing image regions) within a single Gaussian-mixture framework. It grew out of my MSc thesis and became a stepping stone for my later PhD work.`
    },

    // === SKILLS ===
    {
        id: "skills-languages",
        category: "skills",
        content: `Python is my primary language and the one I reach for by default for anything AI- or data-related. JavaScript and TypeScript are my second working languages.`
    },
    {
        id: "skills-ai-core",
        category: "skills",
        content: `My core machine-learning skills are in computer vision (classification, detection, segmentation, and image restoration) and natural language processing (information extraction, semantic matching, and intent classification). I have also worked on speech-to-text and diarization. I work primarily in PyTorch, with TensorFlow where projects require it. I am comfortable across the lifecycle: dataset design, training, evaluation, packaging, and serving.`
    },
    {
        id: "skills-llm",
        category: "skills",
        content: `For LLM application work I use retrieval-augmented generation, prompt engineering, and workflow orchestration. I have fine-tuned computer-vision models and a speech-to-text model (Whisper), but not LLMs — I have not trained custom LLM weights in production. My usual tooling includes Hugging Face Transformers, LangChain and LangGraph for tool-calling agents when the workflow warrants it, and hosted model APIs such as OpenAI, Anthropic, and OpenRouter. This very site runs a small RAG system for its chatbot.`
    },
    {
        id: "skills-mlops",
        category: "skills",
        content: `On the engineering side I work with Docker for packaging, FastAPI for Python services, and Git for everything. I have experience wiring up CI/CD pipelines and serving models behind HTTP APIs. In production my model services are packaged as Docker containers and deployed on Azure Kubernetes; I optimise them for GPU or multi-threaded CPU inference, and I am evaluating NVIDIA Triton Inference Server for model serving. For document storage I have used MongoDB.`
    },
    {
        id: "skills-frontend",
        category: "skills",
        content: `I build the frontend needed to ship AI products; AI/ML remains my headline service. I have shipped a production React app (Nomly) and a vanilla-JavaScript static site (this one). I can build the interface an AI tool needs.`
    },

    // === STACK SUMMARY ===
    {
        id: "stack-summary",
        category: "skills",
        content: `My current working stack is Python, primarily PyTorch with TensorFlow where projects require it, FastAPI, Docker, MongoDB, and Git. For LLM applications I use RAG, prompt design, workflow orchestration, Hugging Face Transformers, LangChain when useful, and hosted model APIs such as OpenAI, Anthropic, and OpenRouter. On the frontend I use React or vanilla JavaScript, depending on the product.`
    },

    // === DOMAINS / PROBLEM AREAS ===
    {
        id: "domains-production",
        category: "domains",
        content: `The production problems I have worked on include document understanding and information extraction, image classification, object detection and segmentation, semantic matching, and intent classification. I have also worked on speech-to-text and speaker diarization. These are areas where I can talk concretely about data, evaluation, and trade-offs rather than in generalities.`
    },
    {
        id: "domains-academia",
        category: "domains",
        content: `My academic work focused on image reconstruction and restoration — denoising, deblurring, super-resolution, and inpainting — with related work in MRI reconstruction and remote-sensing image fusion. This work formed the core of my PhD and most of my publications.`
    },
    {
        id: "domains-personal",
        category: "domains",
        content: `Outside client work, I build my own products: Shinkachi, an explainable value-investing research app with a tool-calling LLM agent; Nomly, an app for safer gluten-free living; and a satellite-imagery fire-detection service. These are projects I chose to build independently, not client commissions.`
    },

    // === PROJECTS ===
    {
        id: "project-nomly",
        category: "projects",
        content: `Nomly is one of my featured projects — an AI companion for safer gluten-free living, aimed at people with celiac disease. I built it from first-hand experience: celiac disease is part of daily life at home, and finding safe products and restaurants was a constant struggle. It lets you scan product barcodes for gluten safety, find certified and community-listed gluten-free restaurants in 30+ countries, keep a shelf of saved products (and check them for recipe changes), share field notes with the community, and use a travel mode that switches to a destination country with a local-language restaurant phrase and the local coeliac association. When a barcode is not in the database, you can photograph the ingredient label and an AI model reads it, flagging hidden gluten sources such as barley malt, rye, or wheat starch; you can also turn on screening for dairy, eggs, fish, nuts, shellfish, or soy. Nomly is built in React and runs in the browser; it can be installed to the home screen like an app (there is no App Store listing). It is available at https://www.nomly.xyz.`
    },
    {
        id: "project-fire",
        category: "projects",
        content: `Portugal Fire Detection is a personal project that monitors fires over Portugal, motivated by the country's fire seasons. It ingests active-fire data from NASA FIRMS (VIIRS and MODIS), Meteosat and Sentinel-3, searches Sentinel-2 imagery, and runs a MobileViT classifier (PyTorch, Hugging Face Transformers) over Sentinel-2 tiles to flag burning vegetation. Users can draw areas of interest and get email alerts; the backend uses FastAPI and PostGIS. The public demo is read-only and runs on a frozen August 2025 data snapshot (no live alerts there); it is available at https://huggingface.co/spaces/ateodoro/portugal-fires, and the source is at https://github.com/amteodoro/portugal-fire-detection.`
    },

    {
        id: "project-shinkachi",
        category: "projects",
        content: `Shinkachi is my lead personal project: a web app for explainable value-investing research. I built it out of my passion for investing, and it is the tool I use myself to analyse stocks and opportunities. It scores each stock criterion by criterion against published methods — Benjamin Graham, Warren Buffett, Peter Lynch, Joel Greenblatt's Magic Formula, and the Piotroski F-score — plus a combined house verdict (BUY, WATCH, or AVOID), and shows which checks passed and failed. A tool-calling LLM agent (plain OpenAI SDK code over OpenRouter; it was originally built with LangGraph) with financial analysis tools (deep dives, competitor analysis, price projections) writes the AI narrative, which the interface keeps visibly separate from computed figures. It is built with Next.js and TypeScript on the frontend and FastAPI on the backend, with data from yfinance, Financial Modeling Prep and SEC EDGAR, and LLMs via OpenRouter with model fallbacks. It runs as a public demo: without an account or any API key, visitors can use the screener, verdicts, DCF and sticker price, charts, compare and peers; signing up adds watchlists, portfolios and a journal; AI, news and premium-data features need the visitor's own API keys. Sign-up uses Cloudflare Turnstile and a disposable-email check, with per-user rate limits. It is self-hosted with Docker Compose and nginx. It is research and education, not investment advice. The live demo is at https://192-227-212-42.sslip.io/.`
    },

    // === RESEARCH AREAS ===
    {
        id: "research-image-restoration",
        category: "research",
        content: `My PhD research centred on image restoration and reconstruction: deblurring (removing motion or out-of-focus blur), super-resolution (increasing resolution), denoising (removing noise), and inpainting (filling in missing regions). I developed methods that combined optimization with learned priors based on Gaussian mixture models.`
    },
    {
        id: "research-plug-and-play",
        category: "research",
        content: `A significant chunk of my research is in plug-and-play (PnP) priors: a framework where a sophisticated denoiser is used as a building block inside an optimization loop for inverse problems. My contribution was scene-adapted PnP algorithms with theoretical convergence guarantees.`
    },
    {
        id: "research-remote-sensing",
        category: "research",
        content: `I have worked on remote sensing problems, in particular hyperspectral imagery — images that capture many wavelength bands and are used in environmental monitoring, agriculture, and mineral detection. My published work in this area covers hyperspectral image sharpening and denoising with block-Gaussian-mixture priors.`
    },
    {
        id: "research-mri",
        category: "research",
        content: `During my PhD I also worked on MRI reconstruction from undersampled or noisy data.`
    },

    // === AVAILABILITY & CONSULTING ===
    {
        id: "availability",
        category: "availability",
        content: `I am currently looking for a senior, lead, or founding AI role — ideally remote from Lisbon, and I am open to relocating for the right team. Alongside that, I take on a small number of selected consulting engagements. The fastest way in is an email to afonso.teodoro91@gmail.com: for a role, describe the team and what it is building; for consulting, the use case, the data you have, and the timeline.`
    },
    {
        id: "consulting-engagements",
        category: "availability",
        content: `For consulting, the engagements I am best suited for include building computer vision or NLP pipelines from scratch, productionising machine-learning prototypes, designing RAG systems on top of bespoke knowledge bases, fine-tuning vision models, technical due diligence on AI claims, and advisory work on ML strategy. I am based in Lisbon and work remotely with clients internationally.`
    },
    {
        id: "carve-outs",
        category: "availability",
        content: `Frontend is a supporting capability I use to ship AI products, rather than my primary service. I can work with data systems when they support an AI project, but pure warehouse or ETL work is not my focus.`
    },
    {
        id: "methodology",
        category: "availability",
        content: `How I work: I take ownership of my part of a system from research through to production, rather than handing off at the prototype stage. I prefer to ship a working baseline fast and then harden it, instead of spending months on upfront design. And I will tell you when AI is the wrong tool — if rules, heuristics, or a small classical model will do the job, I would rather say so than oversell a model.`
    },
    {
        id: "leadership-and-scope",
        category: "availability",
        content: `On leadership and team size: I have not held a formal team-lead or people-manager title. What I can point to is scope and ownership. At Nimble Portal I have owned components of client-facing ML systems from model training through to the deployed API, worked directly with client stakeholders and the engineers around me, and designed the human-review process for the invoices the models don't settle automatically. On my own I have designed, built and shipped complete products end to end, such as Shinkachi and Nomly, which is the founding-engineer side of the work. That is why I am looking for a senior, lead or founding role: to take on that scope formally.`
    },
    {
        id: "employment-stance",
        category: "availability",
        content: `My main goal right now is a senior, lead, or founding AI role at a company building technically serious products with computer vision, NLP, or LLMs. I prefer working remotely from Lisbon and can relocate for the right role. If you are hiring, email me at afonso.teodoro91@gmail.com with the role and what the team is building.`
    },
    {
        id: "cofounder-stance",
        category: "availability",
        content: `Founding-engineer and other early technical roles are among the roles I am looking for. I have not been a co-founder before, but I would consider it for a strong team and a problem worth building. I am also open to advising founders on technical due diligence, ML strategy, and the first production version of an AI product. If you think there is a fit, email me at afonso.teodoro91@gmail.com with the pitch.`
    },
    {
        id: "cv-pointer",
        category: "contact",
        content: `My CV is available on this site via the DOWNLOAD CV button in the profile view, or directly at https://amteodoro.github.io/Afonso_Teodoro_CV.pdf. For my publication record, visit my Google Scholar profile at https://scholar.google.com/citations?user=TV9RYGAAAAAJ&hl=en; it is also linked in the Get in Touch section.`
    },
    {
        id: "engagement-logistics",
        category: "availability",
        content: `Consulting logistics: I am based in Lisbon and work remotely with clients internationally. Typical engagements start with a short scoping call, then a written proposal with milestones. Timing depends on my current commitments; email afonso.teodoro91@gmail.com to check availability.`
    },

    // === CONTACT ===
    {
        id: "contact-info",
        category: "contact",
        content: `You can reach me by email at afonso.teodoro91@gmail.com. My LinkedIn is https://www.linkedin.com/in/afonso-teodoro/, my GitHub is https://github.com/amteodoro, and my Google Scholar profile is https://scholar.google.com/citations?user=TV9RYGAAAAAJ&hl=en.`
    },

    // === HOBBIES & PERSONAL ===
    {
        id: "hobbies-coding",
        category: "hobbies",
        content: `I enjoy building small web applications and creative coding side projects, often with a retro or terminal aesthetic.`
    },
    {
        id: "hobbies-research",
        category: "hobbies",
        content: `I read AI research for fun — mostly in computer vision, NLP, and LLM applications — and like to understand a new technique well enough to know when it would actually help a real project.`
    }
];
