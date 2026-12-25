import type { Journey } from "./types";

/** The international path, in the order the stops are shown. */
export const journey: Journey = {
  metrics: [
    { value: "5", label: "countries on my path, from Italy to Australia" },
    { value: "3", label: "Erasmus+ experiences: 2 traineeships, 1 exchange" },
    { value: "3", label: "languages: Italian, English, Spanish" },
  ],
  stops: [
    {
      city: "Rende",
      country: "Italy",
      dates: "Sept 2023 to Dec 2026",
      role: "B.S. in Computer Engineering, Università della Calabria",
      lesson: "Here I learned to build on solid foundations.",
      text: "Mathematics, programming and databases came first. They taught me to understand why a method works before I use it.",
    },
    {
      city: "Lisbon",
      country: "Portugal",
      dates: "Aug to Sept 2024",
      role: "Programming Intern, EUTech Engineers Association",
      lesson: "Here I learned to work across cultures.",
      text: "I built web modules for several clients in a team from 6 countries. It taught me to explain my work clearly, listen first and deliver on time.",
      note: "Ran the Lisbon Half Marathon 2024",
    },
    {
      city: "Valencia",
      country: "Spain",
      dates: "Aug 2025 to Jan 2026",
      role: "Erasmus+ exchange, Universitat Politècnica de València",
      lesson: "Here I learned to adapt.",
      text: "A new university, a new language and a new way of studying, all at once. It taught me to find my place quickly when everything around me changes.",
      note: "Ran the Valencia Marathon 2025",
    },
    {
      city: "Melbourne",
      country: "Australia",
      dates: "Aug to Nov 2026",
      role: "Visiting Research Student, University of Melbourne",
      lesson: "Here I learned to own an open question.",
      text: "My thesis had no ready answer. Research taught me to test every idea against strong baselines, doubt my own results and publish work that others can check.",
      note: "Ran the Melbourne Half Marathon 2026",
    },
    {
      city: "Copenhagen",
      country: "Denmark",
      dates: "From Feb 2027",
      role: "MSc in Business Analytics, DTU Honours Programme",
      lesson: "Here I will bring it all together.",
      text: "My next step. I want to apply engineering, teamwork, adaptability and research to business, and turn data into decisions people can trust.",
      next: true,
    },
  ],
};
