import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExperienceCarousel } from "@/components/experience-carousel";
import { DevelopmentGallery } from "@/components/development-gallery";
import { SkyClouds } from "@/components/sky-clouds";
import { SkillBoard } from "@/components/skill-board";
import { MeetingBooking } from "@/components/meeting-booking";

const TITLE = "Ben Cheng — Senior AI & Full-Stack Software Engineer";
const DESC =
  "Ben Cheng builds AI-powered products, data pipelines and full-stack web apps from Hong Kong.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "ben@codit-ai.com";
const INTRO_TITLE = "Ben Cheng builds intelligent software, end to end.";

const experience = [
  {
    role: "Senior AI & Full-Stack Software Engineer",
    company: "Codit AI",
    url: "https://codit-ai.com",
    period: "Apr 2024 — Oct 2026",
    type: "Full-time",
    text: "Designed and built AI-powered applications using large language models, RAG and intelligent automation. Built end-to-end modeling pipelines and scalable scraping systems, high-performance services in Python, FastAPI and Node.js, and modern frontends in React and Next.js.",
    tech: ["Python", "PyTorch", "LangChain", "Hugging Face", "FastAPI", "Scrapy", "Playwright", "Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    role: "AI & Data Automation Engineer",
    company: "Creote Studio",
    url: "https://creote.com",
    period: "Jan 2023 — Feb 2024",
    type: "Full-time, on-site",
    text: "Developed ML models for classification, information extraction and predictive analysis. Designed crawling pipelines processing large volumes of structured and unstructured data, ETL workflows, backend APIs, and Vue.js dashboards.",
    tech: ["TensorFlow", "Scikit-learn", "Pandas", "Scrapy", "Selenium", "Vue.js", "Node.js", "MongoDB"],
  },
  {
    role: "Full-Stack Software Engineer · Digital Solutions",
    company: "A Tech Core",
    period: "Jan 2020 — Oct 2022",
    type: "Part-time, remote",
    text: "Built full-stack web applications with React, Vue.js and Node.js, and supported digital content, graphic design and website improvements alongside backend integrations and database work.",
    tech: ["JavaScript", "React", "Vue.js", "Node.js", "Python", "PostgreSQL"],
  },
  {
    role: "Full-Stack Software Developer",
    company: "Funnelish",
    url: "https://funnelish.com",
    period: "Jun 2018 — Oct 2019",
    type: "Part-time, remote",
    text: "Developed enterprise web applications with Angular, React, Vue.js, C# and .NET: REST APIs, reusable components, authentication and complex business logic across relational and NoSQL databases.",
    tech: ["TypeScript", "Angular", "C#", "ASP.NET Core", "MySQL", "SQL Server"],
  },
];

const skills: [string, string][] = [
  ["AI & Machine Learning", "LLMs, Generative AI, NLP, RAG, Fine-tuning, PyTorch, TensorFlow, LangChain, Hugging Face"],
  ["Web Scraping & Data", "Scrapy, Beautiful Soup, Selenium, Playwright, Puppeteer, ETL pipelines"],
  ["Frontend", "React, Next.js, Vue 2/3, Nuxt, Angular, Redux, Pinia, Tailwind CSS"],
  ["Backend", "Node.js, NestJS, Django, FastAPI, Flask, ASP.NET Core, GraphQL, Microservices"],
  ["Databases", "PostgreSQL, MySQL, MongoDB, SQL Server, Redis, Vector databases"],
  ["Blockchain", "Solidity, Smart contracts, Ethers.js, Web3.js, Hardhat, OpenZeppelin"],
  ["Cloud & DevOps", "AWS, GCP, Azure, Docker, Kubernetes, CI/CD, Linux"],
];

const stats = [
  ["8+", "years building software"],
  ["4", "companies shipped for"],
  ["HKU", "B.Sc. Information Technology"],
];

function Index() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [titlePlaying, setTitlePlaying] = useState(false);
  const [titleReplay, setTitleReplay] = useState(0);
  const [titlePaused, setTitlePaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const animateTitle = titlePlaying && !titlePaused && !reducedMotion;
  useEffect(() => {
    if (!animateTitle) return;
    const timer = window.setInterval(() => setTitleReplay((value) => value + 1), 6500);
    return () => window.clearInterval(timer);
  }, [animateTitle]);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const observer = new IntersectionObserver(([entry]) => {
      setTitlePlaying(Boolean(entry?.isIntersecting));
    }, { threshold: 0.2 });
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SkyClouds />
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 font-mono text-xs uppercase tracking-widest sm:px-6">
          <a href="#top" className="text-foreground">BC<span className="text-signal">.</span></a>
          <div className="flex items-center gap-3 text-muted-foreground sm:gap-6">
            <a href="#work" className="hover:text-foreground">Work</a>
            <a href="#skills" className="hover:text-foreground">Skills</a>
            <a href="#book" className="hidden hover:text-foreground sm:inline">Book</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
            <a href="/ben-cheng-resume.pdf" download="Ben-Cheng-Resume.pdf" className="hidden text-signal hover:underline sm:inline">Résumé ↓</a>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        <section className="py-24 md:py-36">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="mr-2 inline-block size-2 rounded-full bg-signal align-middle" />
            Hong Kong · Available for projects
          </p>
          <h1 ref={titleRef} data-playing={animateTitle} className="intro-title mt-8 font-display text-6xl leading-[0.95] md:text-8xl lg:text-9xl">
            <span className="sr-only">{INTRO_TITLE}</span>
            <span key={titleReplay} aria-hidden="true">
              {Array.from(INTRO_TITLE.matchAll(/\S+/g), (match) => {
                const word = match[0];
                const letters = Array.from(word, (letter, index) => (
                  <span
                    key={index}
                    className="intro-title-letter"
                    data-testid={`intro-letter-${match.index + index}`}
                    style={{ animationDelay: `${300 + (match.index + index) * 65}ms` }}
                  >
                    {letter}
                  </span>
                ));
                return (
                  <span key={match.index}>
                    {word === "intelligent" ? (
                      <em className="intro-title-word text-signal">{letters}</em>
                    ) : (
                      <span className="intro-title-word">{letters}</span>
                    )}
                    {" "}
                  </span>
                );
              })}
            </span>
          </h1>
          <button
            type="button"
            onClick={() => setTitlePaused((value) => !value)}
            className="intro-title-motion-control mt-4 min-h-11 font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-signal"
          >
            {titlePaused ? "Resume title animation" : "Pause title animation"}
          </button>
          <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
            Senior AI & full-stack engineer working across language models, machine learning, data
            pipelines and production web apps — from architecture to deployment.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">
              Get in touch
            </a>
            <a href="#book" className="rounded-sm border border-border px-6 py-3 font-medium hover:bg-secondary">
              Book a meeting
            </a>
            <a href="#work" className="rounded-sm border border-border px-6 py-3 font-medium hover:bg-secondary">
              See experience
            </a>
            <a href="/ben-cheng-resume.pdf" download="Ben-Cheng-Resume.pdf" className="rounded-sm border border-signal px-6 py-3 font-medium text-signal hover:bg-secondary">
              Download résumé (PDF) ↓
            </a>
          </div>
          <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
            {stats.map(([n, l]) => (
              <div key={l} className="bg-background p-6">
                <dt className="font-display text-5xl">{n}</dt>
                <dd className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
          <DevelopmentGallery />
        </section>

        <section id="work" className="scroll-mt-24 border-t border-border py-24">
          <SectionLabel n="01" title="Experience" />
          <ol className="mt-12">
            {experience.map((e) => (
              <li key={e.company} className="grid gap-4 border-t border-border py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  <p className="text-foreground">{e.period}</p>
                  <p className="mt-1">{e.type}</p>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-3xl md:text-4xl">{e.role}</h3>
                  <p className="mt-1 text-signal">
                    {e.url ? <a href={e.url} target="_blank" rel="noreferrer" className="hover:underline">{e.company} ↗</a> : e.company}
                  </p>
                  <p className="mt-4 max-w-3xl text-muted-foreground">{e.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <li key={t} className="rounded-sm border border-border px-2 py-1 font-mono text-xs text-muted-foreground">{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="experience-reel" className="scroll-mt-24 border-t border-border py-24">
          <SectionLabel n="02" title="Experience in motion" />
          <ExperienceCarousel entries={experience} />
        </section>

        <section id="skills" className="scroll-mt-24 border-t border-border py-24">
          <SectionLabel n="03" title="Skills" />
          <SkillBoard />
        </section>

        <section id="toolkit" className="scroll-mt-24 border-t border-border py-24">
          <SectionLabel n="04" title="Toolkit" />
          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
            {skills.map(([k, v]) => (
              <div key={k} className="bg-background p-8 transition-colors hover:bg-card">
                <h3 className="font-mono text-xs uppercase tracking-widest text-signal">{k}</h3>
                <p className="mt-3 text-lg">{v}</p>
              </div>
            ))}
            <div className="bg-background p-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-signal">Education</h3>
              <p className="mt-3 text-lg">Bachelor's in Information Technology — The University of Hong Kong, 2018</p>
            </div>
          </div>
        </section>

        <section id="book" className="scroll-mt-24 border-t border-border py-24">
          <SectionLabel n="05" title="Book a meeting" />
          <h2 className="mt-8 max-w-3xl font-display text-4xl md:text-6xl">
            Pick a time that suits you — <em className="text-signal">any day of the week.</em>
          </h2>
          <MeetingBooking />
        </section>

        <section id="contact" className="border-t border-border py-32 text-center">
          <SectionLabel n="06" title="Contact" center />
          <h2 className="mx-auto mt-8 max-w-4xl font-display text-5xl md:text-7xl">
            Have an AI or web product in mind? <em className="text-signal">Let's talk.</em>
          </h2>
          <a href={`mailto:${EMAIL}`} className="mt-10 inline-block font-mono text-lg underline decoration-signal underline-offset-8 hover:text-signal">
            {EMAIL}
          </a>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl justify-between px-6 py-6 font-mono text-xs text-muted-foreground">
          <span>© 2026 Ben Cheng</span>
          <span>Hong Kong</span>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ n, title, center }: { n: string; title: string; center?: boolean }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-widest text-muted-foreground ${center ? "text-center" : ""}`}>
      <span className="text-signal">{n}</span> / {title}
    </p>
  );
}
