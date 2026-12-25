import type { Profile } from "./types";

export const profile: Profile = {
  name: "Simone Tursi",
  monogram: "ST",
  eyebrow: "DTU · University of Melbourne · UPV · Università della Calabria",
  tagline: "Machine Learning, Data Analysis & BI",
  bio: [
    "Business Analytics student, starting the MSc at DTU (Honours Programme) in February 2027, after a B.S. in Computer Engineering at Università della Calabria (110/110 cum laude).",
    "My work combines machine learning, data analysis and BI to turn messy data into decisions people can trust.",
  ],
  availability:
    "Available for part-time student roles in the Copenhagen area from February 2027, 10 to 15 hours per week.",
  location: "Copenhagen, Denmark",
  photo: {
    src: "/images/simone.jpg",
    alt: "Portrait of Simone Tursi",
    width: 1000,
    height: 1235,
  },
  email: "simotursi0402@gmail.com",
  cv: "/documents/Simone_Tursi_CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/simone-tursi-4157b1264/",
    github: "https://github.com/SimoTursi",
  },
  seo: {
    url: "https://simotursi.github.io",
    title: "Simone Tursi | Business Analytics, Machine Learning & BI",
    description:
      "Portfolio of Simone Tursi, Business Analytics student at DTU from February 2027. Machine learning, data analysis and BI projects.",
    image: "/images/og.png",
  },
  show: {
    focus: true,
    featured: true,
    projects: true,
    journey: true,
    background: true,
    skills: true,
    status: true,
    contact: true,
  },
  headings: {
    focus: {
      eyebrow: "Areas of focus",
      title: "From raw data to a clear decision.",
      intro:
        "I like the whole path: cleaning the data, testing a model against a simpler alternative, and presenting the result so that someone can act on it.",
    },
    projects: {
      eyebrow: "Projects",
      title: "Selected projects",
      intro: "One project at a time: use the buttons, the left and right arrow keys, or a swipe.",
    },
    journey: {
      eyebrow: "International experience",
      title: "Every place shaped who I am today.",
      intro:
        "Italy, Portugal, Spain, Australia and now Denmark. I keep choosing to study and work abroad, because each place teaches me something I bring to the next team.",
    },
    background: {
      eyebrow: "Background",
      title: "Education and experience",
      intro: "Studies in Italy, Spain and Denmark, with traineeships in Australia and Portugal.",
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Technical breadth",
      intro: "The tools and methods I have used in my studies, research and projects.",
    },
    status: { eyebrow: "Status", title: "Currently" },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about data.",
      intro:
        "If you have a student position in data or analytics, or a question about one of my projects, I would be glad to hear from you.",
    },
  },
  focusAreas: [
    {
      title: "Machine Learning & NLP",
      description:
        "Multilingual transformers, graph neural networks and LLMs, evaluated against baselines over several folds.",
    },
    {
      title: "Data & Customer Analytics",
      description: "Data cleaning, segmentation and churn modelling with SQL, pandas and scikit-learn.",
    },
    {
      title: "BI & Visualisation",
      description: "Power BI dashboards built with Power Query and DAX, checked against the Python results.",
    },
  ],
  status: [
    "Based in Copenhagen, starting the MSc in Business Analytics at DTU in February 2027.",
    "Looking for a part-time student job in data or analytics, 10 to 15 hours per week.",
  ],
};
