// All site content lives here. Edit text and links in this file only.

export const person = {
  name: "Evans Poulakis",
  role: "Java Software Engineer",
  city: "Athens, Greece",
  email: "evanspoulaki@gmail.com",
  github: "https://github.com/evans-p",
  linkedin: "https://www.linkedin.com/in/evans-poulakis",
  languages: ["Greek", "English", "French"],
};

export const projects = [
  {
    id: "momento",
    title: "Momento",
    kind: "Web application",
    when: "Mar 2025 – present",
    summary:
      "A social media app built as Spring Boot microservices (users, posts, notifications, media CDN) communicating over Kafka, with a Grafana observability stack.",
    stack: ["Java", "Spring Boot", "Apache Kafka", "Avro", "PostgreSQL", "Redis", "Docker", "Prometheus", "Grafana"],
    links: [{ text: "Code on GitHub", url: "https://github.com/evans-p/momento" }],
  },
  {
    id: "pkmn-engine",
    title: "pkmn-engine",
    kind: "Library",
    when: "Feb 2025 – present",
    summary:
      "A Pokémon game data engine, still in progress: a core domain model plus a web scraper that builds its Pokédex dataset.",
    stack: ["Java", "Maven multi-module", "JSON", "Web scraping"],
    links: [{ text: "Code on GitHub", url: "https://github.com/evans-p/pkmn-engine" }],
  },
  {
    id: "java-templates",
    color: "#4f7a5f",
    title: "Java templates",
    kind: "Reference projects",
    when: "Nov 2024 – Feb 2025",
    summary:
      "Hands-on template projects for Kafka producers and consumers, Spring Security, Java concurrency and the java.time API.",
    stack: ["Java", "Spring Boot", "Spring Security", "Apache Kafka"],
    links: [{ text: "Repositories on GitHub", url: "https://github.com/evans-p?tab=repositories&q=template" }],
    parts: [
      { name: "Kafka", detail: "Producer and consumer templates" },
      { name: "Spring Security", detail: "Security template project" },
      { name: "Concurrency", detail: "Java concurrency templates" },
      { name: "java.time", detail: "Date and time API templates" },
    ],
  },
  {
    id: "todo",
    color: "#af853f",
    title: "Todo full stack app",
    kind: "Web application",
    when: "Nov 2023 – Oct 2024",
    summary:
      "A to-do app with Google Calendar integration: a Spring Boot REST backend secured with OAuth2 and a React + TypeScript frontend.",
    stack: ["Java", "Spring Boot", "REST", "OAuth2", "Docker", "React", "TypeScript", "Tailwind"],
    links: [{ text: "Backend code", url: "https://github.com/evans-p/todo-full-stack-app-backend" }],
    parts: [
      { name: "Frontend", detail: "React, TypeScript, Tailwind" },
      { name: "REST backend", detail: "Spring Boot, secured with OAuth2" },
      { name: "Calendar", detail: "Google Calendar integration" },
    ],
  },
  {
    id: "eshop",
    title: "Eshop design patterns",
    kind: "Backend",
    when: "4 months",
    summary: "A simple eshop business model that applies a number of Java design patterns.",
    stack: ["Java", "Hibernate", "PostgreSQL", "Design patterns"],
    links: [{ text: "Code on GitHub", url: "https://github.com/evans-p/eshop-design-patterns" }],
  },
  {
    id: "degracom",
    color: "#406ea4",
    title: "DeGraCom",
    kind: "Diploma thesis",
    when: "9 months",
    summary:
      "A model-driven system for designing web components without writing code. A React editor builds the model, and Acceleo templates on an EMF metamodel generate the JavaScript and CSS, served by a Spring Boot backend.",
    stack: ["Java", "Spring Boot", "EMF", "Acceleo", "Model-driven engineering", "React"],
    links: [
      { text: "Backend code", url: "https://github.com/evans-p/diploma-thesis-back-end" },
      { text: "Frontend code", url: "https://github.com/evans-p/diploma-thesis-front-end" },
    ],
    flow: true,
    parts: [
      { name: "Editor", detail: "React, builds the model" },
      { name: "Model", detail: "EMF metamodel" },
      { name: "Generator", detail: "Acceleo templates" },
      { name: "Output", detail: "JavaScript and CSS, served by Spring Boot" },
    ],
  },
  {
    id: "minigames",
    color: "#a85f4a",
    title: "Minigames",
    kind: "Website",
    when: "1 month",
    summary:
      "Interactive puzzle solvers: a maze generator (randomized DFS, recursive division) with an A* solver backed by a Fibonacci heap, and a sudoku solver.",
    stack: ["JavaScript", "React", "HTML", "CSS"],
    links: [{ text: "Code on GitHub", url: "https://github.com/evans-p/mini-games" }],
    parts: [
      { name: "Maze generator", detail: "Randomized DFS and recursive division" },
      { name: "Maze solver", detail: "A* backed by a Fibonacci heap" },
      { name: "Sudoku solver", detail: "Solves sudoku puzzles" },
    ],
  },
  {
    id: "football",
    title: "Football statistics",
    kind: "Database",
    when: "",
    summary: "A relational database design for storing football statistics.",
    stack: ["SQL"],
    links: [
      {
        text: "Design document",
        url: "https://drive.google.com/file/d/1pU6wvfW9omWWf5OZh3_gWty9Wf_sER1T/view?usp=share_link",
      },
    ],
  },
  {
    id: "portfolio",
    title: "This portfolio",
    kind: "Website",
    when: "",
    summary: "The site you are reading, built with React and Vite.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    links: [{ text: "Code on GitHub", url: "https://github.com/evans-p/portfolio" }],
  },
];

