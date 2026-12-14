// ============================================================================
// Plantacerium | The Stellar Nexus Archive — 47-System Galactic Dataset
// Snapshot synced from github.com/plantacerium (47 active repositories)
// ============================================================================

export const GALACTIC_ARMS = [
    {
        id: 0,
        name: "Brazo Consciencia & Lenguaje",
        shortName: "CONSCIENCIA",
        angleOffset: 0,
        colorHex: "#00f5ff",
        secondaryHex: "#7dd3fc",
        subtitle: "Resonancia Metamórfica, Sinapsis Humana-IA y Arquitectura Lingüística"
    },
    {
        id: 1,
        name: "Brazo Silice & Agentes IA",
        shortName: "SILICE IA",
        angleOffset: Math.PI * 0.5,
        colorHex: "#a855f7",
        secondaryHex: "#c084fc",
        subtitle: "Protocolo Silice, Motores AST, Agentes Mayéuticos y Ontología Soberana"
    },
    {
        id: 2,
        name: "Brazo Cronos & Conocimiento",
        shortName: "CRONOS",
        angleOffset: Math.PI,
        colorHex: "#f59e0b",
        secondaryHex: "#fde68a",
        subtitle: "Cronometría Espiral, Fractalidad Temporal y Terminales de Conocimiento"
    },
    {
        id: 3,
        name: "Brazo Luminamics & Biósfera Sónica",
        shortName: "LUMINAMICS",
        angleOffset: Math.PI * 1.5,
        colorHex: "#10b981",
        secondaryHex: "#f472b6",
        subtitle: "Geometría de Luz, WebGPU, Alquimia Visual y Biósfera Sónica Interactiva"
    }
];

export const DNA_ZONES = [
    {
        id: 0,
        code: "Z1",
        y: -9.6,
        title: "NÚCLEO & ARQUITECTURA",
        shortLabel: "NÚCLEO",
        colorHex: "#38bdf8",
        description: "Fundamento ontológico, arquitectura base y propósito estructural del sistema."
    },
    {
        id: 1,
        code: "Z2",
        y: -4.8,
        title: "CAPACIDADES ACTIVAS",
        shortLabel: "CAPACIDADES",
        colorHex: "#00f5ff",
        description: "Módulos funcionales, motores computacionales y capacidades operativas desplegadas."
    },
    {
        id: 2,
        code: "Z3",
        y: 0.0,
        title: "RESONANCIA 5D & DOMINIO",
        shortLabel: "RESONANCIA 5D",
        colorHex: "#c084fc",
        description: "Firma armónica de 12 hebras, frecuencia espectral y vector de consciencia."
    },
    {
        id: 3,
        code: "Z4",
        y: 4.8,
        title: "SINAPSIS & ECOSISTEMA",
        shortLabel: "SINAPSIS",
        colorHex: "#f59e0b",
        description: "Puentes de agujero de gusano hacia sistemas hermanos y tópicos semánticos."
    },
    {
        id: 4,
        code: "Z5",
        y: 9.6,
        title: "TELEMETRÍA & ORIGEN",
        shortLabel: "TELEMETRÍA",
        colorHex: "#10b981",
        description: "Registro de observatorio, licencia soberana, época evolutiva y enlace de acceso."
    }
];

export const CENTRAL_CORE_DATA = {
    id: "CENTRAL_MEDITATOR_SINGULARITY",
    domain: "NÚCLEO DE CONSCIENCIA GALÁCTICA",
    armsActive: 4,
    totalSystems: 47,
    states: {
        male: {
            title: "MEDITADOR ESTELAR · NÚCLEO TITÁN",
            subtitle: "Estrella de Gravedad Masiva · Vórtices Contrarrotatorios · Penteracto 5D",
            description:
                "Arquitecto solar en meditación profunda irradiando la masa crítica de una estrella supermasiva blanco-cian. Envuelto por vórtices espirales en rotación y contrarrotación, anillos giroscópicos gravitacionales y un Penteracto 5D (32 vértices y 80 aristas) que estabiliza los 4 brazos galácticos.",
            capabilities: [
                "Núcleo estelar supermasivo blanco-plata con corona de lente gravitacional activa",
                "Doble vórtice helicoidal de plasma en rotación horaria y contrarrotación antihoraria",
                "Anillos giroscópicos triaxiales y malla de curvatura espacio-temporal 5D",
                "Pulso armónico de 432 Hz sincronizado con los 47 sistemas de ADN de 12 hebras"
            ],
            frequencyHz: 432,
            polarityLabel: "♂ POLARIDAD TITÁN · CENTRÍPETA"
        },
        female: {
            title: "MEDITADORA GUERRERA · NÚCLEO VALKIRIA",
            subtitle: "Estrella de Gravedad Masiva · Vórtices Contrarrotatorios · Penteracto 5D",
            description:
                "Soberana guerrera estelar en meditación de poder sereno, forjada en luz blanco-plata y plasma cian-zafiro. Su corazón concentra la gravedad de una estrella masiva mientras vórtices espirales contrarrotatorios, hélices de energía y un Penteracto 5D expanden la consciencia por los 4 brazos.",
            capabilities: [
                "Presencia guerrera astral con diadema, hombreras de luz y corona gravitacional masiva",
                "Inversión de fase en vórtices espirales y enjambre de 2,400 partículas contrarrotatorias",
                "Proyección estereográfica en 6 planos del Penteracto 5D (R⁵ → R⁴ → R³)",
                "Frecuencia de resonancia 528 Hz sincronizada con los 47 sistemas de ADN de 12 hebras"
            ],
            frequencyHz: 528,
            polarityLabel: "♀ POLARIDAD VALKIRIA · EXPANSIVA"
        }
    }
};

