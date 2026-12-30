import Link from "next/link";
import Image from "next/image";
import ExternalArrow from "./ExternalArrow";
import Tile from "./Tile";
import ProjectShot from "./ProjectShot";
import KatoriScreens from "./KatoriScreens";

const projects = [
  {
    title: "Task Manager",
    repo: "todo-app-mcp",
    demo: "https://task-manager-aakash.vercel.app/demo",
    action: "Try guest board",
    image: "/projects/task-manager.png",
    alt: "Four Kanban columns with a pricing page task selected under In progress.",
    background: "bg-[#c7d5ff]",
    tech: "Next.js · FastAPI · PostgreSQL",
    description: "Try the Kanban board with sample tasks. In the full app, Claude can manage tasks through 17 MCP tools that enforce workspace permissions and flag conflicting edits.",
  },
  {
    title: "CSV Reports",
    repo: "csv-reports",
    demo: "https://csv-reports-aakash.vercel.app/",
    action: "Build a chart",
    image: "/projects/csv-reports.png",
    alt: "CSV Reports comparing monthly coffee and tea revenue in a grouped bar chart.",
    background: "bg-[#c5e8dd]",
    tech: "TypeScript · pandas · Plotly",
    description: "Turn a CSV into one of nine chart types. Inspect the Python behind each transformation and export the chart with its code as a PDF.",
  },
];

const translator = {
  title: "jt",
  repo: "jt",
  tech: "Python · Ollama · macOS",
  description: "Translate Japanese and English from the clipboard with a local language model. A glossary supplies relevant technical terms and a back-translation helps check the meaning.",
};

const clients = [
  {
    title: "Vault Beat Store",
    description: "A music producer’s storefront with audio previews, licensing options and Razorpay checkout. The store generates licence PDFs and handles repeat payment notifications.",
    url: "https://citeop-vault.vercel.app/",
    label: "Try the demo",
    image: "/beatstore.png",
  },
  {
    title: "Royal Seoul House",
    description: "A responsive Next.js site for a Korean restaurant. Diners can browse the menu on their phones and find the information they need to plan a visit.",
    url: "https://www.royalseoulhouse.com/",
    label: "Visit restaurant site",
    image: "/royal-seoul-house.png",
    repo: "r-s-h",
  },
];

const linkStyle = "inline-flex min-h-11 items-center gap-1.5 text-sm font-bold hover:underline underline-offset-4";

function RepositoryLink({ repo, title }: { repo: string; title: string }) {
  return (
    <a href={`https://github.com/AakashKathait/${repo}`} className={linkStyle}
      aria-label={`View ${title} on GitHub`} target="_blank" rel="noopener noreferrer">
      GitHub <ExternalArrow />
    </a>
  );
}

export const ProjectsHeading = () => (
  <h2 id="projects" className="w-full px-2 pt-8 font-display text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-0.04em]">
    Selected projects
  </h2>
);

export const FeaturedProjectTile = () => (
  <Tile as="article" id="raas" lift={false} className="grid w-full gap-5 bg-tile p-4 md:grid-cols-[1.2fr_1fr] md:gap-8">
    <div className="relative min-h-0 overflow-hidden rounded-[18px] bg-[#10205c]">
      <Image src="/raas.svg" alt="" width={720} height={440} className="h-full w-full object-cover" />
    </div>
    <div className="flex flex-col justify-center gap-4 px-2 py-3 sm:pr-5">
      <span className="text-xs font-bold uppercase tracking-widest text-ink-3">Windows · In development</span>
      <h3 className="font-display text-4xl font-extrabold tracking-tight">Raas</h3>
      <p className="text-lg font-semibold leading-snug">An AI-assisted video editor for cutting footage to music.</p>
      <p className="leading-relaxed text-ink-2">
        Choose a section of a song, try a suggested cut and fine-tune it on the timeline. Raas uses smaller preview files for repeated edits and returns to the original footage for export.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <span className="text-sm font-medium text-ink-3">Rust · FFmpeg · SQLite</span>
        <a href="#contact" className={linkStyle}>Ask about Raas <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </Tile>
);

export const ProjectTiles = () => (
  <>
    <section aria-labelledby="live-projects" className="w-full">
      <h3 id="live-projects" className="px-2 pt-5 pb-4 font-display text-2xl font-bold tracking-tight">Live demos</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, i) => (
          <Tile key={project.repo} as="article" delay={i * 0.08} lift={false} className="flex flex-col gap-5 bg-tile p-4">
            <div className={`rounded-[18px] p-[5%] ${project.background}`}>
              <ProjectShot title={project.title} src={project.image} alt={project.alt} />
            </div>
            <div className="flex flex-1 flex-col gap-2 px-2">
              <h4 className="font-display text-2xl font-bold tracking-tight">{project.title}</h4>
              <p className="text-sm font-semibold text-ink-3">{project.tech}</p>
              <p className="mb-auto text-[15px] leading-relaxed text-ink-2">{project.description}</p>
              <div className="flex flex-wrap gap-x-5">
                <a href={project.demo} className={linkStyle} target="_blank" rel="noopener noreferrer">
                  {project.action} <ExternalArrow />
                </a>
                <RepositoryLink repo={project.repo} title={project.title} />
              </div>
            </div>
          </Tile>
        ))}
      </div>
      <article className="mt-4 grid items-center gap-6 rounded-[28px] bg-[#fcf0de] p-6 text-[#322119] sm:p-9 md:grid-cols-2 lg:px-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#a1380c]">Mobile project · React Native</p>
          <h4 className="my-3 font-display text-4xl font-extrabold tracking-tight">KatoriRun</h4>
          <p className="max-w-md leading-relaxed">Follow a sample food order through the customer, kitchen and driver views of a fictional restaurant.</p>
          <Link href="/katorirun" className="mt-5 inline-block rounded-full bg-[#322119] px-5 py-4 text-center text-sm font-semibold text-white hover:underline">
            Walkthrough &amp; Android app
          </Link>
        </div>
        <KatoriScreens compact />
      </article>
    </section>
    <article className="w-full flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-[28px] bg-tile p-6 sm:px-8">
      <div className="min-w-0 flex-[1_1_32rem]">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h3 className="font-display text-2xl font-bold tracking-tight">{translator.title}</h3>
          <span className="text-sm font-semibold text-ink-3">{translator.tech}</span>
        </div>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink-2">{translator.description}</p>
      </div>
      <RepositoryLink repo={translator.repo} title={translator.title} />
    </article>
  </>
);

export const ClientTiles = () => (
  <section aria-labelledby="clients" className="w-full pb-5">
    <h2 id="clients" className="px-2 pt-5 pb-4 font-display text-2xl font-bold tracking-tight">Client work</h2>
    <div className="grid gap-4 md:grid-cols-2">
      {clients.map((client) => (
        <Tile key={client.title} as="article" className="group flex flex-col gap-4 bg-tile p-4">
          <div className="relative aspect-video overflow-hidden rounded-[18px] bg-tile-muted">
            <Image src={client.image} alt={`${client.title} website`} fill sizes="(max-width: 768px) 100vw, 550px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col gap-2 px-2">
            <h3 className="font-display text-2xl font-bold tracking-tight">{client.title}</h3>
            <p className="mb-auto text-[15px] leading-relaxed text-ink-2">{client.description}</p>
            <div className="flex gap-5">
              <a href={client.url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                {client.label} <ExternalArrow />
              </a>
              {client.repo && <RepositoryLink repo={client.repo} title={client.title} />}
            </div>
          </div>
        </Tile>
      ))}
    </div>
  </section>
);
