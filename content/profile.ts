import type { Profile } from "./types";

export const profile: Profile = {
  name: "Simone Tursi",
  monogram: "ST",
  eyebrow: "DTU · University of Melbourne · UPV · Università della Calabria",
  tagline: "Machine Learning, Data Science, AI & Operations Research for business",
  bio: [
    "Business Analytics student, starting the MSc at DTU (Honours Programme) in February 2027, after a B.S. in Computer Engineering at Università della Calabria (110/110 cum laude).",
    "My goal is to become a data scientist: using machine learning and optimisation to choose the best business decision.",
    "Every good decision starts with a clear analysis. I use Excel, SQL and Python to clean and describe the data, and charts and dashboards that people understand at first glance.",
  ],
  availability:
    "Looking for a part-time student job in data science or data analysis in the Copenhagen area, from February 2027, 10 to 15 hours per week.",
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
    title: "Simone Tursi | Machine Learning, Data Science & AI for business",
    description:
      "Portfolio of Simone Tursi, Business Analytics student at DTU from February 2027. Machine learning, data science and optimisation for business, with data analysis in Excel, SQL, Python and Power BI.",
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
      title: "Models that lead to a business decision.",
      intro:
        "I start from the decision to be made, test every model against a simpler alternative, and present the result so that someone can act on it.",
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
        "If you have a student position in data science or data analysis, or a question about one of my projects, I would be glad to hear from you.",
    },
  },
  focusAreas: [
    {
      title: "Machine Learning & AI",
      description:
        "Transformers, graph neural networks and LLMs, used where they beat a simpler model and are worth their cost.",
    },
    {
      title: "Data Science",
      description:
        "Customer segmentation and churn prediction on real transactions, validated over time and measured in expected value.",
    },
    {
      title: "Operations Research",
      description:
        "Optimisation and probability methods, studied in Italy and Spain, to choose the best use of limited resources.",
    },
    {
      title: "Data Analysis & Visualisation",
      description: "Excel, SQL and Python to describe what the data says, and Power BI dashboards that make it clear to the people who decide.",
    },
  ],
  status: [
    "Based in Copenhagen, starting the MSc in Business Analytics at DTU in February 2027.",
    "Looking for a part-time student job in data science or data analysis, 10 to 15 hours per week.",
  ],
};
