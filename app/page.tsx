
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Layers3,
  Sparkles,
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
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative grid-pattern flex min-h-fit items-center overflow-hidden pt-24">
        {/* Ambient lighting */}
        <div className="site-container relative z-10 w-full">
          <div className="mx-auto max-w-5xl text-center">

            {/* Availability */}
            <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa]" />
              <span className="text-xs font-medium tracking-wide text-violet-200">
                FULL-STACK WEB DEVELOPER
              </span>
            </div>

            {/* Introduction */}
            <p className="mb-5 text-sm tracking-wide text-zinc-400 sm:text-base">
              Hello, I'm
            </p>

            <h1 className="text-6xl leading-[1.05] font-bold tracking-[-0.065em] sm:text-7xl md:text-8xl lg:text-[112px]">
              Kelvin Achi
            </h1>

            <h2 className="mt-8 text-xl font-medium leading-relaxed text-zinc-200 sm:text-2xl md:text-3xl">
              Building digital experiences
              <br className="hidden sm:block" />
              that make an impact.
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
              I transform ideas into modern, functional and scalable web
              applications. Passionate about building thoughtful digital
              products and solving real-world problems through technology.
            </p>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/projects"
                className="primary-button inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold"
              >
                Explore my work
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="secondary-button inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium text-white"
              >
                Get in touch
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected projects */}
      <section id="work" className="site-container py-20">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="section-label ml-2">PORTFOLIO</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Things I've <span className="gradient-text">built.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-400">
              A selection of projects that reflect my approach to development,
              problem-solving and building digital experiences.
            </p>
          </div>

          <Link
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium text-violet-300 transition hover:text-white"
          >
            View all projects <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {/* Noir */}
          <Link
            href="/projects/noir"
            className="project-card glass-card group overflow-hidden rounded-2xl"
          >
            <div className="relative flex h-67.5 items-center justify-center overflow-hidden bg-[#15111f] p-7">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.22),transparent_70%)]" />

              <div className="relative w-full max-w-90 rounded-xl border border-white/10 bg-[#0c0b12] p-4 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
                <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
                  <span className="text-sm font-bold tracking-widest text-white">
                    NOIR<span className="text-violet-400">.</span>
                  </span>
                  <div className="flex gap-2">
                    <span className="h-5 w-5 rounded-full bg-violet-400/20" />
                    <span className="h-5 w-5 rounded-full bg-zinc-700" />
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_85px] gap-3">
                  <div className="space-y-3">
                    <div className="h-3 w-2/3 rounded bg-white/10" />
                    <div className="h-20 rounded-lg border border-white/10 bg-violet-500/10" />
                    <div className="h-3 w-full rounded bg-white/[0.07]" />
                    <div className="h-3 w-3/4 rounded bg-white/[0.07]" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-9 rounded-lg bg-white/5" />
                    <div className="h-9 rounded-lg bg-white/5" />
                    <div className="h-9 rounded-lg bg-violet-500/10" />
                  </div>
                </div>
              </div>

              <span className="absolute top-5 right-5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-medium tracking-widest text-violet-200">
                FEATURED PROJECT
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs tracking-widest text-violet-300">
                  01 / FULL-STACK APPLICATION
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              <h3 className="text-2xl font-bold">NOIR</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                A feature-rich social application built around user
                interactions, real-time communication and a connected digital
                experience.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Prisma", "MySQL", "Socket.IO"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/8 px-3 py-1.5 text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </Link>

          {/* Lumine */}
          <Link
            href="/projects/lumine"
            className="project-card glass-card group overflow-hidden rounded-2xl"
          >
            <div className="relative flex h-67.5 items-center justify-center overflow-hidden bg-[#17121e] p-7">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.19),transparent_70%)]" />

              <div className="relative w-full max-w-90 overflow-hidden rounded-xl border border-white/10 bg-[#100e16] p-5 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-lg font-semibold tracking-wide text-white">
                    LUMINE<span className="text-violet-400">.</span>
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[9px] text-zinc-400">
                    DIGITAL EXPERIENCE
                  </span>
                </div>

                <div className="mb-4 rounded-lg bg-linear-to-br from-violet-500/25 via-purple-500/10 to-transparent p-5">
                  <div className="mb-3 h-2 w-20 rounded bg-violet-300/40" />
                  <div className="h-4 w-4/5 rounded bg-white/20" />
                  <div className="mt-2 h-4 w-3/5 rounded bg-white/10" />
                  <div className="mt-5 h-7 w-24 rounded-full border border-violet-300/30 bg-violet-400/10" />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="h-10 rounded bg-white/5" />
                  <div className="h-10 rounded bg-white/5" />
                  <div className="h-10 rounded bg-white/5" />
                </div>
              </div>

              <span className="absolute top-5 right-5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-medium tracking-widest text-violet-200">
                FEATURED PROJECT
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs tracking-widest text-violet-300">
                  02 / WEB DEVELOPMENT
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              <h3 className="text-2xl font-bold">LUMINE</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                A web development project showcasing my ability to create
                engaging digital experiences with thoughtful interfaces and
                functionality.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Web Development", "Responsive Design", "User Experience"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/8 px-3 py-1.5 text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-white/6 bg-white/15 py-24">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="section-label">MY TOOLKIT</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Technologies I <span className="gradient-text">work with.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              The tools and technologies I use to turn ideas into functional
              digital products.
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

      {/* About preview */}
      <section className="site-container py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">A LITTLE ABOUT ME</p>
            <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              More than writing code.{" "}
              <span className="gradient-text">Solving problems.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-zinc-400">
              I'm a developer who enjoys taking ideas from concept to
              implementation. My focus is on creating reliable, intuitive and
              scalable applications while continuously improving my craft.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-white"
            >
              More about me <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-6">
            <Braces className="mb-5 text-violet-400" size={25} />
            <h3 className="font-semibold">Clean Development</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Writing structured, maintainable code with attention to detail.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <Layers3 className="mb-5 text-violet-400" size={25} />
            <h3 className="font-semibold">Full-Stack Thinking</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Connecting beautiful interfaces with reliable backend systems.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <Sparkles className="mb-5 text-violet-400" size={25} />
            <h3 className="font-semibold">Continuous Growth</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Exploring better ways to build, learn and solve problems.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="site-container pb-14">
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#151020] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -top-40 left-1/2 h-75 w-125 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

          <div className="relative z-10">
            <p className="section-label">HAVE A PROJECT IN MIND?</p>
            <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
              Let's create something
              <br />
              <span className="gradient-text">meaningful together.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-zinc-400">
              Interested in working together or have an opportunity to discuss?
              I'd love to hear from you.
            </p>

            <Link
              href="/contact"
              className="primary-button mt-8 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Get in touch <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
