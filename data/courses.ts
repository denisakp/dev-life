export type CourseMaterialType =
  | "syllabus"
  | "lecture"
  | "td"
  | "lab"
  | "project"
  | "exam";

export interface CourseMaterial {
  /** Material category: drives badge color and label. */
  type: CourseMaterialType;
  /** Short title shown to students. */
  title: string;
  /** Absolute URL: Google Drive (PDF, slides), GitHub repo, or self-hosted PDF. */
  url: string;
  /** Optional ISO YYYY-MM-DD: session date or publication date. */
  date?: string;
  /** Optional 1-line description. */
  description?: string;
}

export interface Course {
  /** URL-safe identifier. */
  slug: string;
  /** Full course title (display). */
  title: string;
  /** 1-2 sentence summary. */
  description: string;
  /** Schools / universities where this course was taught. */
  schools?: string[];
  /** e.g. "2025-S1". */
  semester?: string;
  /** e.g. "Licence 3", "Master 1". */
  level?: string;
  /** Primary language of the course materials. */
  language: "fr" | "en";
  /** Ordered list of materials (lectures, TDs, TPs, etc.). */
  materials: CourseMaterial[];
}

const courses: Course[] = [
  {
    slug: "ml-big-data",
    title: "Machine Learning & Big Data",
    description:
      "Prédiction, ciblage et prise de décision à partir des données : préparation d'enquêtes ménages, données massives (Parquet, DuckDB, Spark), régression, classification, interprétation, causalité et usage responsable.",
    semester: "2026-2027, Master 2 Économie (MFDD)",
    language: "fr",
    materials: [
      {
        type: "lecture",
        title: "Support de cours",
        url: "https://drive.google.com/file/d/1eTf2rz8Pa3qRPqHAOoJG0dlycQfjBXTE/view?usp=sharing"
      }
    ],
    schools: ["UCAO-UUT"]
  },
  {
    slug: "big-data-security",
    title: "Big Data & Security",
    description:
      "Fondamentaux de la sécurité appliquée au Big Data : chiffrement, gouvernance des données, détections d'anomalies et sécurisation des pipelines MLOps",
    semester: "2026-S8, Master 1 IA/Big Data",
    language: "fr",
    materials: [
      {
        url: "https://drive.google.com/file/d/1yFDhYyn3fPdIljyV5uXLuru_JCoYAUYX/view?usp=sharing",
        title: "Support de cours",
        type: "lecture"
      }
    ],
    schools: ["ESGIS"]
  },
  {
    slug: "cloud-big-data",
    title: "Cloud & Big Data",
    description:
      "Initiation à l'ingénierie du Cloud pour le Big Data : conception, déploiement, automatisation, monitoring des systèmes data en environnement de production.",
    semester: "2026-S8, Master 1 IA/Big Data",
    language: "fr",
    materials: [
      {
        url: "https://drive.google.com/file/d/1sn5j5CD1XD9grPT_smEzcW9HBXkNNyIn/view?usp=sharing",
        title: "Support de cours",
        type: "lecture"
      }
    ],
    schools: ["ESGIS"]
  },
  {
    slug: "distributed-programming-java",
    title: "Programmation distribuée avec Java",
    description:
      "Sockets TCP/UDP, RMI, multithreading, synchronisation, concurrence, premiers pas en systèmes distribués.",
    semester: "2026-S7, Master 1, Architecture logicielle",
    language: "fr",
    materials: [
      // Replace url:"" with real Google Drive / GitHub links.
      // { type: "syllabus", title: "Plan du cours", url: "" },
      // { type: "lecture",  title: "CM 1 : Intro aux systèmes distribués", url: "" },
      // { type: "td",       title: "TD 1 : Premiers échanges", url: "" },
      // { type: "lab",      title: "TP 1 : Client/serveur TCP", url: "" },
    ],
    schools: ["ESGIS"]
  },
  {
    slug: "gis-ml-modeling",
    title: "SIG & modélisation Machine Learning",
    description:
      "Systèmes d'information géographique, données spatiales, modélisation prédictive appliquée à la géomatique.",
    semester: "2026-S8, Master Economie",
    language: "fr",
    materials: [
      {
        type: "lecture",
        title: "Support de cours",
        url: "https://drive.google.com/file/d/1PmUrbo0YuUF8N6oOX6uyY8iPyBiOCuOJ/view?usp=sharing"
      }
    ],
    schools: ["UCAO-UIT"]
  },
  {
    slug: "database-fundamentals",
    title: "Fondamentaux de base de données",
    description:
      "Modèle relationnel, algèbre relationnelle, normalisation, SQL, transactions, ACID.",
    semester: "2025-S3",
    language: "fr",
    materials: [],
    schools: ["ESGIS"]
  },
  {
    slug: "intro-dbms",
    title: "Introduction aux SGBD",
    description:
      "Architecture des SGBD, stockage, index, optimiseur de requêtes, gestion des transactions et reprise après panne.",
    semester: "2025-S3",
    language: "fr",
    materials: [],
    schools: ["ESIG"]
  },
];

export default courses;
