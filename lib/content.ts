// Contenido del portafolio. Fuente: CV (dic 2026). Editar aquí, no en los componentes.

export const profile = {
  name: "Denuar Andrés Ramos Lezama",
  shortName: "Denuar Ramos",
  role: "Científico de datos · ML Engineer",
  location: "Bogotá, Colombia",
  email: "dramos2137@gmail.com",
  github: "https://github.com/TheBarrelExploit",
  githubUser: "TheBarrelExploit",
  linkedin: "https://www.linkedin.com/in/denuar",
  cv: "https://pub-9883aa6cd5de40848407ddf19a82d12d.r2.dev/cv.pdf",
  site: "https://www.denuardev.com",
};

export interface Result {
  value: string;
  label: string;
  context: string;
  delta?: boolean;
}

export const results: Result[] = [
  {
    value: "43% → 91%",
    label: "Precisión de un RAG híbrido sobre normativa colombiana",
    context: "Conjuntos de evaluación independientes · HEWTEC",
    delta: true,
  },
  {
    value: "15 / 15",
    label: "Preguntas sin respuesta rechazadas sin inventar (antes 12)",
    context: "Marco de evaluación propio · HEWTEC",
    delta: true,
  },
  {
    value: "150–300 ms",
    label: "Inferencia de reconocimiento facial con anti-spoofing",
    context: "Triton Inference Server sobre Kubernetes",
  },
  {
    value: "1 h → 30 min",
    label: "Tiempo de despliegue de modelos",
    context: "Docker + GitLab CI/CD",
    delta: true,
  },
  {
    value: "0.90",
    label: "ROC-AUC de un XGBoost GPU sobre 8.5M de registros",
    context: "Chicago Crimes Analytics · proyecto personal",
  },
];

export interface JobGroup {
  title?: string;
  points: string[];
}

export interface Job {
  role: string;
  company: string;
  detail?: string;
  period: string;
  groups: JobGroup[];
  link?: { href: string; label: string };
}

export const jobs: Job[] = [
  {
    role: "Ingeniero de Datos & ML",
    company: "HEWTEC",
    detail: "Very High Technology for World SAS · Remoto",
    period: "Ago 2023 — hoy",
    groups: [
      {
        title: "IA generativa y agentes",
        points: [
          "Diseñé y desarrollé un agente de voz en tiempo real (STT → LLM → TTS) para software empresarial con LiveKit Agents y modelos autoalojados: Whisper, Qwen 3.5 4B en vLLM (4 bits) y Kokoro; desplegado en Kubernetes con CI/CD en GitLab.",
          "RAG híbrido en Qdrant (Jina + BM25, fusión por ranking) sobre normativa colombiana, con router de intención por embeddings y umbrales calibrados: precisión del 43% al 91% y 15 de 15 preguntas sin respuesta rechazadas sin inventar.",
          "Sistema multiagente por dominios con tools y permisos por rol; motor de trámites por voz (Pydantic, validación campo a campo, envío cifrado JWE/ECDH) y un Wizard con arquitectura hexagonal que genera especificaciones JSON para una API en NestJS.",
          "Calidad y observabilidad: ~14.000 líneas de Python, 70+ archivos de pruebas (pytest), ruff y pyright; trazas OpenTelemetry hacia Langfuse con latencia y consumo de tokens.",
        ],
      },
      {
        title: "Visión por computador y MLOps",
        points: [
          "Codesarrollé un sistema de reconocimiento facial usado por más de 10 equipos: fine-tuning de YOLOv7, red siamesa desde cero y APIs REST (Django REST Framework, PostgreSQL, Oracle).",
          "Pipeline AdaFace + anti-spoofing (MiniFASNet) en Triton Inference Server sobre Kubernetes, con inferencia de 150–300 ms; lidero la migración del servicio a Go.",
          "Reduje los despliegues de 1 h a 30 min (Docker, GitLab CI/CD) y el tiempo de análisis en un 40% con monitoreo de modelos; pipelines de calidad de datos que procesan 100+ imágenes y textos cada 5 min.",
        ],
      },
    ],
  },
  {
    role: "Desarrollador Backend & Automatización",
    company: "Freelance",
    period: "2025 — 2026",
    groups: [
      {
        points: [
          "Arquitectura de automatización conversacional (propuesta a cliente) para gestionar más de 8 citas diarias en tiempo real con ManyChat, FastAPI, LangChain y RAG (ChromaDB).",
          "En desarrollo conjunto, backend de tarificación de llamadas que procesa archivos XML/IPDR en horas pico, con endpoints REST (FastAPI) y pipelines ETL sobre MongoDB.",
        ],
      },
    ],
    link: {
      href: "https://github.com/TheBarrelExploit/Transfer-Call-Demo-Backend",
      label: "Repositorio del tarificador",
    },
  },
  {
    role: "Ingeniero en formación (IA y datos)",
    company: "HEWTEC",
    detail: "Remoto",
    period: "Abr 2022 — Jul 2023",
    groups: [
      {
        points: [
          "Curso de IA y período de prueba: modelos de deep learning (CNN, RNN, redes siamesas) con 91% de accuracy.",
        ],
      },
    ],
  },
];

