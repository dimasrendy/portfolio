import { useMemo } from "react";
import { motion as Motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Download,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Code2,
  Globe2,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-sm text-white/80 shadow-sm backdrop-blur-sm">
      {children}
    </span>
  );
}

function Section({ id, kicker, title, children }) {
  return (
    <section
      id={id}
      className="relative mx-auto w-full max-w-6xl scroll-mt-28 px-6 py-24 sm:py-28 md:scroll-mt-16"
    >
      <Motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionReveal}
        className="space-y-6"
      >
        {kicker && (
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/60">
            {kicker}
          </p>
        )}
        {title && (
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        <div className="pt-2">{children}</div>
      </Motion.div>
    </section>
  );
}

const academyProjects = [
  {
    name: "Tilik",
    title: "Landfill hotspot monitoring",
    description:
      "Contributed to product research and operator workflows for an iPad and iPhone app that helps landfill crews verify thermal hotspots from drone surveys. Built DJI RGB photo capture, quality review, and post-flight downloads with metadata and error handling.",
  },
  {
    name: "Footsal",
    title: "Real-time solo futsal training",
    description:
      "Combined AVFoundation, Vision body-pose estimation, and Core ML ball detection for on-device drills. Built adaptive targets, collision scoring, audio prompts, and local performance history.",
  },
  {
    name: "Edict",
    title: "AI-assisted microlearning",
    description:
      "Built a SwiftUI video learning flow with contextual quizzes and AI tutoring. Developed creator tools for speech transcription, quiz generation, media upload, and publishing with Supabase-backed user data.",
  },
  {
    name: "isitrain",
    title: "Route-aware rain forecasting",
    description:
      "Matched points along a MapKit route with WeatherKit forecasts at estimated arrival times. Refreshed forecasts during a trip as the route, ETA, or weather changed.",
  },
  {
    name: "Kopi Juang",
    title: "Guided coffee sensory training",
    description:
      "Designed and built a three-stage coffee cupping flow with contextual hints for beginners. Used SwiftData to persist session history and a Flavor Atlas.",
  },
  {
    name: "Stickify",
    title: "On-device task planning",
    description:
      "Designed the Challenge 4 interface and interactions in Sketch, then prototyped editable task plans with Apple Foundation Models. Added rules to keep generated plans grounded in the user's stated deadlines and requirements.",
  },
];

const navigation = [
  ["about", "About"],
  ["experience", "Experience"],
  ["academy", "Academy"],
  ["education", "Education"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Portfolio() {
  const experiences = useMemo(
    () => [
      {
        company: "MyEduSolve",
        location: "Jakarta, Indonesia (Remote)",
        role: "Front End Developer",
        period: "Jun 2022 – Dec 2026",
        progression: "Internship from Jun 2022 · Full-time from Dec 2022",
        bullets: [
          "Migrated core React features to Next.js, improving performance and SEO and contributing to a 20% increase in organic traffic.",
          "Optimized features to reduce page load time by 30%. Redesigned the main landing page and blog, contributing to a 15% increase in average session duration.",
          "Built campaign landing pages for conferences, bootcamps, free trials, and mentor programs that supported hundreds of leads and registrations.",
          "Worked with backend engineers, product managers, designers, and data analysts to turn requirements into features and resolve integration issues.",
        ],
        featuredProject: {
          name: "Edition Padel",
          stack: "React Native · TypeScript · Android and iOS",
          bullets: [
            "Built and shipped live match scoring, tournaments, a coaching marketplace and coach portal, and Midtrans payments. Iterated through 20 Android release builds on Google Play.",
            "Designed the typed API layer and used TanStack Query for server state. Added an autosave queue to persist assessment edits in order.",
            "Integrated email and Google sign-in, Firebase push notifications, and deep links. Fixed notification routing when the app was closed and improved large uploads with client-side image compression and size limits.",
          ],
        },
      },
      {
        company: "Swadharma Duta Data",
        location: "Tanjung Pinang, Indonesia",
        role: "IT Support Engineer",
        period: "Aug 2019 – Aug 2020",
        bullets: [
          "Provided technical support for users with computer and application issues.",
          "Ensured all installed applications met office standards at Bank BTN.",
          "Installed, maintained, and troubleshot computers, laptops, and network devices.",
          "Monitored network performance to ensure stability and security.",
        ],
      },
      {
        company: "Putera Batam University",
        location: "Batam, Indonesia",
        role: "IT Support Engineer",
        period: "Aug 2015 – Aug 2018",
        bullets: [
          "Provided technical support for users with computer and application issues.",
          "Ensured office computers, laptops, networks, and CCTV systems operated smoothly.",
          "Installed, maintained, and troubleshot computers, laptops, CCTV, and network devices.",
        ],
      },
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: "Polling Apps",
        description:
          "A lightweight polling system that allows users to create, share, and vote on polls in real-time.",
        url: "https://lets-us-vote.netlify.app/",
        image: "/polling-apps.png",
      },
      {
        title: "Plays Pokemon",
        description:
          "Interactive plays using PokeAPI. Catch, evaluate and play a small guessing game.",
        url: "https://plays-pokemon.netlify.app/",
        image: "/plays-pokemon.png",
      },
    ],
    []
  );

  const education = [
    {
      school: "Politeknik Negeri Batam",
      place: "Batam, Indonesia",
      degree: "Diploma of Informatics Engineering (GPA 3.58)",
      period: "Aug 2015 – Oct 2018",
    },
    {
      school: "Information Technology Specialist – JavaScript",
      place: "",
      degree: "Certification",
      period: "2023",
    },
    {
      school:
        "Web Developer VSGA x Kominfo with Politeknik Negeri Batam (Online)",
      place: "",
      degree: "Non-Degree; Coding",
      period: "2020",
    },
    {
      school: "HTML, CSS, JavaScript OA x Kominfo with Progate (Online)",
      place: "",
      degree: "Non-Degree; Coding",
      period: "2020",
    },
  ];

  const tools = [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "React Native",
    "Tailwind CSS",
    "Swift",
    "SwiftUI",
    "SwiftData",
    "Xcode",
    "Supabase",
    "Sketch",
    "Figma",
    "Jira",
    "Git",
  ];

  const certifications = [
    "Web Developer – VSGA x Politeknik Negeri Batam",
    "HTML, CSS, JavaScript – Progate",
    "Information Technology Specialist – JavaScript",
  ];

  const contacts = [
    {
      label: "Email",
      href: "mailto:dimasrendy55@gmail.com",
      icon: Mail,
      text: "dimasrendy55@gmail.com",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dimasrendyf",
      icon: Linkedin,
      text: "linkedin.com/in/dimasrendyf",
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0a0a0a] text-white antialiased">
      {/* Glow / gradient background accents */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/10 to-transparent blur-3xl" />
        <div className="absolute right-[-10%] top-1/3 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-indigo-500/20 to-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-fuchsia-500/10 to-cyan-400/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-6 backdrop-blur supports-[backdrop-filter]:bg-black/20">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3">
          <a href="#home" className="flex items-center gap-2">
            <div className="hidden h-6 w-6 rounded-full bg-white sm:block" />
            <span className="text-sm font-semibold tracking-tight text-white/90">
              Dimas Rendy Febianto
            </span>
          </a>
          <nav aria-label="Portfolio" className="order-last flex basis-full flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70 md:order-none md:basis-auto">
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="/CV-Dimas.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto w-full max-w-6xl scroll-mt-28 px-6 pb-10 pt-20 sm:pt-28 md:scroll-mt-16"
      >
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Motion.div initial="hidden" animate="visible" variants={fadeIn}>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <Chip>Frontend Developer</Chip>
                <Chip>React · React Native · SwiftUI</Chip>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Dimas Rendy <span className="text-white/60">Febianto</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                I build web and mobile products from Batam, Indonesia. I bring
                4+ years of professional frontend experience and hands-on native
                iOS development from Apple Developer Academy.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  View Projects{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#academy"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white"
                >
                  Explore my Academy journey
                </a>
              </div>
            </Motion.div>
          </div>
          <div className="md:col-span-5">
            <Motion.div
              className="relative mx-auto aspect-[4/5] w-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-2 backdrop-blur"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-full w-full items-center justify-center rounded-2xl">
                <img
                  src="/photo-dimas.png"
                  alt="photo dimas"
                  className="h-full w-full object-cover object-center rounded-2xl"
                />
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" kicker="About" title="From IT support to web and mobile">
        <div className="grid gap-8 md:grid-cols-12">
          <Motion.p
            className="md:col-span-7 text-white/70 leading-relaxed"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            I spent four years in IT support before moving into frontend
            development at MyEduSolve. Working with product, design, and backend
            teams, I built responsive interfaces in React and Next.js and shipped
            a cross-platform app with React Native. At Apple Developer Academy,
            I took that experience into native iOS development with Swift and SwiftUI.
          </Motion.p>
          <Motion.div
            className="md:col-span-5"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="grid grid-cols-2 gap-4 text-sm text-white/80">
                <div>
                  <p className="text-white/50">Based in</p>
                  <p>Batam, Indonesia</p>
                </div>
                <div>
                  <p className="text-white/50">Experience</p>
                  <p>4+ years in frontend</p>
                </div>
                <div>
                  <p className="text-white/50">Background</p>
                  <p>4 years IT Support</p>
                </div>
                <div>
                  <p className="text-white/50">Focus</p>
                  <p>Web and mobile UI</p>
                </div>
              </div>
            </div>
          </Motion.div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Work experience">
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <Motion.div
              key={exp.company}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              custom={idx}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-white/70">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-white/60">{exp.period}</p>
              </div>
              {exp.progression && (
                <p className="mt-4 text-sm text-white/60">{exp.progression}</p>
              )}
              <ul className="mt-4 grid list-disc gap-2 pl-6 text-white/75">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {exp.featuredProject && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="font-semibold">{exp.featuredProject.name}</h4>
                  <p className="mt-1 text-sm text-white/60">{exp.featuredProject.stack}</p>
                  <ul className="mt-3 grid list-disc gap-2 pl-6 text-white/75">
                    {exp.featuredProject.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </Section>

      <Section id="academy" kicker="Cohort 7 · 2026" title="Apple Developer Academy">
        <p className="max-w-3xl leading-relaxed text-white/70">
          I joined the Academy to learn how to build for Apple platforms. Across
          six native iOS projects, I used Swift and SwiftUI to turn research and
          prototypes into working app features, from helping field teams review
          drone imagery to building on-device computer vision drills.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {academyProjects.map(({ name, title, description }) => (
            <article key={name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="mt-1 text-sm font-medium text-white/80">{title}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Education & Certifications */}
      <Section id="education" kicker="Education" title="Learning never stops">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {education.map((e, i) => (
              <Motion.div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-base font-semibold">{e.school}</p>
                    <p className="text-sm text-white/70">{e.degree}</p>
                    <p className="text-xs text-white/50">
                      {e.period} {e.place && `• ${e.place}`}
                    </p>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Code2 className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold">Certifications</h3>
              </div>
              <ul className="grid gap-2 pl-5 text-white/75">
                {certifications.map((c, i) => (
                  <li key={i} className="list-disc">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Globe2 className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold">Tools & Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((t, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Web side projects">
        <div className="grid gap-6 md:grid-cols-2">
          {projects?.map((n, i) => (
            <Motion.a
              key={n?.title}
              target="_blank"
              href={n?.url}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              custom={i}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="aspect-[16/9] w-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]">
                <img
                  className="w-full h-full"
                  src={n?.image}
                  alt={`${n?.title} image`}
                />
              </div>
              <div className="flex items-center justify-between p-5 gap-2">
                <div>
                  <h3 className="font-semibold">{n?.title}</h3>
                  <p className="text-sm text-white/60">{n?.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 opacity-60 transition-transform group-hover:translate-x-1" />
              </div>
            </Motion.a>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        kicker="Contact"
        title="Let's build something great"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {contacts.map((contact, i) => (
            <Motion.a
              key={contact.label}
              href={contact.href}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06]"
              custom={i}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <contact.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-white/60">{contact.label}</p>
                <p className="font-medium">{contact.text}</p>
              </div>
            </Motion.a>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8 text-sm text-white/50">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Dimas Rendy Febianto. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:dimasrendy55@gmail.com"
              className="hover:text-white"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/dimasrendyf"
              className="hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
