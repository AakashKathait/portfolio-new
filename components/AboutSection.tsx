import Tile from "./Tile";

const stack = [
  ["Web", "TypeScript, React, Next.js, Tailwind CSS"],
  ["Backend", "Python, FastAPI, Node.js, REST APIs"],
  ["Data", "MySQL, PostgreSQL, Supabase, pandas"],
  ["Media and tooling", "Rust, FFmpeg, Playwright, Docker"],
];

export const AboutTile = () => (
  <Tile as="section" id="about" className="flex flex-[2_1_620px] flex-col gap-5 bg-tile p-7 sm:p-9">
    <h2 className="font-display text-xl font-bold">About me</h2>
    <p className="font-display text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug tracking-[-0.02em]">
      I’m a full-stack developer at iTechVision. I work on React and Next.js interfaces, the FastAPI services behind them and the MySQL queries that supply their data.
    </p>
    <p className="leading-relaxed text-ink-2">
      I also evaluate AI tools with our internal research team. As a freelancer, I’ve built a music licensing store for a producer and a restaurant website for Royal Seoul House.
    </p>
    <a href="#contact" className="mt-auto inline-flex min-h-11 items-center self-start font-semibold underline underline-offset-4">
      Get in touch
    </a>
  </Tile>
);

export const StackTile = () => (
  <Tile as="section" delay={0.1} className="flex flex-[1_1_300px] flex-col gap-4 bg-tile p-7 sm:p-8">
    <h2 className="font-display text-xl font-bold">Tools I use</h2>
    <dl className="flex flex-col gap-4">
      {stack.map(([area, tools]) => (
        <div key={area}>
          <dt className="text-sm font-bold">{area}</dt>
          <dd className="mt-1 text-[15px] text-ink-2">{tools}</dd>
        </div>
      ))}
    </dl>
  </Tile>
);
