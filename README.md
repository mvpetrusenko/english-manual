# English Manual — Learning Platform

A structured learning platform for English lessons at A1, A2, B1, and B2 levels. Each level has 4 lessons; each lesson has 7 sections with pagination and a modern layout. The lesson list in the sidebar shows about 3 lessons at a time and scrolls to reveal the rest.

## Project structure

```
english-manual/
├── index.html          # App shell (header, sidebar, content area)
├── css/
│   └── styles.css      # Layout, themes, level styles
├── js/
│   └── app.js          # Level/lesson switching, section rendering, theme, pagination
├── data/
│   └── lessons.js      # Lesson content for all levels (16 lessons: 4 per level)
└── README.md
```

## Levels and lessons

| Level | Lessons |
|-------|---------|
| **A1** | 1. About me · 2. Daily routine · 3. Family · 4. At home |
| **A2** | 1. Shopping · 2. Past simple · 3. Travel · 4. Food and drink |
| **B1** | 1. Work life · 2. Opinions · 3. Media · 4. Health and lifestyle |
| **B2** | 1. Formal writing · 2. Debates · 3. Culture · 4. Academic writing |

Each lesson includes: **Read & Answer**, **Speaking**, **Listen & Do**, **Grammar Rule**, **Grammar Exercises**, **Writing**, **Homework**.

## How to run

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
```

Then open the URL shown (e.g. http://localhost:3000).

## Features

- **Level labels** — A1, A2, B1, B2 in the header; switch level to load that level’s 3 lessons
- **Pagination** — Previous/Next and section counter (1–7); sidebar to jump to any section
- **Theme** — Light/dark theme with persistence (localStorage)
- **Level persistence** — Last selected level is remembered
- **Responsive layout** — Works on desktop and smaller screens