export const experience = {
  company: "Agile Actors",
  role: "Java Software Engineer",
  since: 2023,
  summary:
    "Building scalable enterprise applications with Java, Spring Boot and Apache Kafka in agile teams.",
};

export const education = {
  school: "Aristotle University of Thessaloniki",
  degree: "Electrical and Computer Engineering degree",
  grade: "Grade 7.27 out of 10",
  thesis: "degracom",
};

// Each skill names the projects (by title match in `stack`) or courses that show it.
export const skillGroups = [
  {
    name: "Backend",
    skills: [
      { name: "Java", match: ["Java"] },
      { name: "Spring Boot", match: ["Spring Boot"] },
      { name: "Spring Security / OAuth2", match: ["Spring Security", "OAuth2"] },
      { name: "Hibernate", match: ["Hibernate"] },
    ],
  },
  {
    name: "Messaging and data",
    skills: [
      { name: "Apache Kafka", match: ["Apache Kafka"] },
      { name: "PostgreSQL", match: ["PostgreSQL"] },
      { name: "Redis", match: ["Redis"] },
      { name: "SQL schema design", match: ["SQL"] },
    ],
  },
  {
    name: "Delivery and operations",
    skills: [
      { name: "Docker", match: ["Docker"] },
      { name: "Prometheus / Grafana", match: ["Prometheus", "Grafana"] },
      { name: "OpenShift / Kubernetes", match: [], course: "Practical OpenShift for Developers" },
      { name: "GitLab CI/CD", match: [], course: "GitLab CI" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", match: ["React"] },
      { name: "TypeScript", match: ["TypeScript"] },
    ],
  },
];

export const courses = [
  { year: 2026, by: "Udemy", title: "Apache Tomcat Server from Beginners to Advanced" },
  { year: 2026, by: "Udemy", title: "Practical OpenShift for Developers – OpenShift 4" },
  { year: 2025, by: "Udemy", title: "Apache Kafka Series – Learn Apache Kafka for Beginners v3" },
  { year: 2025, by: "Pluralsight", title: "Advanced Java 8 Concurrent Patterns" },
  { year: 2024, by: "Udemy", title: "GitLab CI – A Complete Hands-On for CI/CD Pipelines & DevOps" },
  { year: 2024, by: "Pluralsight", title: "Spring Framework 5: Using Spring Security OAuth2 Login" },
  { year: 2023, by: "Udemy", title: "Spring Boot 3, Spring 6 & Hibernate for Beginners" },
  { year: 2023, by: "Pluralsight", title: "SOLID Software Design Principles in Java 8" },
];

// Momento's wiring, taken from depends_on in the repository's docker-compose.yml.
export const momento = {
  nodes: {
    posts: { label: "posts", kind: "service", x: 300, y: 70 },
    notifications: { label: "notifications", kind: "service", x: 620, y: 70 },
    users: { label: "user-management", kind: "service", x: 150, y: 210 },
    cdn: { label: "cdn", kind: "service", x: 450, y: 210 },
    redis: { label: "Redis", kind: "store", x: 95, y: 360 },
    db: { label: "PostgreSQL", kind: "store", x: 300, y: 360 },
    kafka: { label: "Kafka + Schema Registry", kind: "store", x: 600, y: 360, w: 236 },
    prometheus: { label: "Prometheus", kind: "obs", x: 820, y: 90, w: 116 },
    tempo: { label: "Tempo", kind: "obs", x: 820, y: 190, w: 116 },
    loki: { label: "Loki", kind: "obs", x: 820, y: 290, w: 116 },
    grafana: { label: "Grafana", kind: "obs", x: 945, y: 190, w: 96 },
  },
  // Narrow screens show the same system as layers instead of a wide graph.
  lanes: [
    { name: "Services", ids: ["posts", "users", "notifications", "cdn"] },
    { name: "Messaging", ids: ["kafka"] },
    { name: "Data", ids: ["db", "redis"] },
    { name: "Monitoring", ids: ["prometheus", "tempo", "loki", "grafana"] },
  ],
  edges: [
    ["posts", "users"],
    ["posts", "cdn"],
    ["posts", "db"],
    ["cdn", "db"],
    ["users", "db"],
    ["users", "redis"],
    ["users", "kafka"],
    ["notifications", "kafka"],
    ["prometheus", "grafana"],
    ["tempo", "grafana"],
    ["loki", "grafana"],
  ],
};

// Freelance services. Each one lights up the part of Momento that shows it.
export const services = [
  {
    id: "apis",
    name: "APIs and services",
    line: "Spring Boot services and REST APIs, designed around your data and the systems they talk to.",
    proof: [{ text: "In Momento: four Spring Boot services; posts depends on user-management and cdn." }],
    nodes: ["posts", "users", "notifications", "cdn", "db", "redis"],
    edges: [
      ["posts", "users"],
      ["posts", "cdn"],
      ["posts", "db"],
      ["cdn", "db"],
      ["users", "db"],
      ["users", "redis"],
    ],
  },
  {
    id: "kafka",
    name: "Event-driven systems with Kafka",
    line: "Services that publish and react to events through Kafka, with schemas so messages stay compatible.",
    proof: [
      {
        text: "In Momento: user-management and notifications use Kafka, with Avro schemas in a Schema Registry.",
      },
    ],
    nodes: ["kafka", "users", "notifications"],
    edges: [
      ["users", "kafka"],
      ["notifications", "kafka"],
    ],
  },
  {
    id: "reviews",
    name: "Reviews and fixes",
    line: "A second pair of eyes on a Java backend you already run: architecture, performance and reliability.",
    proof: [
      { text: "Day job: enterprise Java systems at Agile Actors since 2023.", href: "#about" },
      { text: "In Momento: metrics, traces and logs in Prometheus, Tempo, Loki and Grafana." },
    ],
    nodes: ["grafana", "prometheus", "tempo", "loki"],
    edges: [
      ["prometheus", "grafana"],
      ["tempo", "grafana"],
      ["loki", "grafana"],
    ],
    zone: true,
  },
];
