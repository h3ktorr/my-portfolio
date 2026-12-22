
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
} from "lucide-react";

const email = "kellywizy09@gmail.com";

export const metadata = {
  title: "Contact Me",
  description:
    "Get in touch with Kelvin Achi for full-stack development opportunities, collaborations, and interesting projects.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pt-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-125 w-125 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="site-container">
        {/* Hero */}
        <section className="relative flex min-h-[75vh] flex-col items-center justify-center py-24 text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            <MessageCircle size={15} />
            Let's build something together
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-violet-400">
            Get in touch
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Have a project in mind?
            <span className="gradient-text block">
              Let's talk.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
            I'm always open to discussing new opportunities, interesting
            projects, and collaborations. Whether you have an idea to bring
            to life or simply want to connect, I'd love to hear from you.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={`mailto:${email}?subject=Let's%20work%20together`}
              className="primary-button inline-flex items-center gap-3"
            >
              <Mail size={18} />
              Send me an email
              <ArrowUpRight size={17} />
            </a>

            <Link
              href="/projects"
              className="secondary-button inline-flex items-center gap-2"
            >
              Explore my work
              <ArrowRight size={17} />
            </Link>
          </div>

          <a
            href="#contact-details"
            aria-label="Scroll to contact details"
            className="absolute bottom-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-violet-400/40 hover:text-violet-300"
          >
            <ArrowDown size={18} />
          </a>
        </section>

        {/* Contact details */}
        <section
          id="contact-details"
          className="border-t border-white/10 py-24"
        >
          <div className="mb-12 text-center">
            <p className="section-label">CONTACT DETAILS</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Choose how to connect
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/50">
              The best way to reach me is through email. You can also explore
              my work and repositories on GitHub.
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
            {/* Email card */}
            <a
              href={`mailto:${email}`}
              className="glass-card group rounded-2xl border border-white/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <Mail size={23} />
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Email</h3>
                <ArrowUpRight
                  size={20}
                  className="text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              <p className="mt-3 break-all text-sm text-white/50">
                {email}
              </p>

              <p className="mt-6 text-sm font-medium text-violet-300">
                Send an email
              </p>
            </a>

            {/* GitHub card */}
            <a
              href="https://github.com/h3ktorr"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group rounded-2xl border border-white/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                {/* <Github size={23} /> */}
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">GitHub</h3>
                <ArrowUpRight
                  size={20}
                  className="text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                />
              </div>

              <p className="mt-3 text-sm text-white/50">
                github.com/h3ktorr
              </p>

              <p className="mt-6 text-sm font-medium text-violet-300">
                Explore my repositories
              </p>
            </a>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-br from-violet-500/15 via-purple-500/5 to-transparent px-6 py-16 text-center sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/15 blur-[90px]" />

            <p className="section-label">ONE LAST THING</p>

            <h2 className="relative mt-5 text-3xl font-bold sm:text-4xl">
              Good ideas start with a conversation.
            </h2>

            <p className="relative mx-auto mt-5 max-w-xl leading-7 text-white/55">
              Have an opportunity, a question, or an idea you'd like to
              discuss? My inbox is always open.
            </p>

            <a
              href={`mailto:${email}?subject=Hello%20Kelvin`}
              className="primary-button relative mt-8 inline-flex items-center gap-3"
            >
              Let's connect
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
