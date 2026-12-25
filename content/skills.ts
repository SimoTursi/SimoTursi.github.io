import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  { title: "Core", items: ["Python", "SQL", "Machine Learning", "PyTorch", "Power BI"] },
  {
    title: "Programming & Data",
    items: ["Pandas", "NumPy", "Java", "Git", "GitHub", "Slurm / HPC", "Data cleaning", "Statistics"],
  },
  {
    title: "ML & AI",
    items: [
      "Deep Learning",
      "NLP",
      "Scikit-learn",
      "Hugging Face",
      "Transformers",
      "Graph Neural Networks",
      "LLMs",
      "XGBoost",
      "K-means",
    ],
  },
  { title: "BI & Visualisation", items: ["Power Query", "DAX", "Dashboards", "Excel"] },
  { title: "Languages", items: ["Italian (native)", "English (C1)", "Spanish (B1)"], plain: true },
];