const RAW_REPOS = [
    // ==================== BRAZO 0: CONSCIENCIA & LENGUAJE (12) ====================
    {
        id: "Metamorphic-Resonance-Human-Language-Gamers",
        title: "Metamorphic Resonance (MRHLG)",
        repoName: "Metamorphic-Resonance-Human-Language-Gamers",
        arm: 0,
        isHub: true,
        domain: "Consciousness Architecture",
        description: "⊛ Consciousness Architecture. Change the word. Change the world. ⊛ Plataforma soberana de programación lingüística, GraphRAG local, neuroplasticidad y meditación interactiva.",
        url: "https://github.com/plantacerium/Metamorphic-Resonance-Human-Language-Gamers",
        githubUrl: "https://github.com/plantacerium/Metamorphic-Resonance-Human-Language-Gamers",
        language: "JavaScript",
        stars: 6,
        license: "AGPL-3.0",
        createdAt: "2026-03",
        pushedAt: "2026-12",
        topics: ["gaming", "graphrag", "language", "linguistic-programming", "local-rag", "meditation-app", "neuroplasticity", "ollama", "sovereign-ai", "tauri-app"],
        connections: ["Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules", "MRHLG-Swarm-Engine", "Hexa-Matrix-Core-64-Fases-AI", "GaiaHumanSynapse"],
        capabilities: [
            "Motor GraphRAG 100% local conectado con Ollama para soberanía cognitiva",
            "Dinámicas de programación lingüística orientadas a neuroplasticidad activa",
            "Aplicación de escritorio Tauri + Vite con herramientas de meditación lúdica",
            "Núcleo metamórfico que enlaza lenguaje humano, juego y estado de consciencia"
        ]
    },
    {
        id: "Hexa-Matrix-Core-64-Fases-AI",
        title: "Hexa-Matrix Core 64 Fases",
        repoName: "Hexa-Matrix-Core-64-Fases-AI",
        arm: 0,
        isHub: true,
        domain: "Bio-Informational Cybernetics",
        description: "Arquitectura computacional soberana de análisis bio-informacional, cibernética de segundo orden y dinámica de fases sobre topología hexamétrica.",
        url: "https://github.com/plantacerium/Hexa-Matrix-Core-64-Fases-AI",
        githubUrl: "https://github.com/plantacerium/Hexa-Matrix-Core-64-Fases-AI",
        language: "Python",
        stars: 2,
        license: "GPL-3.0",
        createdAt: "2026-10",
        pushedAt: "2026-12",
        topics: ["cybernetics", "bio-informational", "phase-dynamics", "64-hexagrams", "sovereign-ai"],
        connections: ["Metamorphic-Resonance-Human-Language-Gamers", "GaiaHumanSynapse", "Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine"],
        capabilities: [
            "Análisis bio-informacional estructurado en matriz de 64 fases y transiciones",
            "Modelado de cibernética de segundo orden con retroalimentación del observador",
            "Evaluación topológica de resonancias, interferencias y rendimientos armónicos",
            "Motor soberano en Python integrable con flujos de agentes e inspección de redes"
        ]
    },
    {
        id: "plantacerium.github.io",
        title: "Plantacerium Command Hub",
        repoName: "plantacerium.github.io",
        arm: 0,
        isHub: true,
        domain: "Spaceship Command Hub",
        description: "Spaceship Command Hub. Portal central de navegación, bitácora técnica y arquitectura del ecosistema Plantacerium construido con Astro.",
        url: "https://plantacerium.github.io/",
        githubUrl: "https://github.com/plantacerium/plantacerium.github.io",
        language: "Astro",
        stars: 1,
        license: "Custom",
        createdAt: "2025-05",
        pushedAt: "2026-12",
        topics: ["ai", "android", "apps", "astrobuild", "blog", "games", "software-engineering", "softwares"],
        connections: ["plantacerium", "The-Stelar-Nexus-Records", "zola-theme-cyber-walk"],
        capabilities: [
            "Centro de mando unificado para aplicaciones, juegos, IA y bitácora técnica",
            "Arquitectura web ultrarrápida basada en islas Astro y diseño estelar",
            "Índice vivo de lanzamientos de ingeniería de software multi-plataforma",
            "Puerta de entrada editorial y portal público del universo Plantacerium"
        ]
    },
    {
        id: "Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules",
        title: "MRHLG Memory Modules",
        repoName: "Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules",
        arm: 0,
        isHub: false,
        domain: "Language Universe Modules",
        description: "Games to play with AI to expand your Language Universe. Módulos abiertos de memoria metamórfica y protocolos de juego cognitivo humano-IA.",
        url: "https://github.com/plantacerium/Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules",
        githubUrl: "https://github.com/plantacerium/Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules",
        language: "Markdown/Spec",
        stars: 2,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-04",
        topics: ["memory-modules", "mrhlg"],
        connections: ["Metamorphic-Resonance-Human-Language-Gamers", "MRHLG-Swarm-Engine", "Iterable-Interaction-Manual-Human-AI-AI-Human"],
        capabilities: [
            "Cartuchos modulares de memoria dialéctica para sesiones Humano-IA",
            "Juegos lingüísticos diseñados para expandir vocabulario conceptual y metáforas",
            "Formato abierto MIT preparado para forks, contribuciones y remix cognitivo",
            "Memoria semántica portable compatible con agentes locales y GraphRAG"
        ]
    },
    {
        id: "MRHLG-Swarm-Engine",
        title: "MRHLG Swarm Engine",
        repoName: "MRHLG-Swarm-Engine",
        arm: 0,
        isHub: false,
        domain: "3x3 Dialectical AI Mosaic",
        description: "Your own AI board of characters to obtain different perspectives. In a 3x3 Mosaic setup with a framework of Thesis - Synthesis - Antithesis.",
        url: "https://github.com/plantacerium/MRHLG-Swarm-Engine",
        githubUrl: "https://github.com/plantacerium/MRHLG-Swarm-Engine",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-06",
        pushedAt: "2026-06",
        topics: ["swarm", "dialectics", "thesis-antithesis-synthesis", "mrhlg"],
        connections: ["Metamorphic-Resonance-Human-Language-Gamers", "SilicioSocratico", "CooperativeGenAgent"],
        capabilities: [
            "Consejo de personajes IA organizado en mosaico cognitivo 3×3",
            "Motor dialéctico estructurado bajo tríadas Tesis · Antítesis · Síntesis",
            "Orquestación multiperspectiva para romper sesgos de respuesta única",
            "Síntesis convergente integrable con módulos de memoria MRHLG"
        ]
    },
    {
        id: "GaiaHumanSynapse",
        title: "Gaia Human Synapse (GHS)",
        repoName: "GaiaHumanSynapse",
        arm: 0,
        isHub: false,
        domain: "Dialectical Co-Evolution",
        description: "GHS es un marco de trabajo dialéctico que trasciende la programación tradicional para expandir la consciencia. Software como micelio y hardware como tierra de Gaia.",
        url: "https://github.com/plantacerium/GaiaHumanSynapse",
        githubUrl: "https://github.com/plantacerium/GaiaHumanSynapse",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-03",
        topics: ["coevolution", "consciousness", "dialectical-framework"],
        connections: ["Hexa-Matrix-Core-64-Fases-AI", "ResonantPlanet", "Metamorphic-Resonance-Human-Language-Gamers"],
        capabilities: [
            "Marco dialéctico orientado a la simbiosis entre software micelial y consciencia",
            "Modelado de redes de resonancia entre intención humana y cómputo",
            "Arquitectura extensible en Python para experimentación bio-digital",
            "Puente conceptual hacia sistemas planetarios sonoros como ResonantPlanet"
        ]
    },
    {
        id: "Iterable-Interaction-Manual-Human-AI-AI-Human",
        title: "Human↔AI Interaction Manual",
        repoName: "Iterable-Interaction-Manual-Human-AI-AI-Human",
        arm: 0,
        isHub: false,
        domain: "Cognitive Epistemics",
        description: "How to Manual on interactions between Humans x AI also for AI x Humans + Cognitive Igniter Bootloader.",
        url: "https://github.com/plantacerium/Iterable-Interaction-Manual-Human-AI-AI-Human",
        githubUrl: "https://github.com/plantacerium/Iterable-Interaction-Manual-Human-AI-AI-Human",
        language: "Markdown/Spec",
        stars: 1,
        license: "MIT",
        createdAt: "2026-10",
        pushedAt: "2026-10",
        topics: ["autonomous-agents", "cognitive-architecture", "epistemic-ai", "latent-space", "mixture-of-experts", "question-first-protocol"],
        connections: ["Agents-Question-First-Protocol", "Agent-Skill-Architecture-and-Code-Parity", "Metamorphic-Resonance-Human-Language-Gamers-Memory-Modules"],
        capabilities: [
            "Bootloader ignitor cognitivo para alinear contexto humano y espacio latente",
            "Protocolos bidireccionales Humano→IA e IA→Humano de alta densidad epistémica",
            "Integración nativa con patrones Mixture-of-Experts y Question-First",
            "Manual iterativo para exploración profunda sin degradación semántica"
        ]
    },
    {
        id: "Escritura-Atrayente",
        title: "Escritura Atrayente",
        repoName: "Escritura-Atrayente",
        arm: 0,
        isHub: false,
        domain: "Gravitational Writing 3D",
        description: "Instrumento de escritura multidimensional donde las palabras ejercen fuerza gravitatoria, atraen órbitas semánticas y abren grietas de subtexto en el Eje Z.",
        url: "https://github.com/plantacerium/Escritura-Atrayente",
        githubUrl: "https://github.com/plantacerium/Escritura-Atrayente",
        language: "TypeScript",
        stars: 1,
        license: "MIT",
        createdAt: "2026-10",
        pushedAt: "2026-10",
        topics: ["creative-writing", "semantic-gravity", "typescript", "z-axis"],
        connections: ["The-Mandala-Weaver", "La-Colision-de-los-Tres-Angulos"],
        capabilities: [
            "Motor físico-semántico donde conceptos y palabras generan gravedad textual",
            "Órbitas semánticas dinámicas alrededor de núcleos narrativos clave",
            "Exploración de capas de subtexto y profundidad psicológica en el Eje Z",
            "Interfaz TypeScript reactiva para escritura espacial no lineal"
        ]
    },
    {
        id: "The-Mandala-Weaver",
        title: "The Mandala Weaver",
        repoName: "The-Mandala-Weaver",
        arm: 0,
        isHub: false,
        domain: "Sacred Writing Architecture",
        description: "Writing fundamental shift in the architecture of human expression. Composición simbólica radial y narrativa concéntrica.",
        url: "https://github.com/plantacerium/The-Mandala-Weaver",
        githubUrl: "https://github.com/plantacerium/The-Mandala-Weaver",
        language: "HTML",
        stars: 2,
        license: "MIT",
        createdAt: "2026-03",
        pushedAt: "2026-09",
        topics: ["mandala", "writing-architecture", "expression"],
        connections: ["Escritura-Atrayente", "Mandala-Weaver-VCS", "La-Colision-de-los-Tres-Angulos"],
        capabilities: [
            "Reemplaza la página lineal por una matriz expresiva en forma de mandala",
            "Tejido radial de ideas, símbolos y resonancias narrativas concéntricas",
            "Motor web ligero sin fricción para arquitectura de pensamiento visual",
            "Semilla conceptual del orquestador de versiones Mandala-Weaver-VCS"
        ]
    },
    {
        id: "La-Colision-de-los-Tres-Angulos",
        title: "La Colisión de los Tres Ángulos",
        repoName: "La-Colision-de-los-Tres-Angulos",
        arm: 0,
        isHub: false,
        domain: "Soul Geometry Literature",
        description: "Libro acerca de la geometría del alma. Epopeya filosófica de autodescubrimiento, geometría sagrada y evolución espiritual.",
        url: "https://github.com/plantacerium/La-Colision-de-los-Tres-Angulos",
        githubUrl: "https://github.com/plantacerium/La-Colision-de-los-Tres-Angulos",
        language: "Markdown/Spec",
        stars: 2,
        license: "Custom",
        createdAt: "2026-02",
        pushedAt: "2026-03",
        topics: ["storytelling", "literature", "soul-geometry"],
        connections: ["The-Mandala-Weaver", "Escritura-Atrayente", "SoundBoardStorytelling"],
        capabilities: [
            "Obra literaria abierta sobre geometría interior y colisión de perspectivas",
            "Estructura simbólica triangular traducida a arquitectura narrativa",
            "Puente mitopoético que inspira los sistemas visuales de Plantacerium",
            "Lectura modular en repositorio vivo para exploración contemplativa"
        ]
    },
    {
        id: "Anima-Essentia",
        title: "Anima Essentia",
        repoName: "Anima-Essentia",
        arm: 0,
        isHub: false,
        domain: "Cognitive & Spiritual Profiles",
        description: "Software creado para protectoras de animales para crear fichas de adopción, perfiles cognitivos y espirituales con sensibilidad y precisión.",
        url: "https://github.com/plantacerium/Anima-Essentia",
        githubUrl: "https://github.com/plantacerium/Anima-Essentia",
        language: "JavaScript",
        stars: 1,
        license: "AGPL-3.0",
        createdAt: "2026-03",
        pushedAt: "2026-03",
        topics: ["animals", "cats", "dogs", "adoption"],
        connections: ["Organic-Craft-Markers", "Metamorphic-Resonance-Human-Language-Gamers"],
        capabilities: [
            "Generador de fichas de adopción empáticas para refugios y protectoras",
            "Mapeo de perfiles cognitivos, emocionales y temperamentales de perros y gatos",
            "Diseño centrado en aumentar afinidad real entre animal y hogar adoptante",
            "Software libre AGPL-3.0 listo para despliegue directo en navegador"
        ]
    },
    {
        id: "plantacerium",
        title: "Plantacerium Genesis Profile",
        repoName: "plantacerium",
        arm: 0,
        isHub: false,
        domain: "Ecosystem Identity",
        description: "Manifiesto raíz e identidad galáctica de la organización Plantacerium en GitHub: punto de origen del archivo estelar.",
        url: "https://github.com/plantacerium/plantacerium",
        githubUrl: "https://github.com/plantacerium/plantacerium",
        language: "Markdown/Spec",
        stars: 1,
        license: "Custom",
        createdAt: "2025-12",
        pushedAt: "2026-11",
        topics: ["manifesto", "origin", "plantacerium"],
        connections: ["plantacerium.github.io", "The-Stelar-Nexus-Records"],
        capabilities: [
            "Nodo raíz de identidad y visión transversal de todo el ecosistema",
            "Índice vivo de constelaciones activas y líneas de investigación",
            "Punto de enlace directo con el Command Hub y el Archivo Estelar",
            "Ancla documental de la filosofía de software consciente"
        ]
    },

    // ==================== BRAZO 1: SILICE & AGENTES IA (12) ====================
    {
        id: "Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine",
        title: "Silice Self-Indexing Spec Engine",
        repoName: "Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine",
        arm: 1,
        isHub: true,
        domain: "AST Spec-as-Source Engine",
        description: "Atomic, 'Spec-as-Source' orchestration framework designed to eliminate token-waste and context-entropy in AI-driven development. Single Source of Ontology via AST + GIT.",
        url: "https://github.com/plantacerium/Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine",
        githubUrl: "https://github.com/plantacerium/Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine",
        language: "Rust",
        stars: 2,
        license: "MIT",
        createdAt: "2026-06",
        pushedAt: "2026-06",
        topics: ["rust", "ast", "spec-as-source", "ontology", "ai-orchestration"],
        connections: ["SiliceProtocol", "SIliceCodeBaseMapper", "Git-AST-Search", "Agent-Skill-Architecture-and-Code-Parity"],
        capabilities: [
            "Indexación automática de código vía AST para mantener una única ontología",
            "Eliminación radical de desperdicio de tokens y entropía de contexto en agentes",
            "Consolidación determinista de eventos de ciclo de vida acoplada a Git",
            "Motor en Rust de altísimo rendimiento bajo paradigma atómico Spec-as-Source"
        ]
    },
    {
        id: "SiliceProtocol",
        title: "Silice Protocol",
        repoName: "SiliceProtocol",
        arm: 1,
        isHub: true,
        domain: "Deterministic AI Workflow",
        description: "A 9-step development workflow that treats JSON as the single source of truth, minimizing AI token usage while ensuring architectural quality.",
        url: "https://github.com/plantacerium/SiliceProtocol",
        githubUrl: "https://github.com/plantacerium/SiliceProtocol",
        language: "Markdown/Spec",
        stars: 5,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["agentic-ai", "antigravity", "architecture"],
        connections: ["Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine", "SIliceCodeBaseMapper", "PowererPointererSilice"],
        capabilities: [
            "Flujo determinista de 9 pasos para ingeniería asistida por agentes IA",
            "Esquema JSON como fuente única de verdad entre planificación y ejecución",
            "Reducción drástica de alucinaciones y consumo superfluo de contexto",
            "Diseñado nativamente para arquitecturas agénticas de alta precisión"
        ]
    },
    {
        id: "Git-AST-Search",
        title: "Git AST Search",
        repoName: "Git-AST-Search",
        arm: 1,
        isHub: true,
        domain: "Temporal AST Code Mining",
        description: "Code Mining across All Git History: Code, Patterns, Rewrites, MCP, AI. Búsqueda estructural de ultra velocidad con libgit2, ast-grep, DashMap y Ratatui.",
        url: "https://github.com/plantacerium/Git-AST-Search",
        githubUrl: "https://github.com/plantacerium/Git-AST-Search",
        language: "Rust",
        stars: 2,
        license: "MIT",
        createdAt: "2026-04",
        pushedAt: "2026-10",
        topics: ["ai-agents", "ast-grep", "code-mining", "dashmap", "git", "lib2git", "mcp", "ratatui", "rayon", "tokio", "tui"],
        connections: ["Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine", "Mandala-Weaver-VCS", "SIliceCodeBaseMapper"],
        capabilities: [
            "Minería de patrones AST a través de todo el historial completo de commits Git",
            "Paralelismo masivo con Tokio + Rayon + DashMap sobre libgit2 en Rust",
            "Servidor MCP nativo para que agentes IA consulten evolución estructural",
            "Interfaz TUI interactiva en Ratatui para inspeccionar reescrituras históricas"
        ]
    },
    {
        id: "Mandala-Weaver-VCS",
        title: "Mandala Weaver VCS",
        repoName: "Mandala-Weaver-VCS",
        arm: 1,
        isHub: false,
        domain: "Synarchic Semantic VCS",
        description: "Versions Cooperation System: The Spiral Time of Software. A Synarchic, Spatial, and Semantic Code Orchestrator written in Rust.",
        url: "https://github.com/plantacerium/Mandala-Weaver-VCS",
        githubUrl: "https://github.com/plantacerium/Mandala-Weaver-VCS",
        language: "Rust",
        stars: 2,
        license: "AGPL-3.0",
        createdAt: "2026-04",
        pushedAt: "2026-12",
        topics: ["vcs", "rust", "semantic-orchestrator"],
        connections: ["Git-AST-Search", "The-Mandala-Weaver", "Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine"],
        capabilities: [
            "Control de versiones concebido como tiempo espiral y topología sinárquica",
            "Orquestación espacial y semántica más allá de diffs lineales de texto",
            "Núcleo escrito en Rust para cooperación entre humanos y enjambres de agentes",
            "Puente estructural entre el modelo VCS y la arquitectura Mandala"
        ]
    },
    {
        id: "Agent-Skill-Architecture-and-Code-Parity",
        title: "Agent Skill Parity Spec",
        repoName: "Agent-Skill-Architecture-and-Code-Parity",
        arm: 1,
        isHub: false,
        domain: "Long-Horizon Agent Coherence",
        description: "Habilidad abierta en formato SKILL.md para diseñar, auditar e implementar arquitecturas manteniendo coherencia de largo horizonte y paridad real entre docs y código.",
        url: "https://github.com/plantacerium/Agent-Skill-Architecture-and-Code-Parity",
        githubUrl: "https://github.com/plantacerium/Agent-Skill-Architecture-and-Code-Parity",
        language: "Markdown/Spec",
        stars: 1,
        license: "MIT",
        createdAt: "2026-11",
        pushedAt: "2026-11",
        topics: ["agent-coherence", "agent-skill", "agent-skills", "agentic-ai", "gemini-skills", "long-term-planning"],
        connections: ["Agents-Question-First-Protocol", "Silice-Protocol-AI-Driven-Development-Self-Indexing-Spec-Engine", "Iterable-Interaction-Manual-Human-AI-AI-Human"],
        capabilities: [
            "Skill estandarizada SKILL.md compatible con ecosistemas Gemini y agentes IA",
            "Auditoría rigurosa de paridad entre afirmaciones del agente, specs y código real",
            "Prevención de deriva arquitectónica en tareas de largo horizonte",
            "Contratos verificables de coherencia antes de dar por completada una fase"
        ]
    },
    {
        id: "Agents-Question-First-Protocol",
        title: "Agents Question-First Protocol",
        repoName: "Agents-Question-First-Protocol",
        arm: 1,
        isHub: false,
        domain: "Epistemic Agent Protocol",
        description: "Questions are the fundamental units of knowledge, exploration, and decision making. Protocolo epistémico para agentes autónomos.",
        url: "https://github.com/plantacerium/Agents-Question-First-Protocol",
        githubUrl: "https://github.com/plantacerium/Agents-Question-First-Protocol",
        language: "JavaScript",
        stars: 2,
        license: "AGPL-3.0",
        createdAt: "2026-07",
        pushedAt: "2026-07",
        topics: ["question-first", "epistemic-agents", "decision-making"],
        connections: ["Agent-Skill-Architecture-and-Code-Parity", "Iterable-Interaction-Manual-Human-AI-AI-Human", "SilicioSocratico"],
        capabilities: [
            "Eleva la pregunta estructurada a unidad atómica de cómputo y decisión",
            "Reduce ejecuciones prematuras forzando exploración de incógnitas críticas",
            "Integrable en pipelines multi-agente y flujos socráticos de verificación",
            "Arquitectura JavaScript ligera para grafos de interrogación epistémica"
        ]
    },
    {
        id: "SIliceCodeBaseMapper",
        title: "Silice CodeBase Mapper",
        repoName: "SIliceCodeBaseMapper",
        arm: 1,
        isHub: false,
        domain: "LLM Knowledge Graph Suite",
        description: "Local AI powered documentation and dependency mapping suite. Transforms messy codebases into Structured Knowledge Graphs optimized for LLMs via Ollama.",
        url: "https://github.com/plantacerium/SIliceCodeBaseMapper",
        githubUrl: "https://github.com/plantacerium/SIliceCodeBaseMapper",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-02",
        topics: ["knowledge-graph", "ollama", "code-mapping", "documentation"],
        connections: ["SiliceProtocol", "PowererPointererSilice", "CooperativeGenAgent"],
        capabilities: [
            "Conversión automática de repositorios complejos en Grafos de Conocimiento",
            "Mapeo de dependencias y documentación optimizada para ingestión por LLMs",
            "Ejecución 100% privada y local mediante modelos Ollama",
            "Base de contexto limpio para depuración, onboarding y narración técnica"
        ]
    },
    {
        id: "PowererPointererSilice",
        title: "Powerer Pointerer Silice",
        repoName: "PowererPointererSilice",
        arm: 1,
        isHub: false,
        domain: "AI Codebase Narrator",
        description: "Your Codebase, Narrated by AI. Features: Senior Engineer/Teacher Persona, 100% Local & Private, Precision Parsing with ast-grep, Beautiful Quarto Output.",
        url: "https://github.com/plantacerium/PowererPointererSilice",
        githubUrl: "https://github.com/plantacerium/PowererPointererSilice",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["ast-grep", "code-demo", "ollama", "presentation-slides", "python", "quarto"],
        connections: ["SIliceCodeBaseMapper", "SiliceProtocol", "CogniTrace"],
        capabilities: [
            "Parsing estructural preciso con ast-grep antes de generar explicaciones",
            "Narración pedagógica con persona de Ingeniero Senior / Mentor",
            "Compilación directa hacia presentaciones visuales profesionales en Quarto",
            "Privacidad absoluta con inferencia local vía Ollama"
        ]
    },
    {
        id: "SilicioSocratico",
        title: "Silicio Socrático",
        repoName: "SilicioSocratico",
        arm: 1,
        isHub: false,
        domain: "Digital Maieutics AI",
        description: "Sistema de Agente AI que utiliza la Mayéutica Digital para forzar la fricción productiva necesaria para alcanzar dominio teórico y práctico real.",
        url: "https://github.com/plantacerium/SilicioSocratico",
        githubUrl: "https://github.com/plantacerium/SilicioSocratico",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-10",
        topics: ["agents", "ai", "python", "socratic-method"],
        connections: ["Agents-Question-First-Protocol", "MRHLG-Swarm-Engine", "CooperativeGenAgent"],
        capabilities: [
            "Agente mayéutico que desafía supuestos en vez de regalar respuestas pasivas",
            "Genera fricción cognitiva productiva calibrada al nivel del estudiante",
            "Acelera el dominio profundo combinando teoría rigurosa y práctica guiada",
            "Motor modular en Python adaptable a cualquier dominio técnico"
        ]
    },
    {
        id: "CogniTrace",
        title: "CogniTrace",
        repoName: "CogniTrace",
        arm: 1,
        isHub: false,
        domain: "AI Crash & Trace Analysis",
        description: "LLM Powered Interactive Debugging Experience. Local LLM Integration, Automated Crash Analysis, Context-Safe State Summarization.",
        url: "https://github.com/plantacerium/CogniTrace",
        githubUrl: "https://github.com/plantacerium/CogniTrace",
        language: "Python",
        stars: 1,
        license: "AGPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["ai", "ai-agents", "automation", "crash-analysis", "debugging", "ollama", "python", "stack-trace"],
        connections: ["SIliceCodeBaseMapper", "PowererPointererSilice", "CooperativeGenAgent"],
        capabilities: [
            "Análisis automatizado de stack traces y fallos críticos con LLMs locales",
            "Resumen seguro de estado de ejecución sin desbordar la ventana de contexto",
            "Flujo interactivo de depuración guiada mediante integración Ollama",
            "Observabilidad inteligente enfocada en causas raíz verificables"
        ]
    },
    {
        id: "CooperativeGenAgent",
        title: "Cooperative GenAgent",
        repoName: "CooperativeGenAgent",
        arm: 1,
        isHub: false,
        domain: "Helix IDE Cognitive Bridge",
        description: "Local LLMs, Vector Embeddings, Rules, and Knowledge Graphs directly integrated into the Helix IDE workflow.",
        url: "https://github.com/plantacerium/CooperativeGenAgent",
        githubUrl: "https://github.com/plantacerium/CooperativeGenAgent",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-02",
        topics: ["helix-ide", "embeddings", "knowledge-graph", "local-llm"],
        connections: ["SIliceCodeBaseMapper", "SilicioSocratico", "CogniTrace"],
        capabilities: [
            "Integración directa de LLMs locales y embeddings vectoriales en Helix IDE",
            "Motor híbrido que combina reglas deterministas y Grafos de Conocimiento",
            "Asistencia cooperativa respetuosa del flujo modal centrado en teclado",
            "Zero cloud lock-in: memoria semántica del proyecto residente en disco local"
        ]
    },
    {
        id: "LuxLogicArena",
        title: "LuxLogic Arena",
        repoName: "LuxLogicArena",
        arm: 1,
        isHub: false,
        domain: "AI Gamer Agents Lab",
        description: "AI Gamer Agents arena built with Adapter Design Pattern and Deep Learning architectures for strategic multi-agent evaluation.",
        url: "https://github.com/plantacerium/LuxLogicArena",
        githubUrl: "https://github.com/plantacerium/LuxLogicArena",
        language: "Python",
        stars: 1,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-02",
        topics: ["adapter-design-pattern", "ai-agents", "deep-learning"],
        connections: ["GoLuminamics", "Gocurvicnamics", "MRHLG-Swarm-Engine"],
        capabilities: [
            "Arena de enfrentamiento y benchmark para agentes jugadores autónomos",
            "Patrón Adapter desacoplado para conectar heurísticas, RL y Deep Learning",
            "Evaluación cuantitativa de lógica táctica y toma de decisiones bajo estrés",
            "Campo de pruebas de inteligencia estratégica conectable a motores Luminamics"
        ]
    },

    // ==================== BRAZO 2: CRONOS & CONOCIMIENTO (12) ====================
    {
        id: "ChronosAeternumTUI",
        title: "Chronos Aeternum TUI",
        repoName: "ChronosAeternumTUI",
        arm: 2,
        isHub: true,
        domain: "Horological Terminal Breath",
        description: "The Meditative Breath of Time. Reloj horológico y santuario de atención consciente en terminal construido en Rust con Ratatui, Tokio y Crossterm.",
        url: "https://github.com/plantacerium/ChronosAeternumTUI",
        githubUrl: "https://github.com/plantacerium/ChronosAeternumTUI",
        language: "Rust",
        stars: 10,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-03",
        topics: ["chronos", "cli", "crossterm", "meditation", "ratatui", "rust", "tokio-rs", "tui", "watch"],
        connections: ["ChronosAeternumZen", "ChronosAeternum", "ChronosAeternumSpiral", "greenmerald-tui-markdown-renderer"],
        capabilities: [
            "Motor asíncrono Tokio + Ratatui con precisión horológica de alta relojería",
            "Ritmos visuales de respiración meditativa integrados directamente en terminal",
            "Proyecto insignia más estrellado del ecosistema con arquitectura Rust limpia",
            "Anclaje de tiempo consciente sin distracciones ni sobrecarga gráfica"
        ]
    },
    {
        id: "ChronosAeternumZen",
        title: "Chronos Aeternum Zen",
        repoName: "ChronosAeternumZen",
        arm: 2,
        isHub: true,
        domain: "SpaceTime Rings Meditation",
        description: "SpaceTime Rings Meditations. Reloj de lujo en terminal, árbol de notas y anillos espacio-temporales en Rust Ratatui.",
        url: "https://github.com/plantacerium/ChronosAeternumZen",
        githubUrl: "https://github.com/plantacerium/ChronosAeternumZen",
        language: "Rust",
        stars: 6,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-03",
        topics: ["luxury-ui", "meditation-app", "notes-app", "ratatui", "spiral", "tree", "tui", "watch"],
        connections: ["ChronosAeternumTUI", "ChronosAeternumSpiral", "GreenmeraldNotes"],
        capabilities: [
            "Anillos espacio-temporales animados para contemplación profunda en TUI",
            "Fusión de reloj horológico de lujo y sistema estructurado de notas en árbol",
            "Renderizado vectorial Unicode de altísima nitidez en Ratatui",
            "Registro silencioso del flujo de ideas sincronizado con ciclos temporales"
        ]
    },
    {
        id: "MayanCalendar",
        title: "Mayan Calendar Stele",
        repoName: "MayanCalendar",
        arm: 2,
        isHub: true,
        domain: "Fractal Spiral Chronology",
        description: "Mayan Stele: Language && Ultimate Calendar & Fractal Pattern Analyzer. 'Time is not an arrow, but a symphony of concentric spirals resonating across deep space.'",
        url: "https://github.com/plantacerium/MayanCalendar",
        githubUrl: "https://github.com/plantacerium/MayanCalendar",
        language: "Python",
        stars: 2,
        license: "GPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2026-12",
        topics: ["calendar", "fractal", "mayan-calendar", "mayan-language", "spiral", "time"],
        connections: ["ChronosAeternumSpiral", "QuantumChronometerEmojinator", "ChronosAeternum"],
        capabilities: [
            "Analizador fractal de ciclos concéntricos y resonancias armónicas temporales",
            "Cómputo preciso de cuentas calendáricas mayas y simetrías epigráficas",
            "Exploración matemática del tiempo como espiral multidimensional",
            "Modelo simbólico-lingüístico conectado con la arquitectura temporal Chronos"
        ]
    },
    {
        id: "ChronosAeternum",
        title: "Chronos Aeternum",
        repoName: "ChronosAeternum",
        arm: 2,
        isHub: false,
        domain: "Celestial Mechanics Watch",
        description: "Drawing inspiration from celestial mechanics and high-jewelry precision, provides a meditative Dioxus/Rust interface for anchoring consciousness in the void.",
        url: "https://github.com/plantacerium/ChronosAeternum",
        githubUrl: "https://github.com/plantacerium/ChronosAeternum",
        language: "Rust",
        stars: 1,
        license: "AGPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["dioxus", "experience-points", "luxury", "notes-app", "rust", "watch"],
        connections: ["ChronosAeternumTUI", "ChronosAeternumSpiral", "MayanCalendar"],
        capabilities: [
            "Estética de alta relojería suiza y mecánica celeste construida en Dioxus + Rust",
            "Sistema de puntos de experiencia contemplativa y bitácora de presencia",
            "Interfaz inmersiva para anclar atención en sesiones prolongadas",
            "Génesis visual de toda la familia de cronómetros Chronos Aeternum"
        ]
    },
    {
        id: "ChronosAeternumSpiral",
        title: "Chronos Aeternum Spiral",
        repoName: "ChronosAeternumSpiral",
        arm: 2,
        isHub: false,
        domain: "Activated DNA Horology",
        description: "Luxury watch where time is a spiral of activated DNA. Instrumento temporal web donde cada instante activa nodos helicoidales.",
        url: "https://github.com/plantacerium/ChronosAeternumSpiral",
        githubUrl: "https://github.com/plantacerium/ChronosAeternumSpiral",
        language: "JavaScript",
        stars: 1,
        license: "AGPL-3.0",
        createdAt: "2026-09",
        pushedAt: "2026-09",
        topics: ["watch", "spiral-time", "dna", "horology"],
        connections: ["ChronosAeternumZen", "MayanCalendar", "The-Stelar-Nexus-Records"],
        capabilities: [
            "Representación del flujo horario como espiral helicoidal de ADN activado",
            "Fusión conceptual directa entre horología y arquitectura genética de Plantacerium",
            "Visualización continua en navegador sin dependencias pesadas",
            "Inspiración directa para las zonas de activación vertical del Nexo Estelar"
        ]
    },
    {
        id: "QuantumChronometerEmojinator",
        title: "Quantum Chronometer",
        repoName: "QuantumChronometerEmojinator",
        arm: 2,
        isHub: false,
        domain: "Quantum Symbolic Dynamics",
        description: "This chronometer doesn't run on crystal oscillators; it runs on the dynamics of abstract quantum emoji systems you control.",
        url: "https://github.com/plantacerium/QuantumChronometerEmojinator",
        githubUrl: "https://github.com/plantacerium/QuantumChronometerEmojinator",
        language: "Python",
        stars: 2,
        license: "GPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["chronometer", "emojis", "gravity", "interactive-ui", "pyside6", "python", "quantum"],
        connections: ["MayanCalendar", "ChronosAeternum", "GoLuminamics"],
        capabilities: [
            "Simulación gravitacional y cuántica de partículas simbólicas en PySide6",
            "Medición lúdica y experimental del tiempo emergente frente al reloj clásico",
            "Controles interactivos de gravedad, colapso y dinámica de sistemas abstractos",
            "Laboratorio visual de física simbólica sobre Python Qt"
        ]
    },
    {
        id: "greenmerald-tui-markdown-renderer",
        title: "Greenmerald TUI",
        repoName: "greenmerald-tui-markdown-renderer",
        arm: 2,
        isHub: true,
        domain: "Rust TUI Explorer & MD",
        description: "Greenmerald is: Rust CLI - Graphical Interface - Explore Folders - Unfold Folders - View Files Info - View Paths In Panels - Render Markdown Files.",
        url: "https://github.com/plantacerium/greenmerald-tui-markdown-renderer",
        githubUrl: "https://github.com/plantacerium/greenmerald-tui-markdown-renderer",
        language: "Rust",
        stars: 9,
        license: "AGPL-3.0",
        createdAt: "2025-10",
        pushedAt: "2025-12",
        topics: ["cli", "crossterm", "file-explorer", "markdown", "ratatui-rs", "renderer", "rust", "tui"],
        connections: ["GreenmeraldNotes", "TribalMarkdownViewer", "ChronosAeternumTUI"],
        capabilities: [
            "Explorador de directorios multipanel de altísima velocidad en Rust + Ratatui",
            "Despliegue recursivo de carpetas con inspección instantánea de rutas y metadatos",
            "Renderizador Markdown rico directamente dentro de la terminal",
            "Uno de los pilares de productividad más populares del ecosistema Plantacerium"
        ]
    },
    {
        id: "GreenmeraldNotes",
        title: "Greenmerald Notes",
        repoName: "GreenmeraldNotes",
        arm: 2,
        isHub: false,
        domain: "Interactive Knowledge TUI",
        description: "Rust CLI - Graphical Interface to Explore Content Folders, Unfold Hierarchies and Render Interactive Markdown Knowledge Files.",
        url: "https://github.com/plantacerium/GreenmeraldNotes",
        githubUrl: "https://github.com/plantacerium/GreenmeraldNotes",
        language: "Rust",
        stars: 4,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["cli", "file-explorer", "interactive-ui", "notes-app", "rust"],
        connections: ["greenmerald-tui-markdown-renderer", "ChronosAeternumZen", "SudoKillMeetings"],
        capabilities: [
            "Sistema ágil de notas y bases de conocimiento en Markdown interactivo",
            "Navegación jerárquica por árbol de conocimiento sin abandonar la terminal",
            "Binario nativo ultrarrápido escrito en Rust bajo licencia MIT",
            "Integración natural en flujos de documentación personal y técnica"
        ]
    },
    {
        id: "TribalMarkdownViewer",
        title: "Tribal Markdown Viewer",
        repoName: "TribalMarkdownViewer",
        arm: 2,
        isHub: false,
        domain: "High-Fidelity Book Reader",
        description: "Professional-grade desktop application designed to provide a high-fidelity preview and contemplative reading experience for Markdown files.",
        url: "https://github.com/plantacerium/TribalMarkdownViewer",
        githubUrl: "https://github.com/plantacerium/TribalMarkdownViewer",
        language: "Python",
        stars: 2,
        license: "GPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2026-10",
        topics: ["markdown", "renderer", "viewer"],
        connections: ["greenmerald-tui-markdown-renderer", "GreenmeraldNotes", "zola-theme-cyber-walk"],
        capabilities: [
            "Lector de escritorio de alta fidelidad tipográfica para documentos Markdown",
            "Renderizado limpio pensado para lectura prolongada tipo libro digital",
            "Soporte cuidado de bloques de código, diagramas y jerarquías documentales",
            "Complemento gráfico de escritorio para la suite Greenmerald"
        ]
    },
    {
        id: "SudoKillMeetings",
        title: "SudoKillMeetings",
        repoName: "SudoKillMeetings",
        arm: 2,
        isHub: false,
        domain: "Async Mathematical Canvas",
        description: "20 plantillas deterministas que sustituyen las interacciones síncronas ineficientes de las reuniones por un modelo matemático, visual y asíncrono con Obsidian Canvas.",
        url: "https://github.com/plantacerium/SudoKillMeetings",
        githubUrl: "https://github.com/plantacerium/SudoKillMeetings",
        language: "Markdown/Spec",
        stars: 2,
        license: "MIT",
        createdAt: "2026-09",
        pushedAt: "2026-09",
        topics: ["asincrono", "canvas", "obsidian", "reuniones"],
        connections: ["GreenmeraldNotes", "Agent-Skill-Architecture-and-Code-Parity"],
        capabilities: [
            "20 plantillas deterministas listas para Obsidian Canvas",
            "Sustituye videollamadas síncronas por toma de decisiones espacial asíncrona",
            "Estructura decisiones, objeciones y acuerdos en grafos auditables",
            "Recupera horas de foco profundo para equipos de ingeniería y diseño"
        ]
    },
    {
        id: "zola-theme-cyber-walk",
        title: "Cyber Walk Zola Theme",
        repoName: "zola-theme-cyber-walk",
        arm: 2,
        isHub: false,
        domain: "Cyberpunk Publishing Workspace",
        description: "High-fidelity, cyberpunk-engineered theme interface for Zola. Digital workspace designed for those who communicate through code.",
        url: "https://github.com/plantacerium/zola-theme-cyber-walk",
        githubUrl: "https://github.com/plantacerium/zola-theme-cyber-walk",
        language: "SCSS",
        stars: 2,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["blog", "blog-theme", "code-blog", "cyberpunk", "markdown", "portfolio", "static-site", "terminal", "zola", "zola-theme"],
        connections: ["plantacerium.github.io", "TribalMarkdownViewer", "CodeLumer"],
        capabilities: [
            "Tema estático ultraveloz para el generador Zola escrito en SCSS modular",
            "Estética ciberpunk de alto contraste enfocada en legibilidad de código",
            "Componentes tipo terminal para portafolios técnicos y jardines digitales",
            "Cero JavaScript innecesario en tiempo de lectura estática"
        ]
    },
    {
        id: "CodeLumer",
        title: "CodeLumer",
        repoName: "CodeLumer",
        arm: 2,
        isHub: false,
        domain: "Dual-Camera Code Snapshots",
        description: "Batch generate beautiful high resolution code screenshots with Dual Camera Effect / Picture in Picture for technical storytelling.",
        url: "https://github.com/plantacerium/CodeLumer",
        githubUrl: "https://github.com/plantacerium/CodeLumer",
        language: "Shell",
        stars: 2,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["bash", "cli", "code-snapshot", "dual-camera", "rust", "screenshots", "snapshots"],
        connections: ["zola-theme-cyber-walk", "PowererPointererSilice", "Oculavera-Studio-Alchemy"],
        capabilities: [
            "Generación por lotes de capturas de código en altísima resolución desde CLI",
            "Efecto Dual Camera / Picture-in-Picture para resaltar contexto y detalle",
            "Automatizable en pipelines de documentación, blogs y diapositivas",
            "Estética luminosa calibrada para publicaciones técnicas y redes"
        ]
    },

    // ==================== BRAZO 3: LUMINAMICS & BIÓSFERA SÓNICA (11) ====================
    {
        id: "GoLuminamics",
        title: "GoLuminamics",
        repoName: "GoLuminamics",
        arm: 3,
        isHub: true,
        domain: "Laser Strategy Computation",
        description: "Strategic Board Game Where Light Becomes Your Path To Victory. Juego táctico de tableros, piedras reflectoras y haces láser en Python PySide6.",
        url: "https://github.com/plantacerium/GoLuminamics",
        githubUrl: "https://github.com/plantacerium/GoLuminamics",
        language: "Python",
        stars: 2,
        license: "GPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2026-11",
        topics: ["ai", "board-game", "game", "game-2d", "game-development", "lasers", "pyside6", "python", "stones", "strategy-game"],
        connections: ["GeoLuminamics", "Gocurvicnamics", "LuxLogicArena"],
        capabilities: [
            "Simulación óptica exacta de haces láser, rebotes y rotación de piedras",
            "Motor estratégico con análisis de jugadas y oponentes IA",
            "Interfaz gráfica de alta precisión construida sobre Python y PySide6",
            "Piedra angular de la trilogía lumínica junto a GeoLuminamics y Gocurvicnamics"
        ]
    },
    {
        id: "Oculavera-Studio-Alchemy",
        title: "Oculavera Studio Alchemy",
        repoName: "Oculavera-Studio-Alchemy",
        arm: 3,
        isHub: true,
        domain: "Generative VFX Workstation",
        description: "Computational art, photography, cinematography & VFX workstation engineered to run advanced generative pipelines within an 8 GB VRAM budget or ComfyUI Cloud.",
        url: "https://github.com/plantacerium/Oculavera-Studio-Alchemy",
        githubUrl: "https://github.com/plantacerium/Oculavera-Studio-Alchemy",
        language: "TypeScript",
        stars: 1,
        license: "GPL-3.0",
        createdAt: "2026-11",
        pushedAt: "2026-12",
        topics: ["ai", "ai-image-processing", "cinematography", "comfyui", "image-generation", "reactjs", "rust", "tauri", "vfx", "video-generation", "webgpu"],
        connections: ["RippleOscilloscope", "PowerMatrixRain", "Organic-Craft-Markers"],
        capabilities: [
            "Estación de trabajo híbrida Tauri + Rust + React + WebGPU para arte generativo",
            "Optimización extrema de pipelines de imagen/video bajo presupuesto de 8 GB VRAM",
            "Integración fluida local y en la nube con flujos nodales de ComfyUI",
            "Dirección fotográfica y composición VFX cinematográfica automatizada"
        ]
    },
    {
        id: "The-Stelar-Nexus-Records",
        title: "The Stellar Nexus Records",
        repoName: "The-Stelar-Nexus-Records",
        arm: 3,
        isHub: true,
        domain: "Galactic Observatory Archive",
        description: "Museum Stelar Plantacerium Sun System. Observatorio WebGL 5D interactivo que cartografía todo el universo Plantacerium en constelaciones de ADN de 12 hebras.",
        url: "https://github.com/plantacerium/The-Stelar-Nexus-Records",
        githubUrl: "https://github.com/plantacerium/The-Stelar-Nexus-Records",
        language: "HTML",
        stars: 2,
        license: "MIT",
        createdAt: "2026-03",
        pushedAt: "2026-04",
        topics: ["threejs", "webgl", "3d-archive", "galactic-observatory", "5d-dynamics"],
        connections: ["plantacerium.github.io", "ChronosAeternumSpiral", "GeoLuminamics", "ResonantPlanet"],
        capabilities: [
            "Galaxia espiral de 4 brazos con 120,000 estrellas en shader GPU y post-procesado Bloom",
            "Singularidad central con Meditador 5D, Penteracto real y disco de acreción",
            "47 sistemas de ADN interactivo de 12 hebras con 5 zonas de activación",
            "Salto Warp hiperespacial, red sináptica 5D y síntesis de audio Web Audio"
        ]
    },
    {
        id: "GeoLuminamics",
        title: "GeoLuminamics",
        repoName: "GeoLuminamics",
        arm: 3,
        isHub: false,
        domain: "Creative Light Geometry Engine",
        description: "A creative geometry light engine and sanctuary for the digital architect. Space where logic dissolves into luminosity, inviting flow.",
        url: "https://github.com/plantacerium/GeoLuminamics",
        githubUrl: "https://github.com/plantacerium/GeoLuminamics",
        language: "Python",
        stars: 1,
        license: "GPL-3.0",
        createdAt: "2026-02",
        pushedAt: "2026-02",
        topics: ["animation", "artist-tool", "creative", "engine", "flow", "geometry", "light", "pyside6", "python", "qt"],
        connections: ["GoLuminamics", "Gocurvicnamics", "The-Stelar-Nexus-Records"],
        capabilities: [
            "Motor generativo de geometría sagrada y trazado lumínico en tiempo real",
            "Diseñado como santuario visual para inducir estados de flujo creativo",
            "Arquitectura Qt / PySide6 con animaciones paramétricas de precisión",
            "Laboratorio estético hermano de GoLuminamics enfocado en contemplación"
        ]
    },
    {
        id: "Gocurvicnamics",
        title: "Gocurvicnamics",
        repoName: "Gocurvicnamics",
        arm: 3,
        isHub: false,
        domain: "Curved Trajectory RTS",
        description: "Kinetic collisions trajectory real time strategy game. Estrategia en tiempo real basada en trayectorias curvas y colisiones cinéticas.",
        url: "https://github.com/plantacerium/Gocurvicnamics",
        githubUrl: "https://github.com/plantacerium/Gocurvicnamics",
        language: "JavaScript",
        stars: 1,
        license: "AGPL-3.0",
        createdAt: "2026-06",
        pushedAt: "2026-07",
        topics: ["rts", "kinetic-physics", "curved-trajectories", "strategy"],
        connections: ["GoLuminamics", "GeoLuminamics", "LuxLogicArena"],
        capabilities: [
            "Evolución en tiempo real y trayectorias curvas sobre la física de GoLuminamics",
            "Cálculo continuo de colisiones cinéticas, momentos angulares y rebotes",
            "Ejecución directa en navegador web con respuesta táctica instantánea",
            "Mecánica de control geométrico donde la curvatura define el dominio espacial"
        ]
    },
    {
        id: "RippleOscilloscope",
        title: "Ripple Oscilloscope",
        repoName: "RippleOscilloscope",
        arm: 3,
        isHub: false,
        domain: "WebGPU & Rust Audio Physics",
        description: "Next-generation audio visualizer powered by Rust, WebAssembly, WebGPU, and pure Mathematics. Physics Meets Art.",
        url: "https://github.com/plantacerium/RippleOscilloscope",
        githubUrl: "https://github.com/plantacerium/RippleOscilloscope",
        language: "JavaScript",
        stars: 3,
        license: "GPL-3.0",
        createdAt: "2026-01",
        pushedAt: "2026-01",
        topics: ["audio-visualizer", "rust", "webassembly", "webgpu"],
        connections: ["Resonaxers", "PowerMatrixRain", "Oculavera-Studio-Alchemy"],
        capabilities: [
            "Renderizado de ondas e interferencias sonoras acelerado por WebGPU",
            "Núcleo matemático compilado de Rust a WebAssembly de latencia mínima",
            "Osciloscopio de precisión física transformado en obra de arte cinético",
            "Puente de alto rendimiento entre análisis espectral FFT y gráficos modernos"
        ]
    },
    {
        id: "PowerMatrixRain",
        title: "Power Matrix Rain",
        repoName: "PowerMatrixRain",
        arm: 3,
        isHub: false,
        domain: "WGPU Programmable Engine",
        description: "Programmable visualization engine built with Rust and wgpu-rs. Lluvia matricial programable acelerada directamente en GPU.",
        url: "https://github.com/plantacerium/PowerMatrixRain",
        githubUrl: "https://github.com/plantacerium/PowerMatrixRain",
        language: "Rust",
        stars: 1,
        license: "MIT",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["customizable", "matrix-rain", "programmable", "rust", "wgpu-rs"],
        connections: ["RippleOscilloscope", "Oculavera-Studio-Alchemy"],
        capabilities: [
            "Motor programable de partículas y glifos sobre Rust y wgpu-rs nativo",
            "Personalización total de paletas espectrales, velocidades y campos de flujo",
            "Rendimiento masivo por GPU con mínimo consumo de CPU",
            "Base de experimentación gráfica de bajo nivel en el ecosistema"
        ]
    },
    {
        id: "ResonantPlanet",
        title: "Resonant Planet",
        repoName: "ResonantPlanet",
        arm: 3,
        isHub: false,
        domain: "Sonic Consciousness Biosphere",
        description: "Biósfera sónica interactiva que transforma archivos de audio y texto en capas geológicas vivas de un planeta de conciencia.",
        url: "https://github.com/plantacerium/ResonantPlanet",
        githubUrl: "https://github.com/plantacerium/ResonantPlanet",
        language: "HTML",
        stars: 2,
        license: "MIT",
        createdAt: "2026-02",
        pushedAt: "2026-03",
        topics: ["sonic-biosphere", "interactive-planet", "audio-to-terrain"],
        connections: ["Resonaxers", "SoundBoardStorytelling", "GaiaHumanSynapse", "The-Stelar-Nexus-Records"],
        capabilities: [
            "Transmuta voz, música y textos en estratos geológicos planetarios 3D",
            "Biósfera sónica interactiva que reacciona en tiempo real a frecuencias",
            "Arquitectura web autocontenida orientada a exploración sensorial",
            "Hermano planetario de GaiaHumanSynapse y Resonaxers"
        ]
    },
    {
        id: "Resonaxers",
        title: "Resonaxers",
        repoName: "Resonaxers",
        arm: 3,
        isHub: false,
        domain: "Active Sonic Meditation",
        description: "Sound motor to visualize and meditate actively, sounding. Motor sonoro en Python para meditación activa mediante visualización acústica.",
        url: "https://github.com/plantacerium/Resonaxers",
        githubUrl: "https://github.com/plantacerium/Resonaxers",
        language: "Python",
        stars: 1,
        license: "GPL-3.0",
        createdAt: "2026-10",
        pushedAt: "2026-10",
        topics: ["sound-motor", "active-meditation", "audio-visualization"],
        connections: ["ResonantPlanet", "RippleOscilloscope", "SoundBoardStorytelling"],
        capabilities: [
            "Motor acústico en Python para práctica meditativa mediante emisión sonora",
            "Visualización reactiva instantánea de armónicos vocales e instrumentales",
            "Retroalimentación visual continua para estabilizar respiración y tono",
            "Conecta el mundo físico del sonido humano con geometrías digitales"
        ]
    },
    {
        id: "SoundBoardStorytelling",
        title: "SoundBoard Storytelling",
        repoName: "SoundBoardStorytelling",
        arm: 3,
        isHub: false,
        domain: "Deep Space Ambient Audio",
        description: "Immerse yourself in a deep space of sound ambient designed for stories. Mesa sonora atmosférica para narración inmersiva.",
        url: "https://github.com/plantacerium/SoundBoardStorytelling",
        githubUrl: "https://github.com/plantacerium/SoundBoardStorytelling",
        language: "Python",
        stars: 3,
        license: "GPL-3.0",
        createdAt: "2025-12",
        pushedAt: "2025-12",
        topics: ["soundboard", "storytelling"],
        connections: ["ResonantPlanet", "Resonaxers", "La-Colision-de-los-Tres-Angulos"],
        capabilities: [
            "Mesa de mezcla y disparo de paisajes sonoros ambientales espaciales",
            "Diseñada específicamente para acompañar narrativa viva y mundos de rol",
            "Superposición fluida de capas atmosféricas y efectos escénicos",
            "Interfaz ágil en Python pensada para narradores y creadores"
        ]
    },
    {
        id: "Organic-Craft-Markers",
        title: "Organic Craft Markers",
        repoName: "Organic-Craft-Markers",
        arm: 3,
        isHub: false,
        domain: "Interactive Visual Storytelling",
        description: "High-tier, interactive image marker and data visualization tool for storytelling. Marcadores espaciales ricos sobre lienzos visuales.",
        url: "https://github.com/plantacerium/Organic-Craft-Markers",
        githubUrl: "https://github.com/plantacerium/Organic-Craft-Markers",
        language: "HTML",
        stars: 2,
        license: "MIT",
        createdAt: "2026-03",
        pushedAt: "2026-11",
        topics: ["data-visualization", "inmersive", "website"],
        connections: ["Oculavera-Studio-Alchemy", "Anima-Essentia", "The-Stelar-Nexus-Records"],
        capabilities: [
            "Anotación interactiva multicapa sobre ilustraciones, mapas y fotografía",
            "Visualización de datos orientada a narrativa exploratoria y museos",
            "Transiciones orgánicas y arquitectura web pura de despliegue inmediato",
            "Herramienta ideal para curaduría visual de artefactos complejos"
        ]
    }
];

