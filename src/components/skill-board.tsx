import { useMemo, useState } from "react";
import {
  siAngular,
  siCss,
  siDjango,
  siDocker,
  siDotnet,
  siFastapi,
  siFlask,
  siGooglecloud,
  siGraphql,
  siHtml5,
  siHuggingface,
  siJavascript,
  siKubernetes,
  siLangchain,
  siLinux,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPandas,
  siPinia,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siRedux,
  siSass,
  siScikitlearn,
  siScrapy,
  siSelenium,
  siSolidity,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVuedotjs,
  siWeb3dotjs,
} from "simple-icons";

type Category = "Front-End" | "Back-End" | "AI & Data" | "Misc.";

const CATEGORIES: Category[] = ["Front-End", "Back-End", "AI & Data", "Misc."];

type Icon = typeof siHtml5;

type Skill = {
  name: string;
  short: string;
  category: Category;
  icon?: Icon;
};

const SKILLS: Skill[] = [
  // Front-End
  { name: "HTML5", short: "HTML", category: "Front-End", icon: siHtml5 },
  { name: "CSS3", short: "CSS", category: "Front-End", icon: siCss },
  { name: "Sass", short: "Sass", category: "Front-End", icon: siSass },
  { name: "JavaScript", short: "JS", category: "Front-End", icon: siJavascript },
  { name: "TypeScript", short: "TS", category: "Front-End", icon: siTypescript },
  { name: "React", short: "React", category: "Front-End", icon: siReact },
  { name: "Next.js", short: "Next.js", category: "Front-End", icon: siNextdotjs },
  { name: "Vue.js", short: "Vue", category: "Front-End", icon: siVuedotjs },
  { name: "Nuxt", short: "Nuxt", category: "Front-End", icon: siNuxt },
  { name: "Angular", short: "Angular", category: "Front-End", icon: siAngular },
  { name: "Redux", short: "Redux", category: "Front-End", icon: siRedux },
  { name: "Pinia", short: "Pinia", category: "Front-End", icon: siPinia },
  { name: "Tailwind CSS", short: "Tailwind", category: "Front-End", icon: siTailwindcss },
  // Back-End
  { name: "Python", short: "Python", category: "Back-End", icon: siPython },
  { name: "Node.js", short: "Node", category: "Back-End", icon: siNodedotjs },
  { name: "NestJS", short: "NestJS", category: "Back-End", icon: siNestjs },
  { name: "Django", short: "Django", category: "Back-End", icon: siDjango },
  { name: "FastAPI", short: "FastAPI", category: "Back-End", icon: siFastapi },
  { name: "Flask", short: "Flask", category: "Back-End", icon: siFlask },
  { name: "ASP.NET Core", short: "ASP.NET", category: "Back-End", icon: siDotnet },
  { name: "C#", short: "C#", category: "Back-End" },
  { name: "GraphQL", short: "GraphQL", category: "Back-End", icon: siGraphql },
  { name: "Microservices", short: "Micro", category: "Back-End" },
  // AI & Data
  { name: "PyTorch", short: "PyTorch", category: "AI & Data", icon: siPytorch },
  { name: "TensorFlow", short: "TF", category: "AI & Data", icon: siTensorflow },
  { name: "LangChain", short: "LangChain", category: "AI & Data", icon: siLangchain },
  { name: "Hugging Face", short: "HF", category: "AI & Data", icon: siHuggingface },
  { name: "Large Language Models", short: "LLMs", category: "AI & Data" },
  { name: "Retrieval Augmented Generation", short: "RAG", category: "AI & Data" },
  { name: "Natural Language Processing", short: "NLP", category: "AI & Data" },
  { name: "Model Fine-tuning", short: "Fine-tune", category: "AI & Data" },
  { name: "Scikit-learn", short: "sklearn", category: "AI & Data", icon: siScikitlearn },
  { name: "Pandas", short: "Pandas", category: "AI & Data", icon: siPandas },
  { name: "Scrapy", short: "Scrapy", category: "AI & Data", icon: siScrapy },
  { name: "Beautiful Soup", short: "Soup", category: "AI & Data" },
  { name: "Selenium", short: "Selenium", category: "AI & Data", icon: siSelenium },
  { name: "Playwright", short: "Playwright", category: "AI & Data" },
  { name: "ETL Pipelines", short: "ETL", category: "AI & Data" },
  // Misc.
  { name: "PostgreSQL", short: "Postgres", category: "Misc.", icon: siPostgresql },
  { name: "MySQL", short: "MySQL", category: "Misc.", icon: siMysql },
  { name: "MongoDB", short: "Mongo", category: "Misc.", icon: siMongodb },
  { name: "SQL Server", short: "SQL Server", category: "Misc." },
  { name: "Redis", short: "Redis", category: "Misc.", icon: siRedis },
  { name: "Vector Databases", short: "Vectors", category: "Misc." },
  { name: "Docker", short: "Docker", category: "Misc.", icon: siDocker },
  { name: "Kubernetes", short: "K8s", category: "Misc.", icon: siKubernetes },
  { name: "AWS", short: "AWS", category: "Misc." },
  { name: "Google Cloud Platform", short: "GCP", category: "Misc.", icon: siGooglecloud },
  { name: "Microsoft Azure", short: "Azure", category: "Misc." },
  { name: "CI/CD", short: "CI/CD", category: "Misc." },
  { name: "Linux", short: "Linux", category: "Misc.", icon: siLinux },
  { name: "Solidity", short: "Solidity", category: "Misc.", icon: siSolidity },
  { name: "Web3.js", short: "Web3", category: "Misc.", icon: siWeb3dotjs },
];

