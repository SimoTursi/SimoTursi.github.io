# How to update the site

All text and data live in `/content`. To add something, edit one entry there. You never need to touch a component.

| I want to change | File |
|---|---|
| Name, bio, availability, email, links, section titles, focus areas | `content/profile.ts` |
| Projects | `content/projects.ts` |
| Education, experience, extras | `content/background.ts` |
| International journey, one entry per city | `content/journey.ts` |
| Skills | `content/skills.ts` |
| The CV | replace `public/documents/Simone_Tursi_CV.pdf` (no phone number, same file name) |

Check the result with `npm run dev`, then `npm run build`. If something is wrong, the build stops and names the file and the field.

House style: no long dashes. Write "Aug to Nov 2026". The build checks this too.

## Add a project

Append an object to the list in `content/projects.ts`. The carousel, the counter, the page `/projects/<slug>/` and the sitemap update on their own.

```ts
{
  slug: "my-new-project",            // the page address: lowercase, numbers, hyphens
  title: "My New Project",
  tags: ["SQL", "Dashboards"],
  summary: "One or two sentences.",
  role: "Personal project",
  date: "Mar 2027",
  stack: ["SQL", "Power BI"],
  problem: ["What question did it answer?"],
  approach: ["First step.", "Second step."],

  // Everything below is optional. Leave a field out and its block disappears.
  results: ["What came out of it."],
  learned: ["What I would do again."],
  repo: "https://github.com/SimoTursi/my-new-project",
  demoUrl: "https://example.com",
  metrics: [{ value: "12k", label: "rows analysed" }],
  pipeline: ["Collect", "Clean", "Model", "Report"],
},
```

- `order: 1` puts a project first. Projects without `order` follow, as they appear in the file.
- `featured: true` shows it in the featured section. Use it on one project only: the first one wins.
- `findings` (questions and answers), `table` (a results table) and `limits` add detail to the case study. Copy the format from the thesis project.
- `badge`, `scope` and `contributions` add detail to the featured section.

### Add a chart

```ts
charts: [
  {
    kind: "bars",
    title: "Accuracy by model",
    axisLabel: "Accuracy",
    max: 1,
    ticks: [0, 0.5, 1],
    rows: [
      { label: "My model", value: 0.81, highlight: true },
      { label: "Baseline", value: 0.7 },
    ],
    caption: "Test set, 2,000 rows.",
  },
],
```

Use `from` and `to` instead of `value` to draw a range. For two bars per row, copy the `kind: "paired"` example in the churn project. Values are shown in percent: set `unit: ""` and `decimals` for anything else.

### Add images

1. Resize them to about 1600 px wide, WebP or JPG.
2. Put them in `public/images/projects/<slug>/`.
3. List them in the project:

```ts
images: [
  {
    src: "/images/projects/my-new-project/dashboard.webp",
    alt: "What the image shows, for people who cannot see it",
    width: 1600,
    height: 900,
    caption: "Optional caption.",
    section: "approach",             // optional: "problem", "approach" or "results" (default)
  },
],
cover: { from: "images", index: 0 },  // optional: what the carousel shows
```

## Add a job

Append to `experience` in `content/background.ts`. The newest `start` is shown first.

```ts
{
  start: "2027-03",                  // YYYY-MM, used only for sorting
  dates: "From Mar 2027",            // what people read
  organisation: "Company",
  role: "Student Data Analyst",
  place: "Copenhagen, Denmark",
  tag: "Part-time",                  // optional
  description: "What I do there.",
},
```

## Add a degree

Append to `education` in the same file.

```ts
{
  start: "2027-02",
  dates: "Feb 2027 to Jan 2029",
  school: "University",
  degree: "MSc in Something",
  place: "City, Country",
  details: ["Optional line."],       // optional
  coursework: [{ name: "Course name", grade: "30/30" }],  // optional, grade too
  moreCoursework: [{ name: "Another course", grade: "29/30" }],  // optional: behind "See all coursework"
},
```

## Add a city to the international journey

Append to `stops` in `content/journey.ts`, copying an existing entry. The photo is optional: 960 x 640, WebP, in `public/images/journey/`. The current ones are tinted from navy `#16283a` through `#7c93a8` to off-white `#f6f5f1`.

Photo sources, all free to use without attribution (CC0 or public domain), from Wikimedia Commons:

| City | Photo | Author |
|---|---|---|
| Rende | [Unical, Ponte Pietro Bucci, south end](https://commons.wikimedia.org/wiki/File:Unical_Ponte_Pietro_Bucci_South_End.jpg) | WolfgangFaber |
| Lisbon | [Lisbon suspension bridge, sunset](https://commons.wikimedia.org/wiki/File:Lisbon_suspension_bridge_sunset._(Unsplash).jpg) | Simon Couball |
| Valencia | [White architecture next to sky](https://commons.wikimedia.org/wiki/File:White_architecture_next_to_sky_(Unsplash).jpg) | Max Rentmeester |
| Melbourne | [University of Melbourne, autumn](https://commons.wikimedia.org/wiki/File:University_of_Melbourne_autumn_(Unsplash).jpg) | Fabian Mardi |
| Copenhagen | [Inside the Round Tower](https://commons.wikimedia.org/wiki/File:Inside_Helix_Rundet%C3%A5rn_Copenhagen_Denmark.jpg) | Jebulon |

## Add a skill

Add a word to `items` in `content/skills.ts`, or append a new group:

```ts
{ title: "Cloud", items: ["Azure"] },
```

The star map places new skills and draws the lines by itself: skills of the same group are joined together. A group with `plain: true` (like Languages) is a simple line under the map.

## Hide a section

In `content/profile.ts`, set it to `false` under `show`. Its menu link disappears too.

## The preview image for links

`public/images/og.png` (1200 x 630) appears when the site is shared, for example on LinkedIn. It is a picture, so replace it if the name or tagline changes.
