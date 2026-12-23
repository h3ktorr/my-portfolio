
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Database,
  Lock,
  Monitor,
  Palette,
  ShoppingCart,
  Sparkles,
  Store,
  UserShield,
  Wrench,
} from "lucide-react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Wix Headless",
  "Wix Stores",
  "Wix Members",
  "OAuth 2.0",
  "Zustand",
];

const features = [
  {
    icon: Store,
    title: "Curated shopping",
    description:
      "A responsive storefront for browsing menswear and womenswear collections, seasonal edits and new arrivals.",
  },
  {
    icon: ShoppingCart,
    title: "Complete cart flow",
    description:
      "Product selection, cart management and a checkout-oriented shopping experience powered by Wix e-commerce.",
  },
  {
    icon: Database,
    title: "Dynamic catalogue",
    description:
      "Product pages and category collections are populated directly from Wix, keeping catalogue content connected.",
  },
  {
    icon: Lock,
    title: "Member access",
    description:
      "Wix Members authentication supports sign-in, sign-out and account-aware interactions throughout the application.",
  },
  {
    icon: Monitor,
    title: "Responsive experience",
    description:
      "Layouts adapt across desktop and mobile, with dedicated navigation, collection menus and product presentations.",
  },
  {
    icon: Wrench,
    title: "Modular architecture",
    description:
      "Reusable collection, product, cart and navigation components keep the storefront consistent and maintainable.",
  },
];

const engineering = [
  {
    icon: Database,
    title: "Headless commerce",
    description:
      "Integrated the Wix Headless SDK to query products and collections, serving dynamic catalogue data through server components.",
  },
  {
    icon: Lock,
    title: "Authentication",
    description:
      "Used Wix Members with OAuth 2.0 and refresh-token handling for persistent, account-aware sessions.",
  },
  {
    icon: ShoppingCart,
    title: "Cart state management",
    description:
      "Combined server-sourced product data with Zustand state to manage cart interactions and provide immediate UI feedback.",
  },
  {
    icon: UserShield,
    title: "Server-side data access",
    description:
      "Used Next.js server actions and server components to keep Wix credentials and commerce queries off the client.",
  },
];

export const metadata = {
  title: "LUMINE — Project Case Study",
  description:
    "Explore LUMINE, a full-stack fashion e-commerce application built by Kelvin Achi using Next.js, TypeScript and Wix Headless.",
};

export default function LumineProjectPage() {
  return (
    <main className="min-h-screen overflow-hidden pt-20">
      {/* Hero */}
      <section className="relative grid-pattern overflow-hidden pb-16">
        <div className="hero-glow -top-40 right-[-100px]" />

        <div className="site-container relative z-10">
          <div className="mt-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="text-xs font-medium tracking-widest text-violet-200">
                FULL-STACK E-COMMERCE
              </span>
            </div>

            <h1 className="mt-7 text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              LUMINE<span className="gradient-text">.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              A modern fashion storefront built around a simple, polished
              shopping experience.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
              LUMINE brings dynamic product collections, member authentication,
              cart management and responsive navigation together in a complete
              headless e-commerce application.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://lumine2-l68m.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                View live project <ArrowUpRight size={17} />
              </a>

              <a
                href="https://github.com/h3ktorr/lumine2"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium"
              >
                View source code <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Project screenshot */}
      <section className="site-container pb-20">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#17121e] p-4 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_70%)]" />

          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl">
            <Image
              src="/lumine-screenshot.png"
              alt="LUMINE fashion storefront homepage"
              width={1600}
              height={1000}
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="relative mt-6 text-center text-xs tracking-widest text-zinc-500">
            LUMINE — FASHION E-COMMERCE STOREFRONT
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="site-container pt-8 pb-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-label">01 / OVERVIEW</p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Commerce without the friction.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400 sm:text-base">
            <p>
              LUMINE is a fashion e-commerce application built to deliver
              a complete online shopping experience. Customers can discover
              collections, explore products, manage their shopping cart and
              interact with the storefront through member accounts.
            </p>

            <p>
              Rather than relying on a static product catalogue, the
              application connects to Wix through a headless commerce
              architecture. This allows product and collection content to
              be managed independently from the frontend.
            </p>

            <p>
              The project combines a custom Next.js interface with Wix
              commerce services, authentication and client-side state
              management to create a connected shopping experience.
            </p>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mb-12">
            <p className="section-label">02 / KEY FEATURES</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              What makes LUMINE <span className="gradient-text">work.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
              A focused set of experiences designed to make fashion discovery,
              browsing and purchasing feel natural.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="glass-card rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30"
                >
                  <Icon size={25} className="text-violet-400" />

                  <h3 className="mt-6 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    {feature.description}
                  </p>
                </article>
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
            LUMINE connects a headless commerce API, member authentication,
            client-side state and server-rendered Next.js interfaces.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {engineering.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="glass-card rounded-2xl border border-white/[0.06] p-7"
              >
                <Icon size={25} className="text-violet-400" />

                <h3 className="mt-5 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] py-20">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">04 / TECHNOLOGY STACK</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Built with modern <span className="gradient-text">tools.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              The technologies used across the interface, commerce backend,
              authentication and application state.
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

          <p className="section-label mt-6">EXPLORE LUMINE</p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            Interested in what
            <span className="gradient-text"> I'm building?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-zinc-400">
            Explore the live storefront or take a closer look at the
            implementation behind the project.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://lumine2-l68m.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Visit LUMINE <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/h3ktorr/lumine2"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Source code <ArrowUpRight size={17} />
            </a>

            <Link
              href="/contact"
              className="secondary-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Contact me <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
