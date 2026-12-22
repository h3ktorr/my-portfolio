
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Lightbulb,
  Server,
  Workflow,
} from "lucide-react";

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Prisma",
  "MySQL",
  "Socket.IO",
  "Git",
  "REST APIs",
  "GitHub",
];

const strengths = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive, intuitive interfaces with React, Next.js and modern frontend technologies.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing server-side functionality, authentication systems, APIs and application logic.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Designing data models and working with relational databases to build reliable applications.",
  },
  {
    icon: Workflow,
    title: "Full-Stack Integration",
    description:
      "Bringing frontend, backend and database systems together into complete digital products.",
  },
];

export const metadata = {
  title: "About Me",
  description:
    "Learn more about Kelvin Achi, his journey into software development, technical background and approach to building web applications.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden pt-24">
      {/* Page introduction */}
      <section className="relative grid-pattern overflow-hidden py-16">
        <div className="hero-glow -top-40 right-[-100px]" />

        <div className="site-container relative z-10">
          <p className="section-label">GET TO KNOW ME</p>

          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            The person behind
            <br />
            the <span className="gradient-text">code.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            I'm Kelvin Achi, a full-stack developer passionate about
            transforming ideas into functional, engaging and scalable
            digital experiences.
          </p>
        </div>
      </section>

      {/* Personal introduction */}
      <section className="site-container py-4">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="section-label">01 / WHO I AM</p>

            <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              I enjoy building things that{" "}
              <span className="gradient-text">solve problems.</span>
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-8 text-zinc-400 sm:text-base">
            <p>
              My interest in technology goes beyond writing code. I enjoy
              understanding how things work, breaking down complex problems
              and finding practical ways to solve them.
            </p>

            <p>
              I work primarily with JavaScript and TypeScript,
              building applications with React and Next.js. I enjoy working
              across the stack, from crafting user interfaces to developing
              backend systems, managing databases and integrating real-time
              functionality.
            </p>

            <p>
              I'm continuously learning, experimenting and challenging
              myself with projects that push my abilities further. My goal
              is to build software that is not only visually appealing but
              also reliable, useful and thoughtfully engineered.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] pt-20 pb-4">
        <div className="site-container">
          <p className="section-label">02 / EDUCATION & BACKGROUND</p>

          <div className="mt-8 glass-card rounded-2xl p-7 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08]">
                <GraduationCap size={27} className="text-violet-300" />
              </div>

              <div className="flex-1">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <span className="text-xs font-semibold tracking-widest text-violet-300">
                    ACADEMIC BACKGROUND
                  </span>
                  <span className="text-xs text-zinc-500">
                    Graduated 2023
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold sm:text-2xl">
                  B.Eng. Electrical and Electronics Engineering
                </h3>

                <p className="mt-3 text-sm text-zinc-400">
                  Joseph Sarwuan Tarka University, Makurdi
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-500">
                  My engineering education helped develop my analytical
                  thinking, problem-solving abilities and interest in
                  understanding complex systems. These foundations continue
                  to influence how I approach software development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="site-container pt-20 pb-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="section-label">03 / WHAT I DO</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Building across the{" "}
            <span className="gradient-text">full stack.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-400">
            I enjoy working across different parts of an application,
            connecting individual technologies into complete solutions.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {strengths.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-7 transition duration-300 hover:border-violet-400/30"
              >
                <Icon size={27} className="text-violet-400" />

                <h3 className="mt-6 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] pt-20 pb-10">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="section-label">04 / MY TOOLKIT</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Technologies I <span className="gradient-text">use.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              A growing collection of tools and technologies I use to
              design, develop and maintain web applications.
            </p>
          </div>

          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <div
                key={tech}
                className="glass-card rounded-xl px-5 py-3 text-sm text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="site-container py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.08]">
            <Lightbulb size={27} className="text-violet-300" />
          </div>

          <p className="section-label mt-7">05 / MY APPROACH</p>

          <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            Good software is more than{" "}
            <span className="gradient-text">good code.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-zinc-400 sm:text-base">
            I believe great development starts with understanding the
            problem. I value clean architecture, thoughtful user
            experiences, maintainable code and continuous improvement.
            Every project is an opportunity to learn something new and
            create something meaningful.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="site-container pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#151020] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -top-40 left-1/2 h-75 w-125 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

          <div className="relative z-10">
            <p className="section-label">WHAT'S NEXT?</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Let's build something
              <br />
              <span className="gradient-text">worth sharing.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-zinc-400">
              I'm open to interesting projects, collaborations and
              opportunities to grow as a developer.
            </p>

            <Link
              href="/contact"
              className="primary-button mt-8 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Let's talk <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/projects"
              className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
            >
              Explore my projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
