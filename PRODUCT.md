# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: prospective **freelance clients** who need Java backend work done. They arrive from a link (LinkedIn, GitHub, a referral or an email signature) and are deciding whether Evans can be trusted with their backend: can he design and build it, and how do they reach him?

Others (recruiters, peers browsing GitHub) may visit, but the page is not written for them.

## Product Purpose

A personal portfolio site for Evans Poulakis, a Java Software Engineer at Agile Actors, based in Athens, Greece. It exists to win freelance backend work.

Success: a client understands within a few seconds what Evans builds, finds evidence that he designs real systems, and gets in touch by email (or LinkedIn).

Freelance work offered (confirmed):
- Backend APIs and services (Spring Boot, REST)
- Event-driven systems and Kafka integration
- Reviews and fixes on existing Java systems (architecture, performance, reliability)

Not offered as a headline service: full-stack web apps (React appears in projects, but is not sold).

## Positioning

**Real system design.** Evans' side projects are built the way production systems are: separate Spring Boot services, Kafka events with Avro schemas through a schema registry, PostgreSQL, and a full observability stack (Prometheus, Tempo, Loki, Grafana). Momento is the proof, and its architecture can be shown exactly as wired in its repository.

## Operating Context

- Visitors read on desktop and phone, often after clicking through from LinkedIn or GitHub.
- They judge the work through the public GitHub repositories the site links to, so site claims must match what the repos show.
- Contact happens outside the site: by email (primary) or LinkedIn (secondary). There is no form or backend.

## Capabilities and Constraints

- Single-page site, built with React and Vite and deployed to GitHub Pages at `https://evans-p.github.io/portfolio/` (base path `/portfolio/`).
- All content lives in `src/data.js`.
- Contact channels: email `evanspoulaki@gmail.com` (mailto link and copy button) and LinkedIn `https://www.linkedin.com/in/evans-poulakis` (confirmed). GitHub `https://github.com/evans-p` is linked for evidence.
- **Never show:** a portrait photo, a CV download, a phone number, a birthdate or a home address (confirmed).
- Open: the current copy speaks to employers ("Open to backend roles"). It should be rewritten for freelance clients and the three services above.
- Open: pricing, rates, availability and turnaround are not decided, so they must not appear on the site.

## Brand Commitments

- Name: Evans Poulakis. Role: Java Software Engineer at Agile Actors since 2023.
- Languages spoken: Greek, English, French.
- Voice: plain, first person, factual.

## Evidence on Hand

- Role: Agile Actors, 2023 to present, "Building scalable enterprise applications with Java, Spring Boot and Apache Kafka in agile teams."
- Education: Electrical and Computer Engineering degree, Aristotle University of Thessaloniki, grade 7.27/10. Diploma thesis: DeGraCom.
- Projects (9, in `src/data.js`): Momento (flagship, work in progress), pkmn-engine, Java templates, Todo full stack app, Eshop design patterns, DeGraCom, Minigames, Football statistics, this portfolio. Each links to its public repository (Football statistics links to a design document).
- Momento architecture: services `posts`, `user-management`, `notifications`, `cdn`; PostgreSQL, Redis, Kafka with Schema Registry; Prometheus, Tempo, Loki, Grafana. Dependencies come from `depends_on` in the repository's `docker-compose.yml`.
- Courses (8, 2023–2026): Udemy and Pluralsight, listed in `src/data.js`.
- **Absent, do not fabricate:** client testimonials, past freelance clients, case-study outcomes, metrics, pricing, availability dates.

## Product Principles

1. Lead with what a client gets: the three backend services, said plainly.
2. Prove system design with real artifacts (architecture as actually wired, linked repositories), not claims.
3. Every statement must trace to a repository, course or role. Keep honest labels such as "work in progress".
4. Make getting in touch effortless: email first, LinkedIn second.
5. Keep personal details private: no photo, CV, phone or address.
