
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Lightbulb,
  Monitor,
  Palette,
  Sparkles,
} from "lucide-react";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
];

const highlights = [
  {
    icon: Palette,
    title: "Visual Design",
    description:
      "A focus on creating a visually engaging interface with a consistent design language and attention to detail.",
  },
  {
    icon: Monitor,
    title: "Responsive Experience",
    description:
      "An interface designed to adapt across different screen sizes and provide a consistent experience on different devices.",
  },
  {
    icon: Code2,
    title: "Modern Development",
    description:
      "Built with modern web technologies and reusable components to support maintainability and future improvements.",
  },
  {
    icon: Layers3,
    title: "User Experience",
    description:
      "Thoughtful layouts, clear navigation and interactions designed around usability and accessibility.",
  },
];

export const metadata = {
  title: "LUMINE — Project Case Study",
  description:
    "Explore LUMINE, a web development project by Kelvin Achi.",
};

export default function LumineProjectPage() {
  return (
    <main className="min-h-screen overflow-hidden pt-24">
      {/* Hero */}
      <section className="relative grid-pattern overflow-hidden py-24 sm:py-32">
        <div className="hero-glow -top-40 right-[-100px]" />

        <div className="site-container relative z-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-violet-300"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          <div className="mt-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="text-xs font-medium tracking-widest text-violet-200">
                WEB DEVELOPMENT PROJECT
              </span>
            </div>

            <h1 className="mt-7 text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              LUMINE<span className="gradient-text">.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              A digital experience built with a focus on thoughtful
              interfaces, modern web technologies and user experience.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400">
              LUMINE represents my approach to building modern web
              experiences, combining design, development and practical
              functionality into a cohesive product.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="https://github.com/h3ktorr"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Explore my GitHub <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="secondary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project visual */}
      <section className="site-container pb-20">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#17121e] p-6 sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_70%)]" />

          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#100e16] p-6 shadow-2xl sm:p-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <span className="text-2xl font-semibold tracking-wide">
                LUMINE<span className="text-violet-400">.</span>
              </span>

              <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] tracking-widest text-zinc-400">
                DIGITAL EXPERIENCE
              </span>
            </div>

            <div className="mt-8 rounded-xl bg-linear-to-br from-violet-500/25 via-purple-500/10 to-transparent p-7 sm:p-12">
              <p className="text-xs tracking-widest text-violet-200">
                CREATIVITY MEETS TECHNOLOGY
              </p>

              <div className="mt-5 h-6 w-4/5 rounded bg-white/20 sm:h-9" />
              <div className="mt-3 h-5 w-3/5 rounded bg-white/10 sm:h-7" />

              <div className="mt-8 h-9 w-32 rounded-full border border-violet-300/30 bg-violet-400/10" />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="h-16 rounded-lg border border-white/5 bg-white/[0.04] sm:h-24" />
              <div className="h-16 rounded-lg border border-white/5 bg-white/[0.04] sm:h-24" />
              <div className="h-16 rounded-lg border border-white/5 bg-white/[0.04] sm:h-24" />
            </div>
          </div>

          <p className="relative mt-6 text-center text-xs tracking-widest text-zinc-500">
            LUMINE — PROJECT CONCEPT PREVIEW
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="site-container py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-label">01 / OVERVIEW</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Bringing an idea to life.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400 sm:text-base">
            <p>
              LUMINE is one of my web development projects, built to
              explore the process of translating an idea into a functional
              digital experience.
            </p>

            <p>
              The project provides an opportunity to apply my knowledge
              of modern frontend development, component-based architecture
              and responsive interface design.
            </p>

            <p>
              It also reflects my interest in building products where
              visual presentation and practical functionality work
              together.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mb-12">
            <p className="section-label">02 / PROJECT HIGHLIGHTS</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Built with <span className="gradient-text">intention.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
              Some of the development principles reflected in this project.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-7 transition duration-300 hover:border-violet-400/30"
                >
                  <Icon size={26} className="text-violet-400" />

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
        </div>
      </section>

      {/* Development approach */}
      <section className="site-container py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">03 / DEVELOPMENT APPROACH</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Turning concepts into working experiences.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400">
            <p>
              My approach to LUMINE involved breaking the interface into
              manageable components and focusing on consistency across
              the application.
            </p>

            <p>
              I used modern web development tools to structure the project,
              implement its interface and build a foundation that can
              support future improvements.
            </p>

            <p>
              The experience reinforced the importance of maintainable
              code, responsive layouts and paying attention to the details
              that make a digital product feel complete.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">04 / TECHNOLOGIES</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Tools behind <span className="gradient-text">LUMINE.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Technologies used in the project.
            </p>
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="glass-card rounded-xl px-5 py-3 text-sm text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="site-container py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Sparkles size={28} className="mx-auto text-violet-400" />

          <p className="section-label mt-6">MORE TO EXPLORE</p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            Every project is another{" "}
            <span className="gradient-text">opportunity to grow.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-zinc-400">
            I'm always looking for new challenges, interesting ideas and
            opportunities to build useful digital products.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/projects"
              className="primary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              More projects <ArrowRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="secondary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Contact me <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
