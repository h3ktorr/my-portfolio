
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "NOIR",
    category: "FULL-STACK SOCIAL APPLICATION",
    description:
      "A feature-rich social application built around user interactions, real-time communication and a connected digital experience.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "MySQL",
      "Socket.IO",
      "Clerk",
      "ImageKit",
    ],
    slug: "/projects/noir",
    featured: true,
    theme: "noir",
  },
  {
    number: "02",
    name: "LUMINE",
    category: "WEB DEVELOPMENT",
    description:
      "A web development project showcasing my ability to create engaging digital experiences through thoughtful interfaces and functionality.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Responsive Design",
    ],
    slug: "/projects/lumine",
    featured: true,
    theme: "lumine",
  },
];

export const metadata = {
  title: "Projects",
  description:
    "Explore projects built by Kelvin Achi, including full-stack applications and modern web experiences.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-hidden pt-24">
      {/* Introduction */}
      <section className="relative grid-pattern overflow-hidden py-24 sm:py-32">
        <div className="hero-glow -top-40 right-[-100px]" />

        <div className="site-container relative z-10">
          <p className="section-label">MY WORK</p>

          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Ideas turned into
            <br />
            <span className="gradient-text">digital experiences.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            A collection of projects that demonstrate my approach to
            software development, problem-solving and building useful
            digital products.
          </p>

          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <p className="text-3xl font-bold">02</p>
              <p className="mt-1 text-xs tracking-wider text-zinc-500">
                FEATURED PROJECTS
              </p>
            </div>

            <div className="h-12 w-px bg-white/10" />

            <div>
              <p className="text-3xl font-bold">Full-stack</p>
              <p className="mt-1 text-xs tracking-wider text-zinc-500">
                DEVELOPMENT FOCUS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project collection */}
      <section className="site-container py-16 sm:py-20">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-label">SELECTED PROJECTS</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured <span className="gradient-text">work.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-zinc-500">
            Each project represents an opportunity to explore ideas,
            develop new skills and solve practical problems.
          </p>
        </div>

        <div className="space-y-10">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={project.slug}
              className="project-card glass-card group grid overflow-hidden rounded-2xl lg:grid-cols-[1.05fr_0.95fr]"
            >
              {/* Project preview */}
              <div
                className={`relative flex min-h-[280px] items-center justify-center overflow-hidden p-8 sm:min-h-[360px] ${
                  project.theme === "noir"
                    ? "bg-[#15111f]"
                    : "bg-[#17121e]"
                }`}
              >
                <div
                  className={`absolute inset-0 ${
                    project.theme === "noir"
                      ? "bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.23),transparent_70%)]"
                      : "bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_70%)]"
                  }`}
                />

                {project.theme === "noir" ? (
                  <div className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#0c0b12] p-5 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
                    <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-lg font-bold tracking-widest">
                        NOIR<span className="text-violet-400">.</span>
                      </span>

                      <div className="flex gap-2">
                        <span className="h-6 w-6 rounded-full bg-violet-400/20" />
                        <span className="h-6 w-6 rounded-full bg-zinc-700" />
                      </div>
                    </div>

                    <div className="grid grid-cols-[1fr_100px] gap-4">
                      <div className="space-y-3">
                        <div className="h-3 w-2/3 rounded bg-white/10" />
                        <div className="h-28 rounded-lg border border-white/10 bg-violet-500/10" />
                        <div className="h-3 w-full rounded bg-white/[0.07]" />
                        <div className="h-3 w-3/4 rounded bg-white/[0.07]" />
                      </div>

                      <div className="space-y-3">
                        <div className="h-12 rounded-lg bg-white/5" />
                        <div className="h-12 rounded-lg bg-white/5" />
                        <div className="h-12 rounded-lg bg-violet-500/10" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#100e16] p-6 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="text-xl font-semibold tracking-wide">
                        LUMINE<span className="text-violet-400">.</span>
                      </span>

                      <span className="rounded-full border border-white/10 px-3 py-1 text-[9px] text-zinc-400">
                        DIGITAL EXPERIENCE
                      </span>
                    </div>

                    <div className="mb-5 rounded-lg bg-linear-to-br from-violet-500/25 via-purple-500/10 to-transparent p-6">
                      <div className="mb-4 h-2 w-20 rounded bg-violet-300/40" />
                      <div className="h-5 w-4/5 rounded bg-white/20" />
                      <div className="mt-3 h-4 w-3/5 rounded bg-white/10" />
                      <div className="mt-6 h-8 w-28 rounded-full border border-violet-300/30 bg-violet-400/10" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-12 rounded bg-white/5" />
                      <div className="h-12 rounded bg-white/5" />
                      <div className="h-12 rounded bg-white/5" />
                    </div>
                  </div>
                )}

                <span className="absolute top-6 left-6 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] tracking-widest text-violet-200">
                  PROJECT {project.number}
                </span>

                <ArrowUpRight
                  size={22}
                  className="absolute right-6 bottom-6 text-zinc-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              {/* Project details */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-medium tracking-[0.16em] text-violet-300">
                  {project.category}
                </p>

                <h3 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                  {project.name}
                </h3>

                <p className="mt-5 text-sm leading-8 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-violet-300 transition group-hover:text-white">
                  Explore project <ArrowUpRight size={17} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* More coming */}
      <section className="site-container pb-24">
        <div className="glass-card rounded-2xl px-6 py-12 text-center sm:px-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08]">
            <Layers3 size={23} className="text-violet-300" />
          </div>

          <h2 className="mt-6 text-2xl font-bold">
            More projects are on the way.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-zinc-400">
            I'm continuously exploring new ideas and building projects
            that challenge me to grow as a developer.
          </p>

          <Link
            href="https://github.com/h3ktorr"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-white"
          >
            Explore my GitHub <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