export function SkillBoard() {
  const [selected, setSelected] = useState<Category[]>([]);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const inCategory = selected.length === 0 || selected.includes(skill.category);
      const matchesQuery =
        q === "" || skill.name.toLowerCase().includes(q) || skill.short.toLowerCase().includes(q);
      return inCategory && matchesQuery;
    });
  }, [selected, query]);

  const toggleCategory = (category: Category) =>
    setSelected((previous) =>
      previous.includes(category)
        ? previous.filter((entry) => entry !== category)
        : [...previous, category],
    );

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div
          className="flex flex-wrap gap-8"
          role="group"
          aria-label="Filter skills by category"
        >
          {CATEGORIES.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer flex-col items-center gap-2 font-mono text-xs uppercase tracking-widest"
            >
              <span
                className={
                  selected.includes(category) ? "text-signal" : "text-muted-foreground"
                }
              >
                {category}
              </span>
              <input
                type="checkbox"
                checked={selected.includes(category)}
                onChange={() => toggleCategory(category)}
                className="size-4 accent-signal"
              />
            </label>
          ))}
        </div>

        <label className="flex w-full max-w-xs flex-1 flex-col gap-1">
          <span className="sr-only">Search skills by name</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name"
            className="border-b border-input bg-transparent pb-2 font-mono text-sm outline-none placeholder:text-muted-foreground focus:border-signal"
          />
        </label>
      </div>

      <p
        className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground"
        role="status"
      >
        {visible.length} of {SKILLS.length} skills
      </p>

      {visible.length > 0 ? (
        <ul className="mt-4 grid max-h-[560px] grid-cols-2 gap-4 overflow-y-auto pr-2 sm:grid-cols-4 lg:grid-cols-6">
          {visible.map((skill) => (
            <li key={skill.name}>
              <div className="flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl bg-skill-tile px-3 text-center text-skill-tile-foreground shadow-[0_16px_26px_-16px_var(--skill-tile-shade)] transition-transform hover:-translate-y-1">
                {skill.icon ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-12 shrink-0"
                      fill={`#${skill.icon.hex}`}
                    >
                      <path d={skill.icon.path} />
                    </svg>
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                      {skill.name}
                    </span>
                  </>
                ) : (
                  <span className="font-display text-2xl leading-none">{skill.short}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 text-muted-foreground">
          No skills match &ldquo;{query}&rdquo;.
        </p>
      )}
    </div>
  );
}
