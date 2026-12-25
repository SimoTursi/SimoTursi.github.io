import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming & Data",
    items: ["Python", "SQL", "Pandas", "NumPy", "Java", "Git", "GitHub", "Slurm / HPC", "Data cleaning", "Statistics", "Operations Research"],
  },
  {
    title: "ML & AI",
    items: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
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
  { title: "BI & Visualisation", items: ["Power BI", "Power Query", "DAX", "Dashboards", "Excel"] },
  { title: "Languages", items: ["Italian (native)", "English (C1)", "Spanish (B1)"], plain: true },
];