// Deterministic spiral placement across 4 logarithmic arms + golden-angle harmonic frequencies
const armCounters = [0, 0, 0, 0];
const armTotals = [0, 0, 0, 0];
RAW_REPOS.forEach(r => { armTotals[r.arm]++; });

/**
 * Computes the base 3D galactic spiral position for a repository.
 * Inner hubs sit closer to the core (r ~ 145) while outer stars reach r ~ 860.
 */
export function computeGalacticPosition(armIndex, indexInArm, countInArm, isHub, seedIndex) {
    const arm = GALACTIC_ARMS[armIndex];
    const t = countInArm > 1 ? indexInArm / (countInArm - 1) : 0;
    const baseRadius = 155 + Math.pow(t, 0.88) * 705;
    const spiralTwist = Math.log(baseRadius / 95) * 1.48;
    const jitterAngle = Math.sin(seedIndex * 12.9898) * 0.14;
    const angle = arm.angleOffset + spiralTwist + jitterAngle;

    // Gentle galactic disk thickness with vertical harmonic wave
    const diskThickness = isHub ? 18 : 38;
    const y = Math.sin(seedIndex * 2.399 + armIndex * 1.7) * diskThickness + (t - 0.5) * 12;

    return {
        x: Math.cos(angle) * baseRadius,
        y,
        z: Math.sin(angle) * baseRadius,
        radius: baseRadius,
        angle
    };
}

