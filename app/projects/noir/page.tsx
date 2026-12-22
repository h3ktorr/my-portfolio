
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Blocks,
  Database,
  Globe,
  LockKeyhole,
  MessageCircle,
  Radio,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Prisma",
  "MySQL",
  "Clerk",
  "Socket.IO",
  "React Query",
  "ImageKit",
];

const features = [
  {
    icon: Users,
    title: "Social feed and interactions",
    description:
      "A personalized feed with posts, comments, likes, saved posts, following and user profiles.",
  },
  {
    icon: MessageCircle,
    title: "Real-time messaging",
    description:
      "Private and group conversations with typing indicators, online presence and read receipts.",
  },
  {
    icon: Radio,
    title: "Stories",
    description:
      "A story experience supporting image and video uploads, viewing, audience controls and view tracking.",
  },
  {
    icon: Zap,
    title: "Live notifications",
    description:
      "A notification system with unread counts, read status management and real-time updates.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy and safety",
    description:
      "Blocking, reporting and audience restrictions designed to protect user interactions and content visibility.",
  },
  {
    icon: Globe,
    title: "NOIR Daily dashboard",
    description:
      "A live information dashboard bringing together weather, news, technology updates, cryptocurrency prices and inspiration.",
  },
];

const engineering = [
  {
    icon: LockKeyhole,
    title: "Authentication",
    description:
      "Integrated Clerk authentication, custom sign-in and sign-up experiences, protected application routes and webhook-based user synchronization.",
  },
  {
    icon: Database,
    title: "Data management",
    description:
      "Used Prisma and MySQL to model relationships between users, posts, comments, likes, follows, notifications, messages and other application data.",
  },
  {
    icon: Radio,
    title: "Real-time infrastructure",
    description:
      "Integrated Socket.IO for messaging, presence, typing indicators and live notification events, with authenticated socket connections.",
  },
  {
    icon: Blocks,
    title: "Media and API integration",
    description:
      "Integrated ImageKit for media uploads and external APIs for the NOIR Daily dashboard, with caching for frequently requested data.",
  },
];

export const metadata = {
  title: "NOIR — Project Case Study",
  description:
    "Explore how Kelvin Achi built NOIR, a full-stack social application using Next.js, TypeScript, Prisma, MySQL and Socket.IO.",
};

export default function NoirProjectPage() {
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
                FULL-STACK APPLICATION
              </span>
            </div>

            <h1 className="mt-7 text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              NOIR<span className="gradient-text">.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              A modern social application built to bring people together
              through content, conversations and real-time interactions.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400">
              Designed and developed as a full-stack engineering project,
              NOIR combines social networking features with real-time
              communication, media management and a personalized daily
              information dashboard.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="https://github.com/h3ktorr/noir"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                View source code <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="secondary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Discuss this project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project visual */}
      <section className="site-container pb-20">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#100d18] p-6 sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.18),transparent_70%)]" />

          <div className="relative mx-auto max-w-4xl rounded-xl border border-white/10 bg-[#0b0a10] p-5 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <span className="text-xl font-bold tracking-widest">
                NOIR<span className="text-violet-400">.</span>
              </span>

              <span className="text-xs text-zinc-500">
                SOCIAL EXPERIENCE
              </span>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-[1fr_220px]">
              <div className="space-y-5">
                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-violet-400/20" />
                    <div className="space-y-2">
                      <div className="h-2.5 w-24 rounded bg-white/20" />
                      <div className="h-2 w-16 rounded bg-white/10" />
                    </div>
                  </div>

                  <div className="h-3 w-4/5 rounded bg-white/10" />
                  <div className="mt-3 h-3 w-3/5 rounded bg-white/[0.06]" />
                  <div className="mt-5 h-32 rounded-lg border border-violet-400/10 bg-violet-500/10 sm:h-48" />

                  <div className="mt-5 flex gap-5">
                    <div className="h-2 w-12 rounded bg-white/10" />
                    <div className="h-2 w-12 rounded bg-white/10" />
                    <div className="h-2 w-12 rounded bg-white/10" />
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                  <div className="h-3 w-2/5 rounded bg-white/10" />
                  <div className="mt-4 h-3 w-full rounded bg-white/[0.06]" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-white/[0.06]" />
                </div>
              </div>

              <div className="hidden space-y-4 md:block">
                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <div className="mb-4 h-3 w-20 rounded bg-violet-400/30" />
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="mb-4 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-white/10" />
                      <div className="h-2 w-20 rounded bg-white/10" />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <div className="h-3 w-24 rounded bg-violet-400/30" />
                  <div className="mt-5 h-14 rounded-lg bg-white/5" />
                  <div className="mt-3 h-14 rounded-lg bg-white/5" />
                </div>
              </div>
            </div>
          </div>

          <p className="relative mt-6 text-center text-xs tracking-widest text-zinc-500">
            NOIR — SOCIAL APPLICATION CONCEPT PREVIEW
          </p>
        </div>
      </section>

      {/* Project overview */}
      <section className="site-container py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-label">01 / OVERVIEW</p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              More than a social feed.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400 sm:text-base">
            <p>
              NOIR was built to explore what goes into creating a complete
              social platform, from user authentication and content
              management to real-time messaging and notifications.
            </p>

            <p>
              Instead of focusing on a single feature, the project brings
              together multiple interconnected systems that work as one
              application.
            </p>

            <p>
              A key part of the project was making sure that user
              interactions, data relationships, media uploads and privacy
              rules worked together consistently.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mb-12">
            <p className="section-label">02 / KEY FEATURES</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              What makes NOIR <span className="gradient-text">work.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
              A collection of interconnected features designed to deliver
              a complete social application experience.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="glass-card rounded-2xl p-7 transition duration-300 hover:border-violet-400/30"
                >
                  <Icon size={26} className="text-violet-400" />

                  <h3 className="mt-6 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering */}
      <section className="site-container py-20">
        <div className="mb-12">
          <p className="section-label">03 / UNDER THE HOOD</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            The engineering <span className="gradient-text">behind it.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400">
            Building NOIR involved connecting several technologies and
            designing systems that support the application's core
            functionality.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {engineering.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="glass-card rounded-2xl p-7">
                <Icon size={26} className="text-violet-400" />

                <h3 className="mt-5 text-lg font-semibold">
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

      {/* Technology stack */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">04 / TECHNOLOGY STACK</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Built with modern <span className="gradient-text">tools.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              The technologies used to build the frontend, backend,
              database, authentication and real-time functionality.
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

      {/* Challenges and learning */}
      <section className="site-container py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">05 / CHALLENGES</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Making different systems work together.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400">
            <p>
              One of the biggest engineering challenges was coordinating
              different parts of the application while keeping the user
              experience consistent.
            </p>

            <p>
              Real-time communication required a separate Socket.IO server,
              authenticated connections and careful handling of connection
              state. Database relationships also had to support complex
              interactions such as follows, blocks, notifications and
              conversations.
            </p>

            <p>
              Working through these challenges strengthened my understanding
              of full-stack architecture, authentication, data modelling,
              API security and the importance of testing features together
              rather than in isolation.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="site-container pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#151020] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -top-40 left-1/2 h-75 w-125 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

          <div className="relative z-10">
            <p className="section-label">EXPLORE MORE</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Interested in what
              <br />
              <span className="gradient-text">I'm building?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-zinc-400">
              Explore more of my work or get in touch to discuss a project
              or opportunity.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/projects"
                className="primary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                More projects <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="secondary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
