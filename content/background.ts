import type { Localised } from "@/lib/i18n";
import type { Education, Experience, Extra } from "./types";

export const education: Localised<Education>[] = [
  {
    start: "2027-02",
    dates: { en: "From Feb 2027", it: "Da feb 2027" },
    school: "Technical University of Denmark (DTU)",
    degree: { en: "MSc Engineering in Business Analytics", it: "Laurea magistrale (MSc) in Business Analytics" },
    place: { en: "Kongens Lyngby, Denmark", it: "Kongens Lyngby, Danimarca" },
    tag: "Honours Programme",
    details: [{ en: "DTU Honours Programme, top 10% of admitted MSc students.", it: "DTU Honours Programme, riservato al 10% migliore degli studenti ammessi alla magistrale." }],
  },
  {
    start: "2025-08",
    dates: { en: "Aug 2025 to Jan 2026", it: "Da ago 2025 a gen 2026" },
    school: "Universitat Politècnica de València",
    degree: { en: "Exchange, School of Telecommunications Engineering", it: "Scambio, Scuola di Ingegneria delle Telecomunicazioni" },
    place: { en: "Valencia, Spain", it: "Valencia, Spagna" },
    tag: "Erasmus+",
  },
  {
    start: "2023-09",
    dates: { en: "Sept 2023 to Dec 2026", it: "Da set 2023 a dic 2026" },
    school: "Università della Calabria",
    degree: { en: "B.S. in Computer Engineering", it: "Laurea triennale in Ingegneria Informatica" },
    place: { en: "Rende, Italy", it: "Rende, Italia" },
    details: [
      { en: "110/110 cum laude, with honorable mention for academic career and thesis.", it: "110/110 e lode, con menzione d’onore per la carriera accademica e la tesi." },
      { en: "Weighted GPA 29.52/30, 3-year merit scholarship.", it: "Media ponderata 29,52/30, borsa di studio per merito per 3 anni." },
    ],
    coursework: [
      { name: { en: "Databases and Data Mining", it: "Basi di dati e data mining" }, grade: "30/30" },
      { name: { en: "Probability Methods in Operations Research", it: "Metodi probabilistici della ricerca operativa" }, grade: "30/30 L" },
      { name: { en: "Operations Research", it: "Ricerca operativa" }, grade: "28/30" },
      { name: { en: "Algorithms and Data Structures", it: "Algoritmi e strutture dati" }, grade: "30/30" },
      { name: { en: "Linear Algebra and Discrete Mathematics", it: "Algebra lineare e matematica discreta" }, grade: "30/30" },
      { name: { en: "Computational Mathematics", it: "Matematica computazionale" }, grade: "30/30" },
      { name: { en: "Mathematics I", it: "Matematica I" }, grade: "30/30 L" },
      { name: { en: "Mathematics II", it: "Matematica II" }, grade: "30/30 L" },
      { name: { en: "Software Engineering", it: "Ingegneria del software" }, grade: "28/30" },
      { name: { en: "Business Economics", it: "Economia aziendale" }, grade: "29/30" },
    ],
    moreCoursework: [
      { name: { en: "Fundamentals of Programming, part 1", it: "Fondamenti di programmazione, parte 1" }, grade: "30/30" },
      { name: { en: "Fundamentals of Programming, part 2", it: "Fondamenti di programmazione, parte 2" }, grade: "30/30 L" },
      { name: { en: "Object Oriented Programming", it: "Programmazione orientata agli oggetti" }, grade: "24/30" },
      { name: { en: "Operating Systems", it: "Sistemi operativi" }, grade: "30/30" },
      { name: { en: "Logic Circuits and Computer Organization", it: "Reti logiche e architettura dei calcolatori" }, grade: "30/30 L" },
      { name: { en: "Telecommunications and Internet Computing Networks", it: "Telecomunicazioni e reti di calcolatori" }, grade: "30/30" },
      { name: { en: "Introduction to Control Systems", it: "Introduzione ai controlli automatici" }, grade: "30/30" },
      { name: { en: "Digital Electronics", it: "Elettronica digitale" }, grade: "29/30" },
      { name: { en: "Mechanics and Thermodynamics", it: "Meccanica e termodinamica" }, grade: "30/30" },
      { name: { en: "Electromagnetism and Electrotechnics", it: "Elettromagnetismo ed elettrotecnica" }, grade: "30/30 L" },
      { name: { en: "English", it: "Inglese" }, grade: { en: "Pass", it: "Idoneo" } },
      { name: { en: "Traineeship", it: "Tirocinio" }, grade: { en: "Pass", it: "Idoneo" } },
    ],
    gradeNote: { en: "Italian scale: 30 is the highest grade, 18 is the pass mark. L means cum laude.", it: "Voti in trentesimi: 30 è il massimo, 18 la sufficienza. L indica la lode." },
  },
];

export const experience: Localised<Experience>[] = [
  {
    start: "2026-08",
    dates: { en: "Aug to Nov 2026", it: "Da ago a nov 2026" },
    organisation: "University of Melbourne",
    role: { en: "Visiting Research Student", it: "Studente ricercatore in visita" },
    place: "Melbourne, Australia",
    tag: { en: "Erasmus+ Traineeship", it: "Tirocinio Erasmus+" },
    description:
      { en: "Bachelor’s thesis on cross-lingual entity alignment: combined a multilingual transformer, a graph neural network and a local LLM in PyTorch, and published 9 benchmark datasets.", it: "Tesi di laurea sull’allineamento di entità tra lingue diverse: ho combinato un transformer multilingue, una rete neurale su grafi e un LLM locale in PyTorch, e pubblicato 9 dataset di benchmark." },
  },
  {
    start: "2024-08",
    dates: { en: "Aug to Sept 2024", it: "Da ago a set 2024" },
    organisation: "EUTech Engineers Association",
    role: { en: "Programming Intern", it: "Tirocinante programmatore" },
    place: { en: "Lisbon, Portugal", it: "Lisbona, Portogallo" },
    tag: { en: "Erasmus+ Traineeship", it: "Tirocinio Erasmus+" },
    description: { en: "Delivered web modules in Python and Java with MySQL for several clients, in a team from 6 countries.", it: "Ho realizzato moduli web in Python e Java con MySQL per diversi clienti, in un team con persone di 6 Paesi." },
  },
];

export const extras: Localised<Extra>[] = [
  {
    title: { en: "Volunteer, Special Olympics Italia", it: "Volontario, Special Olympics Italia" },
    description: { en: "Helped organise European basketball and football weeks.", it: "Ho aiutato a organizzare le settimane europee del basket e del calcio." },
  },
  {
    title: { en: "Certified football referee, 2020 to 2025", it: "Arbitro di calcio abilitato, dal 2020 al 2025" },
    description: { en: "Officiated 75+ matches, up to the Eccellenza league.", it: "Ho diretto più di 75 partite, fino al campionato di Eccellenza." },
  },
  {
    title: "Runner",
    description: { en: "Lisbon Half Marathon 2024, Valencia Marathon 2025, Melbourne Half Marathon 2026.", it: "Mezza maratona di Lisbona 2024, maratona di Valencia 2025, mezza maratona di Melbourne 2026." },
  },
];
