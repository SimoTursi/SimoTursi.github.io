import type { Localised } from "@/lib/i18n";
import type { SkillGroup } from "./types";

export const skillGroups: Localised<SkillGroup>[] = [
  {
    title: { en: "Programming & Data", it: "Programmazione e dati" },
    items: ["Python", "SQL", "Pandas", "NumPy", "Java", "Git", "GitHub", "GitHub Actions", "Streamlit", "Slurm / HPC", { en: "Data cleaning", it: "Pulizia dei dati" }, { en: "Statistics", it: "Statistica" }, { en: "Operations Research", it: "Ricerca operativa" }],
  },
  {
    title: { en: "ML & AI", it: "ML e AI" },
    items: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "NLP",
      "Computer Vision",
      "Scikit-learn",
      "Hugging Face",
      "Transformers",
      "Graph Neural Networks",
      "LLMs",
      "RAG",
      "XGBoost",
      "LightGBM",
      { en: "Time series forecasting", it: "Previsione di serie storiche" },
      "K-means",
    ],
  },
  { title: { en: "BI & Visualisation", it: "BI e visualizzazione" }, items: ["Power BI", "Power Query", "DAX", { en: "Dashboards", it: "Dashboard" }, "Excel"] },
  { title: { en: "Languages", it: "Lingue" }, items: [{ en: "Italian", it: "Italiano" }, { en: "English", it: "Inglese" }, { en: "Spanish", it: "Spagnolo" }], plain: true },
];
