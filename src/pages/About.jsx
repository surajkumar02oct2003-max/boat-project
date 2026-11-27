


import { useState } from "react";
import {
  Anchor,
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
//   Instagram,
//   Linkedin,
} from "lucide-react";

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    title: "The people behind the work",
    number: "01",
  },
  {
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
    title: "Ideas brought to life",
    number: "02",
  },
  {
    image:
      "https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?auto=format&fit=crop&w=1200&q=85",
    title: "A little chaos, a lot of craftsss",
    number: "03",
  },
  {
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    title: "Making every detail count",
    number: "04",
  },
];

const team = [
  "Marketers",
  "Copywriters",
  "Thinkers",
  "Social Media Enthusiasts",
  "Visual Designers",
];

const process = [
  {
    number: "01",
    title: "Decode the brand",
    description:
      "Brand positioning and strategy that defines who the brand is and who it speaks to.",
  },
  {
    number: "02",
    title: "Shape the identity",
    description:
      "Brand identity, visual language and tone of voice that carry the story consistently.",
  },
  {
    number: "03",
    title: "Create across media",
    description:
      "Design, campaigns and content built from one thoughtful brand system.",
  },
  {
    number: "04",
    title: "Amplify and grow",
    description:
      "Content creation, creative consulting and collaboration to build lasting connection.",
  },
];

function SectionLabel({ number, children }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[2px] text-slate-500">
      <span>
        {number} / {children}
      </span>

      <span className="h-px w-12 bg-slate-300" />
    </div>
  );
}

