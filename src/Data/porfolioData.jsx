import portfolioProject from "../Assets/portfolio-project.svg";
import degracomProject from "../Assets/degracom-project.svg";
import minigameProject from "../Assets/mini-games-project.svg";
import footballStatisticsProject from "../Assets/football-statistics-project.svg";
import momentoProject from "../Assets/momento-project.svg";
import eshopProject from "../Assets/eshop-project.svg";
import pkmnEngineProject from "../Assets/pkmn-engine-project.svg";
import javaTemplatesProject from "../Assets/java-templates-project.svg";
import todoProject from "../Assets/todo-project.svg";

const portfolioHeader = {
  titleMain: "my",
  titleSecondary: "portfolio",
  subtitle:
    "A FEW RECENT PROJECTS, FROM BACKEND SYSTEMS TO WEB APPS. WANT TO SEE MORE? EMAIL ME.",
};

const portfolioData = [
  {
    id: "E5",
    title: "Momento",
    img: momentoProject,
    link: "https://github.com/evans-p/momento",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "web application"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A social media app built as Spring Boot microservices (users, posts, notifications, media CDN) communicating over Kafka, with a Grafana observability stack",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Spring Boot Apache Kafka Avro PostgreSQL Redis Docker Prometheus Grafana",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "Mar 2025 - present"],
    ],
  },
  {
    id: "G7",
    title: "pkmn-engine",
    img: pkmnEngineProject,
    link: "https://github.com/evans-p/pkmn-engine",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "library"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A Pokémon game data engine (work in progress): a core domain model plus a web scraper that builds its Pokédex dataset",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Maven multi-module JSON web scraping",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "Feb 2025 - present"],
    ],
  },
  {
    id: "H8",
    title: "Java templates",
    img: javaTemplatesProject,
    link: "https://github.com/evans-p?tab=repositories&q=template",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "reference projects"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "Hands-on template projects for Kafka producers and consumers, Spring Security, Java concurrency and the java.time API",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Spring Boot Spring Security Apache Kafka",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "Nov 2024 - Feb 2025"],
    ],
  },
  {
    id: "I9",
    title: "Todo full stack app",
    img: todoProject,
    link: "https://github.com/evans-p/todo-full-stack-app-backend",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "web application"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A to-do app with Google Calendar integration: Spring Boot REST backend secured with OAuth2, React + TypeScript frontend",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Spring Boot REST OAuth2 Docker React TypeScript Tailwind",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "Nov 2023 - Oct 2024"],
    ],
  },
  {
    id: "F6",
    title: "Eshop design patterns",
    img: eshopProject,
    link: "https://github.com/evans-p/eshop-design-patterns",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "backend"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A simple eshop business model, utilizing a number of Java design patterns",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Hibernate PostgreSQL Design Patterns",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "4 months"],
    ],
  },
  {
    id: "A1",
    title: "portfolio",
    img: portfolioProject,
    link: "https://github.com/evans-p/portfolio",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "website"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "My personal portfolio website",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "React Vite Bootstrap Sass JavaScript",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "1 month"],
    ],
  },
  {
    id: "B2",
    title: "DeGraCom (diploma thesis)",
    img: degracomProject,
    links: [
      {
        text: "Backend",
        url: "https://github.com/evans-p/diploma-thesis-back-end",
      },
      {
        text: "Frontend",
        url: "https://github.com/evans-p/diploma-thesis-front-end",
      },
    ],
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "web application"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A model-driven system for designing web components-commands without coding: a React editor builds the model, and Acceleo templates on an EMF metamodel generate the JavaScript and CSS, served by a Spring Boot backend",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "Java Spring Boot EMF Acceleo MDE React",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "9 months"],
    ],
  },
  {
    id: "C3",
    title: "Minigames",
    img: minigameProject,
    link: "https://github.com/evans-p/mini-games",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "website"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "Interactive puzzle solvers: a maze generator (randomized DFS, recursive division) with an A* solver backed by a Fibonacci heap, and a sudoku solver",
      ],
      [
        <i className="bi bi-code-slash"></i>,
        "technologies",
        "html css javaScript react",
      ],
      [<i className="bi bi-hourglass"></i>, "duration", "1 month"],
    ],
  },

  {
    id: "D4",
    title: "Football statistics",
    img: footballStatisticsProject,
    link: "https://drive.google.com/file/d/1pU6wvfW9omWWf5OZh3_gWty9Wf_sER1T/view?usp=share_link",
    info: [
      [<i className="bi bi-file-earmark-text"></i>, "project", "database"],
      [
        <i className="bi bi-info-circle"></i>,
        "description",
        "A relational database design for storing football statistics",
      ],
      [<i className="bi bi-code-slash"></i>, "technologies", "sql"],
      // [<i className="bi bi-hourglass"></i>, "duration", "1 month"],
    ],
  },
];

export { portfolioData, portfolioHeader };
