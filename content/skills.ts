import type { Localised } from "@/lib/i18n";
import type { SkillGroup } from "./types";

// Same skills as the CV. The CV's "Core" line has no group here: its skills are first in their own field.
export const skillGroups: Localised<SkillGroup>[] = [
  {
    title: { en: "Programming & Data", it: "Programmazione e dati" },
    items: [
      "Python",
      "SQL",
      { en: "Data pipelines", it: "Pipeline di dati" },
      "Java",
      "Pandas",
      "NumPy",
      { en: "Data analysis", it: "Analisi dei dati" },
      { en: "Data cleaning", it: "Pulizia dei dati" },
      { en: "Data quality", it: "Qualità dei dati" },
      { en: "Statistics", it: "Statistica" },
      "GitHub Actions",
      "Git",
      "GitHub",
      "Streamlit",
      "Slurm / HPC",
      { en: "Operations Research", it: "Ricerca operativa" },
    ],
  },
  {
    title: { en: "Machine Learning & AI", it: "Machine learning e AI" },
    items: [
      "Machine Learning",
      "PyTorch",
      "Deep Learning",
      "NLP",
      { en: "Logistic regression", it: "Regressione logistica" },
      { en: "Model evaluation", it: "Valutazione dei modelli" },
      "Scikit-learn",
      "Hugging Face",
      "Transformers",
      "Graph Neural Networks",
      "LLMs",
      "RAG",
      { en: "AI tools (Claude\u00a0Code)", it: "Strumenti AI (Claude\u00a0Code)" },
      "K-means",
      "XGBoost",
      { en: "Time series forecasting", it: "Previsione di serie storiche" },
      "LightGBM",
      { en: "Anomaly detection", it: "Rilevamento di anomalie" },
      { en: "Customer segmentation", it: "Segmentazione dei clienti" },
      { en: "LLM evaluation", it: "Valutazione LLM" },
      "Computer Vision",
    ],
  },
  {
    title: { en: "BI & Visualisation", it: "BI e visualizzazione" },
    items: ["Power BI", "Excel", "Power Query", "DAX", { en: "Dashboards", it: "Dashboard" }, { en: "Data visualisation", it: "Visualizzazione dei dati" }],
  },
  {
    title: { en: "Languages & Communication", it: "Lingue e comunicazione" },
    items: [
      { en: "Italian", it: "Italiano" },
      { en: "English", it: "Inglese" },
      { en: "Spanish", it: "Spagnolo" },
      { en: "Stakeholder communication", it: "Comunicazione con gli stakeholder" },
      { en: "Problem solving", it: "Problem solving" },
    ],
    plain: true,
  },
];