export interface Project {
  title: string;
  kind: string;
  period: string;
  summary: string;
  metrics?: { value: string; label: string }[];
  stack: string[];
  repo?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "Chicago Crimes Analytics",
    kind: "Proyecto personal",
    period: "2026",
    summary:
      "Modelo predictivo sobre 8.5M de crímenes históricos de Chicago. Pipeline con Polars y DuckDB, XGBoost en GPU con validación cruzada y Optuna, tracking en MLflow, monitoreo de drift con Evidently, despliegue en Modal y demo en Streamlit.",
    metrics: [
      { value: "8.5M", label: "registros" },
      { value: "0.90", label: "ROC-AUC" },
      { value: "GPU", label: "XGBoost + Optuna" },
    ],
    stack: ["Polars", "DuckDB", "XGBoost", "Optuna", "MLflow", "Evidently", "Modal", "Streamlit"],
    repo: "https://github.com/TheBarrelExploit/chicago-crimes-analytics",
    demo: "https://chicago-crimes-analytics-dsq6ms6utvbspvxbzpqwmp.streamlit.app/",
  },
  {
    title: "Call Quality Analyzer",
    kind: "Prueba técnica / proyecto personal",
    period: "Sep 2025",
    summary:
      "Análisis de transcripciones de más de 50 llamadas con LLMs: pipeline Whisper → Gemini 2.5 Flash → Streamlit, con KPIs e histogramas. Ahorra más de 1 hora de revisión manual.",
    stack: ["Whisper", "Gemini 2.5 Flash", "Streamlit", "Python"],
    repo: "https://github.com/TheBarrelExploit/call-quality-analyzer",
  },
  {
    title: "Riesgo de falla en transformadores (CENS)",
    kind: "Especialización · equipo de 3",
    period: "2026",
    summary:
      "Lideré el pipeline (Polars + DuckDB) y el modelo LightGBM + Optuna para estimar el riesgo de falla por transformador-mes (SAIDI/SAIFI) sobre 2.95M de registros.",
    metrics: [
      { value: "0.8444", label: "AUC" },
      { value: "2.95M", label: "registros" },
    ],
    stack: ["Polars", "DuckDB", "LightGBM", "Optuna"],
  },
];

export const stack: { area: string; items: string[] }[] = [
  {
    area: "ML & IA",
    items: [
      "scikit-learn", "XGBoost", "LightGBM", "PyTorch", "TensorFlow",
      "LLMs (Qwen, Gemini)", "Agentes y multiagente", "Tool calling",
      "RAG híbrido (Qdrant, FastEmbed, BM25)", "Evaluación de LLMs",
      "LiveKit", "Whisper", "Kokoro",
    ],
  },
  {
    area: "Datos",
    items: ["Python", "SQL (PostgreSQL, MySQL)", "Polars", "Pandas", "DuckDB", "ETL / ELT"],
  },
  {
    area: "Backend & MLOps",
    items: [
      "FastAPI", "Pydantic", "asyncio", "Arquitectura hexagonal", "pytest",
      "Django REST Framework", "Docker", "Kubernetes", "Triton", "vLLM",
      "GitLab CI/CD", "OpenTelemetry", "Langfuse", "MLflow",
    ],
  },
];

export const education = [
  { title: "Especialización en Analítica de Datos", place: "Corporación CUN", period: "2025 — hoy" },
  { title: "Ingeniería Electrónica", place: "Corporación CUN · promedio 4.09 / 5.0", period: "2018 — 2025" },
];