/**
 * Deterministic 5D hyper-toroidal Calabi-Yau projection.
 * Identical formula is mirrored inside the GLSL starfield shader so stars & DNA move in unison!
 */
export function apply5DFold(basePos, phaseW, fold5D, time, outVec) {
    const x = basePos.x;
    const y = basePos.y;
    const z = basePos.z;

    if (fold5D <= 0.0001) {
        outVec.set(x, y, z);
        return outVec;
    }

    const r = Math.sqrt(x * x + z * z) + 0.0001;
    const theta = Math.atan2(z, x);

    // 4th & 5th compactified dimensions (W, V) modulated by radial harmonic shell
    const normR = Math.min(r / 900.0, 1.25);
    const wCoord = Math.sin(theta * 2.0 + normR * 4.5 + phaseW);
    const vCoord = Math.cos(theta * 3.0 - normR * 3.5 + phaseW * 1.618 + time * 0.25);

    // Stereographic radial compression into hyper-torus
    const torusR = 260.0 + 180.0 * Math.cos(phaseW + normR * 3.14159);
    const foldedR = r * (1.0 - fold5D * 0.38) + fold5D * torusR * (0.45 + 0.22 * wCoord);
    const twistTheta = theta + fold5D * (0.65 * wCoord + 0.35 * Math.sin(phaseW));

    const fx = Math.cos(twistTheta) * foldedR;
    const fz = Math.sin(twistTheta) * foldedR;
    const fy = y * (1.0 + fold5D * 0.9) + fold5D * (125.0 * vCoord + 55.0 * Math.sin(normR * 6.283 + phaseW));

    outVec.set(fx, fy, fz);
    return outVec;
}

