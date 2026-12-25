import type { Education, Experience, Extra } from "./types";

export const education: Education[] = [
  {
    start: "2027-02",
    dates: "From Feb 2027",
    school: "Technical University of Denmark (DTU)",
    degree: "MSc Engineering in Business Analytics",
    place: "Kongens Lyngby, Denmark",
    tag: "Honours Programme",
    details: ["DTU Honours Programme, top 10% of admitted MSc students."],
  },
  {
    start: "2025-08",
    dates: "Aug 2025 to Jan 2026",
    school: "Universitat Politècnica de València",
    degree: "Exchange, School of Telecommunications Engineering",
    place: "Valencia, Spain",
    tag: "Erasmus+",
  },
  {
    start: "2023-09",
    dates: "Sept 2023 to Dec 2026",
    school: "Università della Calabria",
    degree: "B.S. in Computer Engineering",
    place: "Rende, Italy",
    details: [
      "110/110 cum laude, with honorable mention for academic career and thesis.",
      "Weighted GPA 29.52/30, 3-year merit scholarship.",
    ],
    coursework: [
      { name: "Databases and Data Mining", grade: "30/30" },
      { name: "Probability Methods in Operations Research", grade: "30/30 L" },
      { name: "Operations Research", grade: "28/30" },
      { name: "Algorithms and Data Structures", grade: "30/30" },
      { name: "Linear Algebra and Discrete Mathematics", grade: "30/30" },
      { name: "Computational Mathematics", grade: "30/30" },
      { name: "Mathematics I", grade: "30/30 L" },
      { name: "Mathematics II", grade: "30/30 L" },
      { name: "Software Engineering", grade: "28/30" },
      { name: "Business Economics", grade: "29/30" },
    ],
    moreCoursework: [
      { name: "Fundamentals of Programming, part 1", grade: "30/30" },
      { name: "Fundamentals of Programming, part 2", grade: "30/30 L" },
      { name: "Object Oriented Programming", grade: "24/30" },
      { name: "Operating Systems", grade: "30/30" },
      { name: "Logic Circuits and Computer Organization", grade: "30/30 L" },
      { name: "Telecommunications and Internet Computing Networks", grade: "30/30" },
      { name: "Introduction to Control Systems", grade: "30/30" },
      { name: "Digital Electronics", grade: "29/30" },
      { name: "Mechanics and Thermodynamics", grade: "30/30" },
      { name: "Electromagnetism and Electrotechnics", grade: "30/30 L" },
      { name: "English", grade: "Pass" },
      { name: "Traineeship", grade: "Pass" },
    ],
    gradeNote: "Italian scale: 30 is the highest grade, 18 is the pass mark. L means cum laude.",
  },
];

export const experience: Experience[] = [
  {
    start: "2026-08",
    dates: "Aug to Nov 2026",
    organisation: "University of Melbourne",
    role: "Visiting Research Student",
    place: "Melbourne, Australia",
    tag: "Erasmus+ Traineeship",
    description:
      "Bachelor’s thesis on cross-lingual entity alignment: combined a multilingual transformer, a graph neural network and a local LLM in PyTorch, and published 9 benchmark datasets.",
  },
  {
    start: "2024-08",
    dates: "Aug to Sept 2024",
    organisation: "EUTech Engineers Association",
    role: "Programming Intern",
    place: "Lisbon, Portugal",
    tag: "Erasmus+ Traineeship",
    description: "Delivered web modules in Python and Java with MySQL for several clients, in a team from 6 countries.",
  },
];

export const extras: Extra[] = [
  {
    title: "Volunteer, Special Olympics Italia",
    description: "Helped organise European basketball and football weeks.",
  },
  {
    title: "Certified football referee, 2020 to 2025",
    description: "Officiated 75+ matches, up to the Eccellenza league.",
  },
  {
    title: "Runner",
    description: "Lisbon Half Marathon 2024, Valencia Marathon 2025, Melbourne Half Marathon 2026.",
  },
];
