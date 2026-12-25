import type { Localised } from "@/lib/i18n";
import type { ProjectInput } from "./types";

export const projects: Localised<ProjectInput>[] = [
  {
    slug: "cross-lingual-entity-alignment",
    title: "Dangling-Aware Cross-Lingual Entity Alignment",
    featured: true,
    order: 1,
    tags: ["NLP", { en: "Graph Neural Networks", it: "Reti neurali su grafi" }, "LLMs"],
    badge: { en: "Bachelor’s thesis · University of Melbourne", it: "Tesi di laurea · University of Melbourne" },
    summary:
      { en: "Matching the entities of two knowledge graphs written in different languages, and recognising the ones that have no counterpart.", it: "Abbinare le entità di due knowledge graph scritti in lingue diverse e riconoscere quelle che non hanno una corrispondenza." },
    role: { en: "Visiting Research Student, Erasmus+", it: "Studente ricercatore in visita, Erasmus+" },
    date: { en: "Aug to Nov 2026", it: "Da ago a nov 2026" },
    stack: ["Python", "PyTorch", "Hugging Face", "Slurm"],
    metrics: [
      { value: { en: "9 of 9", it: "9 su 9" }, label: { en: "datasets where it beats all 6 baselines", it: "dataset in cui batte tutte e 6 le baseline" } },
      { value: { en: "0.80 to 0.99", it: "0,80 - 0,99" }, label: { en: "F1 across the datasets", it: "F1 sui diversi dataset" } },
      { value: { en: "+0.20", it: "+0,20" }, label: { en: "largest F1 gain from the router and LLM", it: "massimo guadagno di F1 grazie a router e LLM" } },
      { value: "9", label: { en: "benchmark datasets published", it: "dataset di benchmark pubblicati" } },
    ],
    scope: [
      { en: "Data: 9 datasets with names and labelled unmatched entities", it: "Dati: 9 dataset con i nomi e le entità senza corrispondenza etichettate" },
      { en: "Method: names, graph structure and a routed LLM", it: "Metodo: nomi, struttura del grafo e un LLM usato solo quando serve" },
      { en: "Evaluation: 6 baselines, same folds, candidates and metric", it: "Valutazione: 6 baseline, stessi fold, candidati e metrica" },
      { en: "Three questions: unmatched share, language pair, reference", it: "Tre domande: quota senza corrispondenza, coppia di lingue, riferimento" },
    ],
    contributions: [
      { en: "Built 8 datasets from DBpedia, including the first English-Italian one with labelled unmatched entities, plus a twin of the DBP2.0 Chinese-English dataset that keeps the names.", it: "Ho costruito 8 dataset da DBpedia, tra cui il primo inglese-italiano con entità senza corrispondenza etichettate, più un gemello del dataset cinese-inglese di DBP2.0 che conserva i nomi." },
      { en: "Fused a name model and a graph model, two existing methods that I extended to handle entities without a counterpart.", it: "Ho fuso un modello sui nomi e uno sul grafo, due metodi esistenti che ho esteso per gestire le entità senza corrispondenza." },
      { en: "Designed a router that sends only the answers likely to be wrong to a local LLM, which can also reply NONE.", it: "Ho progettato un router che invia a un LLM locale solo le risposte probabilmente sbagliate. L’LLM può anche rispondere NONE (nessuna)." },
      { en: "Compared the pipeline with 6 baselines, including the two DBP2.0 models, under the same conditions.", it: "Ho confrontato la pipeline con 6 baseline, compresi i due modelli di DBP2.0, nelle stesse condizioni." },
    ],
    pipeline: [{ en: "Two models", it: "Due modelli" }, { en: "Fusion", it: "Fusione" }, "Router", { en: "Local LLM", it: "LLM locale" }, { en: "One-to-one", it: "Uno a uno" }],
    problem: [
      { en: "Knowledge graphs in different languages often describe the same people, places and works. Entity alignment finds those pairs, so the graphs can be connected.", it: "Knowledge graph in lingue diverse descrivono spesso le stesse persone, gli stessi luoghi e le stesse opere. L’allineamento di entità trova queste coppie, così i grafi si possono collegare." },
      { en: "In real data, many entities have no counterpart in the other graph: they are called dangling. A useful system has to match the right pairs and also say when there is no match. Both kinds of mistake count as errors in the evaluation.", it: "Nei dati reali molte entità non hanno una corrispondenza nell’altro grafo: si chiamano dangling. Un sistema utile deve abbinare le coppie giuste e anche dire quando la corrispondenza non c’è. Nella valutazione entrambi i tipi di sbaglio contano come errori." },
    ],
    approach: [
      { en: "Two models read the graphs: a multilingual transformer compares entity names (ContrastEA) and a relational graph neural network compares the structure around them (SE-GNN). Both were designed by other authors. I extended their loss with the Background Ranking term of DBP2.0.", it: "Due modelli leggono i grafi: un transformer multilingue confronta i nomi delle entità (ContrastEA) e una rete neurale relazionale su grafi confronta la struttura che le circonda (SE-GNN). Entrambi sono stati ideati da altri autori. Io ho esteso la loro funzione di perdita con il termine Background Ranking di DBP2.0." },
      { en: "They fail on different entities, so a fusion step combines them. Four ways to fuse and four detectors are compared on validation data, fold by fold. The result is a shortlist of 25 candidates and a decision to accept or reject.", it: "Sbagliano su entità diverse, quindi una fase di fusione li combina. Quattro modi di fondere e quattro rilevatori vengono confrontati sui dati di validazione, fold per fold. Il risultato è una lista di 25 candidati e la decisione di accettare o rifiutare." },
      { en: "Two logistic-regression routers, one for accepted and one for rejected answers, estimate which ones are wrong. Only those go to the LLM.", it: "Due router basati su regressione logistica, uno per le risposte accettate e uno per quelle rifiutate, stimano quali sono sbagliate. Solo quelle passano all’LLM." },
      { en: "A local open-weight LLM with about 4 billion parameters picks one of the 25 candidates or NONE. It returns a probability for each option, so there is no text to interpret.", it: "Un LLM locale open-weight con circa 4 miliardi di parametri sceglie uno dei 25 candidati oppure NONE (nessuno). Restituisce una probabilità per ogni opzione, quindi non c’è testo da interpretare." },
      { en: "A final one-to-one step makes sure that no target is used twice.", it: "Una fase finale uno a uno garantisce che nessuna entità di destinazione sia usata due volte." },
    ],
    results: [
      { en: "The pipeline is the best method on all nine datasets, with an F1 of 0.80 to 0.99 (0.955 on English-Italian). The DBP2.0 models stay between 0.08 and 0.42.", it: "La pipeline è il metodo migliore su tutti e nove i dataset, con un F1 da 0,80 a 0,99 (0,955 su inglese-italiano). I modelli di DBP2.0 restano tra 0,08 e 0,42." },
      { en: "Every stage adds something: the fusion beats both single models, and the LLM improves the fusion.", it: "Ogni fase aggiunge qualcosa: la fusione batte entrambi i modelli singoli e l’LLM migliora la fusione." },
      { en: "The LLM helps most where the fusion is weakest: from 0.691 to 0.891 on Chinese-English, from 0.618 to 0.801 on the hardest English-Japanese dataset, and only from 0.981 to 0.990 where the fusion was already strong.", it: "L’LLM aiuta di più dove la fusione è più debole: da 0,691 a 0,891 su cinese-inglese, da 0,618 a 0,801 sul dataset inglese-giapponese più difficile, e solo da 0,981 a 0,990 dove la fusione era già forte." },
    ],
    findings: [
      {
        topic: { en: "Unmatched share", it: "Quota senza corrispondenza" },
        question: { en: "What happens when more entities have no match?", it: "Cosa succede quando più entità non hanno corrispondenza?" },
        answer:
          { en: "Models based on structure collapse. From 10% to 70% unmatched entities, MTransE falls from 0.384 to 0.090, the pipeline only from 0.990 to 0.935. The price is more LLM calls: from 816 to 15,540 per fold.", it: "I modelli basati sulla struttura crollano. Passando dal 10% al 70% di entità senza corrispondenza, MTransE scende da 0,384 a 0,090, la pipeline solo da 0,990 a 0,935. Il prezzo è un numero maggiore di chiamate all’LLM: da 816 a 15.540 per fold." },
      },
      {
        topic: { en: "Language pair", it: "Coppia di lingue" },
        question: { en: "What happens when the languages change?", it: "Cosa succede quando cambiano le lingue?" },
        answer:
          { en: "Names set the level of difficulty: the name model goes from 0.946 on English-French to 0.638 on English-Japanese. Where names fail, structure compensates, and the pipeline still reaches 0.913.", it: "I nomi determinano la difficoltà: il modello sui nomi passa da 0,946 su inglese-francese a 0,638 su inglese-giapponese. Dove i nomi non bastano compensa la struttura, e la pipeline raggiunge comunque 0,913." },
      },
      {
        topic: { en: "Reference", it: "Riferimento" },
        question: { en: "How does it compare with DBP2.0?", it: "Come si confronta con DBP2.0?" },
        answer:
          { en: "The official dataset hides the names, so I built a twin that keeps them. The reference models score similarly on both. On the twin the pipeline reaches 0.891, against 0.230 to 0.378 for the structural models on the official data.", it: "Il dataset ufficiale nasconde i nomi, quindi ne ho costruito un gemello che li conserva. I modelli di riferimento ottengono punteggi simili su entrambi. Sul gemello la pipeline raggiunge 0,891, contro valori da 0,230 a 0,378 dei modelli strutturali sui dati ufficiali." },
      },
    ],
    table: {
      title: { en: "Alignment F1 on the nine datasets", it: "F1 di allineamento sui nove dataset" },
      columns: [{ en: "Method", it: "Metodo" }, "EN-IT sym30", "EN-FR sym30", "EN-JA sym30", "EN-FR dbp2", "EN-JA dbp2", "EN-FR sym10", "EN-FR sym50", "EN-FR sym70", { en: "ZH-EN twin", it: "ZH-EN gemello" }],
      rows: [
        { cells: ["LaBSE", "0.799", "0.897", "0.563", "0.832", "0.390", "0.884", "0.851", "0.711", "0.394"] },
        { cells: ["MTransE (MR)", "0.369", "0.311", "0.317", "0.196", "0.096", "0.384", "0.202", "0.090", "0.270"] },
        { cells: ["MTransE (MR), CSLS", "0.390", "0.335", "0.332", "0.207", "0.102", "0.421", "0.212", "0.094", "0.291"] },
        { cells: ["AliNet (BR)", "0.325", "0.279", "0.293", "0.177", "0.094", "0.393", "0.175", "0.081", "0.237"] },
        { cells: ["ContrastEA", "0.854", "0.946", "0.638", "0.875", "0.442", "0.944", "0.894", "0.757", "0.450"] },
        { cells: ["SE-GNN", "0.764", "0.784", "0.677", "0.692", "0.403", "0.771", "0.679", "0.519", "0.462"] },
        { cells: ["Pipeline", "0.955", "0.980", "0.913", "0.964", "0.801", "0.990", "0.961", "0.935", "0.891"], highlight: true },
      ],
      caption:
        { en: "Mean over 5 folds. The number after sym is the percentage of entities on each side without a match. The dbp2 datasets use the shares of the official DBP2.0.", it: "Media su 5 fold. Il numero dopo sym è la percentuale di entità senza corrispondenza su ciascun lato. I dataset dbp2 usano le quote del DBP2.0 ufficiale." },
    },
    limits: [
      { en: "The unmatched entities are synthetic, as in DBP2.0. The next step is a benchmark with real ones.", it: "Le entità senza corrispondenza sono sintetiche, come in DBP2.0. Il prossimo passo è un benchmark con entità reali." },
      { en: "The LLM sees 25 candidates. A longer shortlist, in two rounds of 25, could recover more matches.", it: "L’LLM vede 25 candidati. Una lista più lunga, in due turni da 25, potrebbe recuperare altre corrispondenze." },
      { en: "The LLM is small, about 4 billion parameters. A larger model is worth testing.", it: "L’LLM è piccolo, circa 4 miliardi di parametri. Vale la pena provare un modello più grande." },
    ],
    learned: [
      { en: "Two models that fail in different ways are worth more together than either one alone.", it: "Due modelli che sbagliano in modi diversi valgono più insieme che da soli." },
      { en: "A small, simple model can decide when a large one is worth calling.", it: "Un modello piccolo e semplice può decidere quando vale la pena chiamarne uno grande." },
    ],
    charts: [
      {
        kind: "paired",
        title: { en: "F1 score by language pair", it: "F1 per coppia di lingue" },
        axisLabel: { en: "Alignment F1", it: "F1 di allineamento" },
        max: 1,
        ticks: [0, 0.25, 0.5, 0.75, 1],
        unit: "",
        decimals: 3,
        series: [{ en: "Best baseline", it: "Migliore baseline" }, "Pipeline"],
        rows: [
          { label: { en: "English-French", it: "Inglese-francese" }, values: [0.946, 0.98] },
          { label: { en: "English-Italian", it: "Inglese-italiano" }, values: [0.854, 0.955] },
          { label: { en: "English-Japanese", it: "Inglese-giapponese" }, values: [0.677, 0.913] },
          { label: { en: "Chinese-English", it: "Cinese-inglese" }, values: [0.462, 0.891] },
        ],
        caption: { en: "One dataset per language pair, against the best of the 6 baselines. The pipeline leads on all nine datasets.", it: "Un dataset per coppia di lingue, contro la migliore delle 6 baseline. La pipeline è prima su tutti e nove i dataset." },
      },
    ],
    images: [
      {
        section: "problem",
        src: "/images/projects/cross-lingual-entity-alignment/dangling-entities.webp",
        alt: { en: "Two pairs of English and Italian entity lists. On the left every entity has a match. On the right two entities, A Rush of Blood to the Head and Roma, have none, and a system that must always answer links the first one to the wrong album", it: "Due coppie di liste di entità in inglese e italiano. A sinistra ogni entità ha una corrispondenza. A destra due entità, A Rush of Blood to the Head e Roma, non ce l’hanno, e un sistema obbligato a rispondere sempre collega la prima all’album sbagliato" },
        width: 1800,
        height: 864,
        caption: { en: "Classic benchmarks assume that every entity has a match. In real graphs some do not, and forcing an answer creates errors.", it: "I benchmark classici presumono che ogni entità abbia una corrispondenza. Nei grafi reali alcune non ce l’hanno, e forzare una risposta crea errori." },
      },
      {
        section: "approach",
        src: "/images/projects/cross-lingual-entity-alignment/pipeline.webp",
        alt: { en: "Diagram of the pipeline: ContrastEA reads names and SE-GNN reads the graph, a fusion step ranks candidates and detects entities without a match, two routers send uncertain answers to a local LLM, and a one-to-one step produces the final alignment", it: "Schema della pipeline: ContrastEA legge i nomi e SE-GNN legge il grafo, una fase di fusione ordina i candidati e rileva le entità senza corrispondenza, due router inviano le risposte incerte a un LLM locale e una fase uno a uno produce l’allineamento finale" },
        width: 2800,
        height: 941,
        caption: { en: "The full pipeline, from the two graphs to the final alignment.", it: "La pipeline completa, dai due grafi all’allineamento finale." },
      },
      {
        src: "/images/projects/cross-lingual-entity-alignment/f1-by-stage.webp",
        alt: { en: "Dot plot of F1 on the nine datasets. On every dataset the fusion beats the best single model, and the final pipeline beats the fusion. The largest gains are on English-Japanese and Chinese-English", it: "Grafico a punti dell’F1 sui nove dataset. Su ogni dataset la fusione batte il miglior modello singolo e la pipeline finale batte la fusione. I guadagni maggiori sono su inglese-giapponese e cinese-inglese" },
        width: 1800,
        height: 1137,
        caption: { en: "F1 at each stage on the nine datasets. The LLM helps most where the fusion is weakest. The oracle is the upper limit for this setup, and sym30 means that 30% of entities on each side have no match.", it: "F1 a ogni fase sui nove dataset. L’LLM aiuta di più dove la fusione è più debole. L’oracolo (oracle) è il limite superiore per questa configurazione, e sym30 indica che il 30% delle entità su ciascun lato non ha corrispondenza." },
      },
      {
        src: "/images/projects/cross-lingual-entity-alignment/dangling-share.webp",
        alt: { en: "Line chart of F1 on English-French as the share of entities without a match grows from 10 to 70 percent. The pipeline falls from 0.990 to 0.935, while MTransE falls from 0.384 to 0.090. A bar chart below shows LLM calls per fold growing from 816 to 15,540", it: "Grafico a linee dell’F1 su inglese-francese al crescere della quota di entità senza corrispondenza, dal 10 al 70 per cento. La pipeline scende da 0,990 a 0,935, mentre MTransE scende da 0,384 a 0,090. Sotto, un grafico a barre mostra le chiamate all’LLM per fold, che crescono da 816 a 15.540" },
        width: 1800,
        height: 1174,
        caption: { en: "English-French, with 10% to 70% of entities without a match. The pipeline stays above 0.93, at the price of more LLM calls.", it: "Inglese-francese, con una quota di entità senza corrispondenza dal 10% al 70%. La pipeline resta sopra 0,93, al prezzo di più chiamate all’LLM." },
      },
      {
        src: "/images/projects/cross-lingual-entity-alignment/language-pair.webp",
        alt: { en: "Bar chart of F1 for seven methods on English-French, English-Italian and English-Japanese. The pipeline is the highest on each pair, with 0.980, 0.955 and 0.913. The name models drop the most on English-Japanese", it: "Grafico a barre dell’F1 di sette metodi su inglese-francese, inglese-italiano e inglese-giapponese. La pipeline è la più alta su ogni coppia, con 0,980, 0,955 e 0,913. I modelli sui nomi calano di più su inglese-giapponese" },
        width: 1800,
        height: 1239,
        caption: { en: "Three language pairs, each with 30% of entities without a match. Where names help less, the fusion makes up for it.", it: "Tre coppie di lingue, ciascuna con il 30% di entità senza corrispondenza. Dove i nomi aiutano meno, compensa la fusione." },
      },
      {
        src: "/images/projects/cross-lingual-entity-alignment/reference-check.webp",
        alt: { en: "Bar chart comparing three structural models on the official Chinese-English dataset and on its twin. The scores are close and in the same order, and close to those in the DBP2.0 paper", it: "Grafico a barre che confronta tre modelli strutturali sul dataset cinese-inglese ufficiale e sul suo gemello. I punteggi sono vicini e nello stesso ordine, e vicini a quelli dell’articolo di DBP2.0" },
        width: 1800,
        height: 1137,
        caption: { en: "Checking the twin: the reference models score similarly on the official data and on the twin, which makes the comparison fair.", it: "Verifica del gemello: i modelli di riferimento ottengono punteggi simili sui dati ufficiali e sul gemello, e questo rende equo il confronto." },
      },
    ],
    cover: { from: "images", index: 1 },
    repo: "https://github.com/SimoTursi/Dangling-Aware-Cross-Lingual-Entity-Alignment",
  },
  {
    slug: "retail-churn-segmentation",
    title: { en: "Retail Customer Churn and Segmentation", it: "Abbandono e segmentazione dei clienti nel retail" },
    order: 2,
    tags: [{ en: "Customer Analytics", it: "Analisi dei clienti" }, "Machine Learning", "BI"],
    summary:
      { en: "Two years of transactions from a UK online retailer, used to decide which customers should get a retention offer and what return to expect.", it: "Due anni di transazioni di un negozio online del Regno Unito, usati per decidere a quali clienti fare un’offerta di fidelizzazione e quale ritorno aspettarsi." },
    role: { en: "Personal project", it: "Progetto personale" },
    date: "2026",
    stack: ["Python", "SQL", "Power BI", "scikit-learn"],
    metrics: [
      { value: { en: "1.07M", it: "1,07 mln" }, label: { en: "transactions analysed", it: "transazioni analizzate" } },
      { value: "4", label: { en: "stable customer segments", it: "segmenti di clienti stabili" } },
      { value: { en: "0.78", it: "0,78" }, label: { en: "ROC-AUC of the churn model", it: "ROC-AUC del modello di abbandono" } },
      { value: { en: "£8,441", it: "8.441 £" }, label: { en: "expected net return", it: "ritorno netto atteso" } },
    ],
    pipeline: [{ en: "Clean data", it: "Dati puliti" }, { en: "Segments", it: "Segmenti" }, { en: "Churn model", it: "Modello di abbandono" }, { en: "Expected value", it: "Valore atteso" }, "Dashboard"],
    problem: [
      { en: "A CRM team has a limited budget for retention offers. Which customers should get one, which offer, and what return can the team expect?", it: "Un team CRM ha un budget limitato per le offerte di fidelizzazione. A quali clienti farle, quale offerta scegliere e quale ritorno aspettarsi?" },
      { en: "Nobody cancels a subscription in retail, so churn has to be defined first. 90% of repeat purchases happen within 148 days, so a customer counts as churned after 150 days without buying.", it: "Nel retail nessuno disdice un abbonamento, quindi bisogna prima definire l’abbandono. Il 90% dei riacquisti avviene entro 148 giorni, quindi un cliente si considera perso dopo 150 giorni senza acquisti." },
    ],
    approach: [
      { en: "Cleaned 1.07M transactions into 770k sales by removing duplicates, returns, cancelled orders and non-product codes.", it: "Ho ripulito 1,07 milioni di transazioni, ottenendo 770 mila vendite, eliminando duplicati, resi, ordini annullati e codici che non sono prodotti." },
      { en: "Grouped customers with K-means on recency, frequency and spend. Four groups stayed stable on random subsamples (ARI 0.98).", it: "Ho raggruppato i clienti con K-means in base a recenza, frequenza e spesa. Quattro gruppi sono rimasti stabili su sottocampioni casuali (ARI 0,98)." },
      { en: "Compared a recency rule, logistic regression and XGBoost with a split by time, so the model never sees the future.", it: "Ho confrontato una regola sulla recenza, la regressione logistica e XGBoost con una divisione temporale dei dati, così il modello non vede mai il futuro." },
      { en: "Combined churn probability, customer value, margin and offer cost into one expected value per customer, and chose the best offer or none.", it: "Ho combinato probabilità di abbandono, valore del cliente, margine e costo dell’offerta in un unico valore atteso per cliente, scegliendo l’offerta migliore o nessuna." },
      { en: "Rebuilt the pipeline in 6 SQL queries checked against pandas, and delivered a Power BI dashboard with a campaign simulator.", it: "Ho ricostruito la pipeline in 6 query SQL verificate con pandas e realizzato una dashboard Power BI con un simulatore di campagna." },
    ],
    results: [
      { en: "Logistic regression reached a ROC-AUC of 0.78, against 0.73 for the recency rule. XGBoost did not beat it, so the simpler model was kept.", it: "La regressione logistica ha raggiunto un ROC-AUC di 0,78, contro 0,73 della regola sulla recenza. XGBoost non l’ha superata, quindi ho tenuto il modello più semplice." },
      { en: "1,054 of 4,250 active customers are worth contacting, at a cost of £12,460 and with an expected net return of £8,441.", it: "Conviene contattare 1.054 dei 4.250 clienti attivi, con un costo di 12.460 £ e un ritorno netto atteso di 8.441 £." },
      { en: "The return depends on assumptions that are not in the data: a 30% margin and a strong offer that wins back 20% of likely churners. If the true rate is 10%, the full campaign would lose about £2,000.", it: "Il ritorno dipende da ipotesi che non sono nei dati: un margine del 30% e un’offerta forte che recupera il 20% dei clienti a rischio. Se il tasso reale fosse del 10%, l’intera campagna perderebbe circa 2.000 £." },
    ],
    learned: [
      { en: "Targeting value beats targeting risk: many likely churners spend too little to cover the cost of an offer.", it: "Puntare sul valore funziona meglio che puntare sul rischio: molti clienti a rischio spendono troppo poco per coprire il costo di un’offerta." },
      { en: "A complex model has to earn its place against a simple rule.", it: "Un modello complesso deve guadagnarsi il posto rispetto a una regola semplice." },
      { en: "When a result rests on an assumption, start small, keep a control group and measure.", it: "Quando un risultato si basa su un’ipotesi, conviene partire in piccolo, tenere un gruppo di controllo e misurare." },
    ],
    charts: [
      {
        kind: "paired",
        title: { en: "Share of customers and revenue by segment", it: "Quota di clienti e ricavi per segmento" },
        axisLabel: { en: "Share of total (%)", it: "Quota sul totale (%)" },
        max: 80,
        ticks: [0, 20, 40, 60, 80],
        series: [{ en: "Customers", it: "Clienti" }, { en: "Revenue", it: "Ricavi" }],
        rows: [
          { label: { en: "Best customers", it: "Clienti migliori" }, values: [20, 74] },
          { label: { en: "Slipping", it: "In calo" }, values: [25, 16] },
          { label: { en: "Recent, occasional", it: "Recenti, occasionali" }, values: [22, 6] },
          { label: { en: "Lost", it: "Persi" }, values: [34, 4] },
        ],
        caption: { en: "One customer in five brings in about three quarters of revenue. Shares are rounded.", it: "Un cliente su cinque genera circa tre quarti dei ricavi. Le quote sono arrotondate." },
      },
      {
        kind: "bars",
        title: { en: "Churn model against a simple rule", it: "Modello di abbandono contro una regola semplice" },
        axisLabel: "ROC-AUC",
        max: 1,
        ticks: [0, 0.25, 0.5, 0.75, 1],
        rows: [
          { label: { en: "Logistic regression", it: "Regressione logistica" }, value: 0.78, highlight: true },
          { label: { en: "Recency rule", it: "Regola sulla recenza" }, value: 0.73 },
        ],
        caption: { en: "Test period: July 2011, 4,309 customers. A random guess scores 0.50.", it: "Periodo di test: luglio 2011, 4.309 clienti. Una scelta casuale ottiene 0,50." },
      },
    ],
    images: [
      {
        src: "/images/projects/retail-churn-segmentation/retention-campaign.webp",
        alt: { en: "Power BI page with a retention campaign simulator: dropdowns for recovery rate and offer costs, campaign totals and a list of customers with the recommended action", it: "Pagina Power BI con un simulatore di campagna di fidelizzazione: menu per tasso di recupero e costi delle offerte, totali della campagna ed elenco dei clienti con l’azione consigliata" },
        width: 1601,
        height: 900,
        caption: { en: "Campaign simulator: change the assumptions and the target list updates.", it: "Simulatore di campagna: cambiando le ipotesi, l’elenco dei clienti si aggiorna." },
      },
      {
        src: "/images/projects/retail-churn-segmentation/overview.webp",
        alt: { en: "Overview page of the Power BI dashboard for the retail business", it: "Pagina di panoramica della dashboard Power BI per l’attività di retail" },
        width: 1601,
        height: 900,
        caption: { en: "Overview page of the dashboard.", it: "Pagina di panoramica della dashboard." },
      },
      {
        src: "/images/projects/retail-churn-segmentation/segments.webp",
        alt: { en: "Segments page of the Power BI dashboard, comparing the four customer groups", it: "Pagina dei segmenti della dashboard Power BI, con il confronto tra i quattro gruppi di clienti" },
        width: 1601,
        height: 900,
        caption: { en: "Segments page: the four customer groups compared.", it: "Pagina dei segmenti: i quattro gruppi di clienti a confronto." },
      },
      {
        src: "/images/projects/retail-churn-segmentation/churn-risk.webp",
        alt: { en: "Churn risk page of the Power BI dashboard, showing customers by predicted churn probability", it: "Pagina del rischio di abbandono della dashboard Power BI, con i clienti per probabilità di abbandono prevista" },
        width: 1601,
        height: 900,
        caption: { en: "Churn risk page: predicted risk across the customer base.", it: "Pagina del rischio di abbandono: rischio previsto su tutta la clientela." },
      },
    ],
    cover: { from: "images", index: 1 },
    repo: "https://github.com/SimoTursi/retail-churn-segmentation",
  },
];
