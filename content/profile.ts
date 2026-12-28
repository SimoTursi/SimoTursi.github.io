import type { Localised } from "@/lib/i18n";
import type { Profile } from "./types";

export const profile: Localised<Profile> = {
  name: "Simone Tursi",
  universities: [
    { name: "Università della Calabria", label: "Calabria", logo: "/images/universities/unical.webp", width: 2.9, height: 1.8 },
    { name: "Universitat Politècnica de València", label: "València", logo: "/images/universities/upv.webp", width: 2.75, height: 2.75 },
    { name: "University of Melbourne", label: "Melbourne", logo: "/images/universities/melbourne.webp", width: 3, height: 2.75 },
    { name: "Technical University of Denmark (DTU)", label: "DTU", logo: "/images/universities/dtu.webp", width: 1.85, height: 2.7, next: true },
  ],
  tagline: { en: "Machine Learning, AI & Optimisation for business", it: "Machine learning, AI e ottimizzazione per il business" },
  bio: [
    { en: "Business Analytics student, starting the MSc at DTU (Honours Programme) in February 2027, after a B.S. in Computer Engineering at Università della Calabria, completed with the highest grade and an honourable mention.", it: "Studente di Business Analytics: a febbraio 2027 inizio la magistrale alla DTU (Honours Programme), dopo la laurea triennale in Ingegneria Informatica all’Università della Calabria, conseguita con il massimo dei voti e menzione d’onore." },
    { en: "I use machine learning and AI to predict what is likely to happen, and optimisation to choose what to do about it. My goal is to become a data scientist who helps companies make better decisions.", it: "Uso machine learning e AI per prevedere cosa è probabile che accada, e l’ottimizzazione per scegliere come agire. Il mio obiettivo è diventare un data scientist che aiuta le aziende a prendere decisioni migliori." },
  ],
  availability:
    { en: "Open to work: part-time job from February 2027.", it: "Disponibile per un lavoro part-time da febbraio 2027." },
  location: { en: "Copenhagen, Denmark", it: "Copenaghen, Danimarca" },
  photo: {
    src: "/images/simone.jpg",
    alt: { en: "Portrait of Simone Tursi", it: "Ritratto di Simone Tursi" },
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
    title: { en: "Simone Tursi | Machine Learning, AI & Optimisation for business", it: "Simone Tursi | Machine learning, AI e ottimizzazione per il business" },
    description:
      { en: "Portfolio of Simone Tursi, Business Analytics student at DTU from February 2027. Machine learning, AI and optimisation for business, with data analysis in Excel, SQL, Python and Power BI.", it: "Portfolio di Simone Tursi, studente di Business Analytics alla DTU da febbraio 2027. Machine learning, AI e ottimizzazione per il business, con analisi dei dati in Excel, SQL, Python e Power BI." },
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
      eyebrow: { en: "Areas of focus", it: "Aree di interesse" },
      title: { en: "Models that lead to a business decision.", it: "Modelli che portano a una decisione di business." },
      intro:
        { en: "I start from the decision to be made, test every model against a simpler alternative, and present the result so that someone can act on it.", it: "Parto dalla decisione da prendere, confronto ogni modello con un’alternativa più semplice e presento il risultato in modo che qualcuno possa agire." },
    },
    projects: {
      eyebrow: { en: "Projects", it: "Progetti" },
      title: { en: "Selected projects", it: "Progetti selezionati" },
      intro: { en: "One project at a time: use the buttons, the left and right arrow keys, or a swipe.", it: "Un progetto alla volta: usa i pulsanti, le frecce destra e sinistra della tastiera o scorri con il dito." },
    },
    journey: {
      eyebrow: { en: "International experience", it: "Esperienza internazionale" },
      title: { en: "Every place shaped who I am today.", it: "Ogni luogo ha contribuito a chi sono oggi." },
      intro:
        { en: "Italy, Portugal, Spain, Australia and soon Denmark. I keep choosing to study and work abroad, because each place teaches me something I bring to the next team.", it: "Italia, Portogallo, Spagna, Australia e presto Danimarca. Continuo a scegliere di studiare e lavorare all’estero, perché ogni luogo mi insegna qualcosa che porto nel team successivo." },
    },
    background: {
      eyebrow: { en: "Background", it: "Percorso" },
      title: { en: "Education and experience", it: "Formazione ed esperienza" },
      intro: { en: "Studies in Italy and Spain, traineeships in Portugal and Australia, and a master’s in Denmark from February 2027.", it: "Studi in Italia e Spagna, tirocini in Portogallo e Australia e, da febbraio 2027, una magistrale in Danimarca." },
    },
    skills: {
      eyebrow: { en: "Capabilities", it: "Strumenti e metodi" },
      title: { en: "Technical breadth", it: "Competenze tecniche" },
      intro: { en: "The tools and methods I have used in my studies, research and projects.", it: "Gli strumenti e i metodi che ho usato negli studi, nella ricerca e nei progetti." },
    },
    status: { eyebrow: { en: "Status", it: "Stato" }, title: { en: "Currently", it: "In questo momento" } },
    contact: {
      eyebrow: { en: "Contact", it: "Contatti" },
      title: { en: "Let’s talk about Machine Learning.", it: "Parliamo di machine learning." },
      intro:
        { en: "If you have a student position in data science or data analysis, or a question about one of my projects, I would be glad to hear from you.", it: "Se hai una posizione per studenti in data science o analisi dei dati, o una domanda su uno dei miei progetti, scrivimi: mi farà piacere risponderti." },
    },
  },
  focusAreas: [
    {
      title: { en: "Machine Learning & AI", it: "Machine learning e AI" },
      description:
        { en: "Transformers, graph neural networks and LLMs, used where they beat a simpler model and are worth their cost.", it: "Transformer, reti neurali su grafi e LLM, usati dove battono un modello più semplice e valgono il loro costo." },
    },
    {
      title: { en: "Data Science", it: "Data science" },
      description:
        { en: "Customer segmentation and churn prediction on real transactions, validated over time and measured in expected value.", it: "Segmentazione dei clienti e previsione dell’abbandono su transazioni reali, con validazione nel tempo e risultati misurati in valore atteso." },
    },
    {
      title: { en: "Operations Research", it: "Ricerca operativa" },
      description:
        { en: "Optimisation and probability methods, studied in Italy and Spain, to choose the best use of limited resources.", it: "Metodi di ottimizzazione e probabilità, studiati in Italia e Spagna, per usare al meglio risorse limitate." },
    },
    {
      title: { en: "Data Analysis & Visualisation", it: "Analisi e visualizzazione dei dati" },
      description: { en: "Excel, SQL and Python to describe what the data says, and Power BI dashboards that make it clear to the people who decide.", it: "Excel, SQL e Python per descrivere cosa dicono i dati, e dashboard Power BI che lo rendono chiaro a chi decide." },
    },
  ],
  status: [
    { en: "Moving to Copenhagen to start the MSc in Business Analytics at DTU in February 2027.", it: "Mi trasferisco a Copenaghen per iniziare la magistrale in Business Analytics alla DTU a febbraio 2027." },
    { en: "Open to work: part-time job from February 2027.", it: "Disponibile per un lavoro part-time da febbraio 2027." },
  ],
};