function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Studio", href: "#studio" },
    { name: "Our Work", href: "#work" },
    { name: "Our People", href: "#people" },
    { name: "Process", href: "#process" },
  ];

  return (
    <main className="overflow-hidden">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-cream">
        <div className="mx-auto flex h-[78px] max-w-[1500px] items-center justify-between px-5 md:px-10 lg:px-20">

          <a
            href="#home"
            className="flex items-center gap-3"
            onClick={closeMenu}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full border border-white/40">
              <Anchor size={22} />
            </div>

            <div className="font-display text-sm font-semibold leading-4 tracking-[2px]">
              CULTRE
              <br />
              BOAT<span className="text-orange">.</span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-white/70 transition hover:text-orange"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-sm bg-orange px-5 py-3 text-sm font-semibold text-navy transition hover:bg-cream"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md p-2 text-cream md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } border-t border-white/10 bg-navy px-5 pb-6 md:hidden`}
        >
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm text-white/80"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 rounded-sm bg-orange py-3 font-semibold text-navy"
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[650px] flex-col justify-between overflow-hidden bg-navy px-5 py-16 text-cream md:min-h-[700px] md:px-10 md:py-20 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-40 top-40 h-[400px] w-[400px] rounded-full border border-white/10 md:h-[550px] md:w-[550px]" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[2px] text-muted">
            <span className="h-px w-8 bg-orange" />
            Independent Creative Studio
            <span className="ml-auto">CB / 01</span>
          </div>

          <h1 className="mt-14 max-w-6xl font-display text-[clamp(3.5rem,10vw,9rem)] font-bold uppercase leading-[0.95] tracking-tight">
            Everybody loves
            <br />
            <span className="font-normal italic text-orange">
              a good story.
            </span>
            <br />
            We love to
            <br className="sm:hidden" />{" "}
            <span className="relative inline-block">
              build them.
              <span className="absolute -bottom-2 left-0 h-1.5 w-full -rotate-2 bg-orange" />
            </span>
          </h1>
        </div>

        <div className="relative z-10 mt-16 flex items-end justify-between">
          <p className="max-w-xs text-sm leading-7 text-white/70 md:text-base">
            We turn curious thinking into meaningful brand experiences.
          </p>

          <a
            href="#studio"
            className="grid h-14 w-14 place-items-center rounded-full border border-white/50 transition hover:border-orange hover:bg-orange hover:text-navy"
            aria-label="Scroll to studio"
          >
            <ArrowDownRight size={26} />
          </a>
        </div>

        <div className="mt-10 hidden font-mono text-[10px] tracking-[3px] text-white/40 sm:block">
          STRATEGY · DESIGN · STORIES
        </div>
      </section>

      {/* ABOUT STUDIO */}
      <section
        id="studio"
        className="bg-cream px-5 py-20 text-navy md:px-10 md:py-28 lg:px-20"
      >
        <SectionLabel number="01">Who are we</SectionLabel>

        <div className="mt-14 grid gap-8 md:ml-[12%] md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="font-display text-5xl font-semibold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">
            We're a creative
            <br />
            studio with
            <br />
            <span className="text-orange">something to say.</span>
          </h2>

          <div>
            <p className="text-sm leading-8 text-slate-600 md:text-base">
              We bring strategy, design and digital creation together
              to make brands feel more human. Close collaboration,
              brave ideas and meaningful experiences are at the heart
              of everything we do.
            </p>

            <a
              href="#process"
              className="mt-7 inline-flex items-center gap-3 border-b border-slate-400 pb-3 text-sm font-semibold transition hover:text-orange"
            >
              Get to know our approach
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* BEHIND THE SCENES */}
      <section
        id="work"
        className="bg-[#E8E5DC] px-5 py-16 text-navy md:px-10 md:py-20 lg:px-20"
      >
        <SectionLabel number="02">Behind the scenes</SectionLabel>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {gallery.map((item, index) => (
            <figure
              key={item.number}
              className={`group relative overflow-hidden ${
                index === 0 || index === 3
                  ? "sm:row-span-2"
                  : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                  index === 0 || index === 3
                    ? "aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[450px]"
                    : "aspect-[16/10]"
                }`}
              />

              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-sm font-semibold text-white">
                <span className="font-mono text-xs text-orange">
                  {item.number}
                </span>

                {item.title}

                <ArrowUpRight
                  size={18}
                  className="ml-auto transition group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-wider text-slate-500 sm:flex-row">
          <span>Good work is never a one-person show.</span>
          <span>Our creative world ↘</span>
        </div>
      </section>

      {/* OUR PEOPLE */}
      <section
        id="people"
        className="bg-navy px-5 py-20 text-cream md:px-10 md:py-28 lg:px-20"
      >
        <SectionLabel number="03">Our people</SectionLabel>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          <h2 className="font-display text-5xl font-semibold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">
            Different
            <br />
            minds.
            <br />
            <span className="text-muted">One shared</span>
            <br />
            curiosity.
          </h2>

          <div>
            <div className="flex flex-wrap gap-2">
              {team.map((person) => (
                <span
                  key={person}
                  className="rounded-full border border-white/25 px-4 py-3 text-[10px] uppercase tracking-wide transition hover:border-orange hover:text-orange sm:text-xs"
                >
                  {person}
                </span>
              ))}
            </div>

            <p className="mt-8 max-w-lg text-sm leading-8 text-white/70 md:text-base">
              We're a team of makers and communicators. We listen
              closely, challenge kindly and bring the right people
              into every project.
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="mt-20 grid grid-cols-3 gap-4 border-t border-white/20 pt-8 md:mt-28">
          <div>
            <h3 className="font-display text-5xl font-semibold sm:text-7xl">
              10<span className="text-orange">+</span>
            </h3>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted sm:text-xs">
              Years of ideas
            </p>
          </div>

          <div>
            <h3 className="font-display text-5xl font-semibold sm:text-7xl">
              50<span className="text-orange">+</span>
            </h3>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted sm:text-xs">
              Brands served
            </p>
          </div>

          <div>
            <h3 className="font-display text-5xl font-semibold sm:text-7xl">
              ∞
            </h3>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted sm:text-xs">
              Stories to tell
            </p>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section
        id="process"
        className="bg-cream px-5 py-20 text-navy md:px-10 md:py-28 lg:px-20"
      >
        <SectionLabel number="04">How we work</SectionLabel>

        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-5xl font-semibold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">
            From first thought
            <br />
            to <span className="text-orange">lasting impact.</span>
          </h2>

          <p className="text-sm leading-7 text-slate-500">
            Clear thinking. Good energy.
            <br />
            Work that works in the real world.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <article
              key={step.number}
              className="group relative border-b border-slate-300 py-7 pr-5 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-mono text-xs text-orange">
                {step.number}
              </span>

              <ArrowUpRight
                size={20}
                className="absolute right-5 top-7 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange lg:right-6"
              />

              <h3 className="mt-8 font-display text-2xl font-semibold uppercase">
                {step.title}
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-orange px-5 py-20 text-navy md:px-10 md:py-28 lg:px-20"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[2px]">
            05 / Have a good one?
          </span>

          <span className="text-4xl">✳</span>
        </div>

        <h2 className="mt-14 font-display text-6xl font-semibold uppercase leading-[0.95] sm:text-7xl lg:text-9xl">
          Let's make
          <br />
          <span className="font-normal italic text-cream">
            something matter.
          </span>
        </h2>

        <a
          href="mailto:hello@cultreboat.com"
          className="mt-10 flex w-full max-w-sm items-center justify-between border border-navy/40 px-5 py-4 text-sm font-semibold transition hover:bg-navy hover:text-cream"
        >
          Start a conversation
          <ArrowUpRight size={20} />
        </a>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-navy/20 pt-5 font-mono text-[10px] sm:flex-row">
          <span>Independent minds. Collective magic.</span>
          <a href="#home" className="hover:underline">
            Back to top ↑
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col gap-5 bg-[#102C39] px-5 py-7 text-white/70 sm:flex-row sm:items-center sm:justify-between md:px-10 lg:px-20">
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-wider text-white"
        >
          CULTRE BOAT<span className="text-orange">.</span>
        </a>

        <p className="font-mono text-[10px]">
          © 2026 Cultre Boat Studio
        </p>

        <div className="flex gap-4">
          <a
            href="#"
            aria-label="Instagram"
            className="transition hover:text-orange"
          >
            {/* <Instagram size={18} /> */}
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="transition hover:text-orange"
          >
            {/* <Linkedin size={18} /> */}
          </a>
        </div>
      </footer>
    </main>
  );
}

export default About;