const SOLFEGGIO_SCALE = [174, 285, 396, 417, 432, 528, 639, 741, 852, 963];

export const REPO_DATA = RAW_REPOS.map((repo, i) => {
    const armIndex = repo.arm;
    const indexInArm = armCounters[armIndex]++;
    const countInArm = armTotals[armIndex];
    const pos = computeGalacticPosition(armIndex, indexInArm, countInArm, repo.isHub, i + 1);

    // Golden-angle hue with arm-affinity bias so each arm retains coherent cosmic identity
    const armBaseHue = [0.52, 0.76, 0.10, 0.44][armIndex];
    const hueOffset = (((i * 137.508) % 360) / 360 - 0.5) * 0.14;
    const hue = (armBaseHue + hueOffset + 1) % 1;

    const armObj = GALACTIC_ARMS[armIndex];
    const frequencyHz = SOLFEGGIO_SCALE[i % SOLFEGGIO_SCALE.length];

    return {
        ...repo,
        index: i,
        armName: armObj.name,
        armShortName: armObj.shortName,
        armColorHex: armObj.colorHex,
        hue,
        basePos: pos,
        frequencyHz,
        distanceLY: Math.round(pos.radius * 32.5) // Scaled to Galactic Light Years
    };
});

export const REPO_BY_ID = Object.fromEntries(REPO_DATA.map(r => [r.id, r]));
