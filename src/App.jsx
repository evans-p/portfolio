import { useEffect, useRef, useState } from "react";

import MomentoMap from "./MomentoMap";
import Carousel from "./Carousel";
import { SketchDefs, Mark, Note, Edge, DeskDrawing, PlaneDrawing } from "./Sketch";
import { person, projects, experience, education, skillGroups, courses, services, momento } from "./data";

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const featured = ["degracom", "todo", "minigames", "java-templates"].map((id) => byId[id]);
// Projects not already shown in the services map or the carousel.
const more = projects.filter((p) => p.id !== "momento" && !featured.includes(p));

// Every project has one home on the page: Momento in the services map, the rest by id.
const anchorFor = (p) => (p.id === "momento" ? "#momento" : `#project-${p.id}`);

const STONE = "#e5e5e1";
const NIGHT = "#202124";

// Drawn marks animate once their section scrolls into view.
function useSeen() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-seen]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("seen"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// The selected service lives in ?service= so the view can be linked.
// Unknown values (including old component names like ?service=posts) fall back to APIs.
function initialService() {
  const id = new URLSearchParams(window.location.search).get("service");
  return services.some((s) => s.id === id) ? id : services[0].id;
}

function Hero() {
  const [selected, setSelectedState] = useState(initialService);
  const tabs = useRef([]);
  const setSelected = (id) => {
    setSelectedState(id);
    const url = new URL(window.location.href);
    url.searchParams.set("service", id);
    window.history.replaceState(null, "", url);
  };
  // Arrow keys move between the service buttons and select as they go.
  const onTabKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const edge = { Home: 0, End: services.length - 1 }[e.key];
    if (step === undefined && edge === undefined) return;
    e.preventDefault();
    const at = services.findIndex((s) => s.id === selected);
    const next = edge ?? (at + step + services.length) % services.length;
    setSelected(services[next].id);
    tabs.current[next]?.focus();
  };
  const service = services.find((s) => s.id === selected);
  const p = byId.momento;

  // When the map is wider than its box (phones), bring the lit part into view.
  const mapBox = useRef(null);
  useEffect(() => {
    const box = mapBox.current;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    // The first node listed is the service's main part; keep it in the middle.
    const mid = momento.nodes[service.nodes[0]].x / 1000;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({
      left: mid * box.scrollWidth - box.clientWidth / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [service]);
  return (
    <section className="hero" id="top" data-seen aria-labelledby="intro">
      <div className="hero-text">
        <h1 id="intro" className="display">
          I build backend systems in{" "}
          <Mark type="circle" color="green">
            Java.
          </Mark>
        </h1>
        <p className="lede">
          I’m Evans, a Java engineer in Athens taking on freelance work: APIs and services,
          event-driven systems with Kafka, and reviews and fixes for Java backends you already run.
        </p>
        <p className="actions">
          <a className="btn btn-dark" href="#work">
            See my work
          </a>
          <a className="btn btn-line" href={`mailto:${person.email}`}>
            Email me
          </a>
        </p>
      </div>

      <section className="window-wrap" id="services" aria-labelledby="services-title">
        <h2 id="services-title" className="visually-hidden">
          Services
        </h2>
        <Note arrow="down" color="red" className="window-note">
          Pick a service to see where it lives in a real system.
        </Note>
        <figure className="window" id="momento">
          <div className="window-bar">
            <div className="window-head">
              <p className="window-title">
                <strong translate="no">{p.title}</strong> <span>{p.when}</span>
              </p>
              <p className="window-sub">
                My current side project: four Spring Boot services, Kafka for events, PostgreSQL and
                Redis for data, and Grafana for monitoring.
              </p>
            </div>
            <div className="tabs" role="group" aria-label="Services" onKeyDown={onTabKey}>
              {services.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  aria-pressed={selected === s.id}
                  aria-controls="service-panel"
                  tabIndex={selected === s.id ? 0 : -1}
                  onClick={() => setSelected(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
          <div className="window-body">
            <div className="service-panel" id="service-panel" aria-live="polite">
              <h3 className="service-name">{service.name}</h3>
              <p className="service-line">{service.line}</p>
              <ul className="service-proof">
                {service.proof.map((pr) => (
                  <li key={pr.text}>
                    {pr.href ? <a href={pr.href}>{pr.text}</a> : pr.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="map-scroll" ref={mapBox}>
              <MomentoMap service={service} />
            </div>
          </div>
          <figcaption>
            <span className="window-foot">
              Wiring from the project’s docker-compose file.{" "}
              <a href={p.links[0].url} target="_blank" rel="noopener noreferrer">
                Code on GitHub<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </span>
          </figcaption>
        </figure>
        <p className="window-after">
          <a href={`mailto:${person.email}`}>Email me</a> a few lines about your system and what you
          need.
        </p>
      </section>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" data-seen aria-labelledby="about-title">
      <h2 id="about-title" className="display">
        Enterprise Java is my day job
      </h2>
      <div className="about-body">
        <p className="big">
          Since {experience.since} I’ve been a {experience.role} at {experience.company}, building
          scalable enterprise applications with Java, Spring Boot and{" "}
          <Mark type="circle" color="green">
            Apache Kafka
          </Mark>
          , in agile teams.
        </p>
        <Note arrow="up" color="red" className="about-note">
          Kafka also carries the events between Momento’s services.
        </Note>
      </div>
      <DeskDrawing className="about-drawing" />
    </section>
  );
}

function Work() {
  return (
    <section className="work night" id="work" data-seen aria-labelledby="work-title">
      <h2 id="work-title" className="display">
        A few things I’ve built
      </h2>
      <p className="work-intro">
        From a model-driven thesis to puzzle solvers. Each card lists the main parts and what they
        do.
      </p>
      <Carousel items={featured} />
    </section>
  );
}

function MoreProjects() {
  return (
    <section className="more" id="projects" data-seen aria-labelledby="more-title">
      <h2 id="more-title" className="display">
        More projects
      </h2>
      <p id="new-tab-note" className="visually-hidden">
        Project links open in a new tab.
      </p>
      <ul className="more-list">
        {more.map((p) => (
          <li key={p.id} id={`project-${p.id}`}>
            <h3>
              <a
                href={p.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                translate="no"
                aria-describedby="new-tab-note"
              >
                {p.title}
              </a>
            </h3>
            <p className="more-kind">
              {p.kind}
              {p.when ? `, ${p.when}` : ""}
            </p>
            <p className="more-summary">{p.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  const usedIn = (skill) => projects.filter((p) => p.stack.some((s) => skill.match.includes(s)));
  return (
    <section className="skills stone" id="skills" data-seen aria-labelledby="skills-title">
      <h2 id="skills-title" className="display">
        What I work with
      </h2>
      <p className="skills-intro">Each tool links to the projects where you can see it.</p>
      <div className="groups">
        {skillGroups.map((g) => (
          <div key={g.name} className="group">
            <h3>{g.name}</h3>
            <dl>
              {g.skills.map((s) => {
                const used = usedIn(s);
                const course = s.course ? courses.find((c) => c.title.startsWith(s.course)) : null;
                return (
                  <div key={s.name} className="skill">
                    <dt translate="no">{s.name}</dt>
                    <dd>
                      {used.map((p, i) => (
                        <span key={p.id}>
                          {i > 0 && ", "}
                          <a href={anchorFor(p)} translate="no">
                            {p.title}
                          </a>
                        </span>
                      ))}
                      {used.length === 0 && course && <span>Course, {course.year}</span>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const thesis = byId[education.thesis];
  const years = courses.map((c) => c.year);
  return (
    <section className="education" data-seen aria-labelledby="edu-title">
      <h2 id="edu-title" className="display">
        Studied engineering in{" "}
        <Mark type="underline" color="green">
          Thessaloniki
        </Mark>
      </h2>
      <div className="edu-body">
        <p>
          {education.degree}, {education.school}. {education.grade}.
        </p>
        <p>
          My diploma thesis was{" "}
          <a href={anchorFor(thesis)} translate="no">
            {thesis.title}
          </a>
          , a model-driven designer for web components.
        </p>
        <p>
          I speak {person.languages.slice(0, -1).join(", ")} and {person.languages.at(-1)}.
        </p>
        <details className="courses">
          <summary>
            {courses.length} courses since {Math.min(...years)}
          </summary>
          <ul>
            {courses.map((c) => (
              <li key={c.title}>
                <span className="year">{c.year}</span>
                <span className="course-title">{c.title}</span>
                <span className="by">{c.by}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState("");
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(""), 5000);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied("Email address copied.");
    } catch {
      setCopied("Couldn’t copy. Select the address and copy it by hand.");
    }
  };
  return (
    <section className="contact night" id="contact" data-seen aria-labelledby="contact-title">
      <div className="contact-text">
        <h2 id="contact-title" className="display">
          Tell me about your backend.
        </h2>
        <p className="contact-lede">
          A new API, an event-driven system with Kafka, or a review of a Java backend you already
          run. Email is the quickest way to reach me, or message me on LinkedIn.
        </p>
        <p className="actions">
          <a className="btn btn-light" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <button type="button" className="btn btn-line-light" onClick={copy}>
            Copy address
          </button>
          <a className="btn btn-line-light" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            Message me on LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
        <p className="contact-hint">No mail app? Copy the address instead.</p>
        <p className="status" role="status">
          {copied}
        </p>
      </div>
      <PlaneDrawing className="contact-drawing" />
    </section>
  );
}

export default function App() {
  useSeen();

  // The browser looks for the hash target before React renders it; retry once mounted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <SketchDefs />
      <main id="main">
        <Hero />
        <About />
        <Edge color={NIGHT} seed={11} />
        <Work />
        <Edge color={NIGHT} seed={5} flip />
        <MoreProjects />
        <Edge color={STONE} seed={23} />
        <Skills />
        <Edge color={STONE} seed={31} flip />
        <Education />
        <Edge color={NIGHT} seed={17} />
        <Contact />
      </main>
      <footer className="site-footer">
        <p className="footer-name" translate="no">
          {person.name}
        </p>
        <ul className="footer-links">
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${person.email}`}>Email</a>
          </li>
          <li>
            <a href={byId.portfolio.links[0].url} target="_blank" rel="noopener noreferrer">
              Source code<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <p className="footer-small">
          © {new Date().getFullYear()} {person.name}. Based in {person.city}.
        </p>
      </footer>
    </>
  );
}
