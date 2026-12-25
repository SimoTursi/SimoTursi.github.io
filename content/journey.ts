import type { Localised } from "@/lib/i18n";
import type { Journey } from "./types";

/** The international path, in the order the stops are shown. */
export const journey: Localised<Journey> = {
  metrics: [
    { value: "5", label: { en: "countries on my path, from Italy to Australia", it: "Paesi nel mio percorso, dall’Italia all’Australia" } },
    { value: "3", label: { en: "Erasmus+ experiences: 2 traineeships, 1 exchange", it: "esperienze Erasmus+: 2 tirocini e 1 scambio" } },
    { value: "3", label: { en: "languages: Italian, English, Spanish", it: "lingue: italiano, inglese, spagnolo" } },
  ],
  stops: [
    {
      city: "Rende",
      country: { en: "Italy", it: "Italia" },
      dates: { en: "Sept 2023 to Dec 2026", it: "Da set 2023 a dic 2026" },
      role: { en: "B.S. in Computer Engineering, Università della Calabria", it: "Laurea triennale in Ingegneria Informatica, Università della Calabria" },
      lesson: { en: "Here I learned to build on solid foundations.", it: "Qui ho imparato a costruire su basi solide." },
      text: { en: "Mathematics, programming and databases came first. They taught me to understand why a method works before I use it.", it: "Prima sono venute la matematica, la programmazione e le basi di dati. Mi hanno insegnato a capire perché un metodo funziona prima di usarlo." },
    },
    {
      city: { en: "Lisbon", it: "Lisbona" },
      country: { en: "Portugal", it: "Portogallo" },
      dates: { en: "Aug to Sept 2024", it: "Da ago a set 2024" },
      role: { en: "Programming Intern, EUTech Engineers Association", it: "Tirocinante programmatore, EUTech Engineers Association" },
      lesson: { en: "Here I learned to work across cultures.", it: "Qui ho imparato a lavorare tra culture diverse." },
      text: { en: "I built web modules for several clients in a team from 6 countries. It taught me to explain my work clearly, listen first and deliver on time.", it: "Ho sviluppato moduli web per diversi clienti in un team con persone di 6 Paesi. Mi ha insegnato a spiegare con chiarezza il mio lavoro, ad ascoltare prima di parlare e a rispettare le scadenze." },
      note: { en: "Ran the Lisbon Half Marathon 2024", it: "Ho corso la mezza maratona di Lisbona 2024" },
    },
    {
      city: "Valencia",
      country: { en: "Spain", it: "Spagna" },
      dates: { en: "Aug 2025 to Jan 2026", it: "Da ago 2025 a gen 2026" },
      role: { en: "Erasmus+ exchange, Universitat Politècnica de València", it: "Scambio Erasmus+, Universitat Politècnica de València" },
      lesson: { en: "Here I learned to adapt.", it: "Qui ho imparato ad adattarmi." },
      text: { en: "A new university, a new language and a new way of studying, all at once. It taught me to find my place quickly when everything around me changes.", it: "Una nuova università, una nuova lingua e un nuovo modo di studiare, tutto insieme. Mi ha insegnato a trovare presto il mio posto quando intorno cambia tutto." },
      note: { en: "Ran the Valencia Marathon 2025", it: "Ho corso la maratona di Valencia 2025" },
    },
    {
      city: "Melbourne",
      country: "Australia",
      dates: { en: "Aug to Nov 2026", it: "Da ago a nov 2026" },
      role: { en: "Visiting Research Student, University of Melbourne", it: "Studente ricercatore in visita, University of Melbourne" },
      lesson: { en: "Here I learned to own an open question.", it: "Qui ho imparato a farmi carico di una domanda aperta." },
      text: { en: "My thesis had no ready answer. Research taught me to test every idea against strong baselines, doubt my own results and publish work that others can check.", it: "La mia tesi non aveva una risposta pronta. La ricerca mi ha insegnato a confrontare ogni idea con baseline solide, a dubitare dei miei risultati e a pubblicare un lavoro che altri possano verificare." },
      note: { en: "Ran the Melbourne Half Marathon 2026", it: "Ho corso la mezza maratona di Melbourne 2026" },
    },
    {
      city: { en: "Copenhagen", it: "Copenaghen" },
      country: { en: "Denmark", it: "Danimarca" },
      dates: { en: "From Feb 2027", it: "Da feb 2027" },
      role: { en: "MSc in Business Analytics, DTU Honours Programme", it: "Laurea magistrale (MSc) in Business Analytics, DTU Honours Programme" },
      lesson: { en: "Here I will bring it all together.", it: "Qui metterò tutto insieme." },
      text: { en: "My next step. I want to apply engineering, teamwork, adaptability and research to business, and turn data into decisions people can trust.", it: "Il mio prossimo passo. Voglio portare ingegneria, lavoro di squadra, capacità di adattamento e ricerca nel mondo del business, e trasformare i dati in decisioni di cui ci si possa fidare." },
      next: true,
    },
  ],
};
