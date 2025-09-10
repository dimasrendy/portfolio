import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Phone,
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
      className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:py-28"
    >
      <motion.div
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
      </motion.div>
    </section>
  );
}

export default function Portfolio() {
  const experiences = useMemo(
    () => [
      {
        company: "MyEduSolve",
        location: "Jakarta, Indonesia (WFH)",
        role: "Front End Developer",
        period: "Jun 2022 – Dec 2022 (Intern) • Dec 2022 – Present (Full-time)",
        bullets: [
          "Migrated core features from React to Next.js, significantly improving performance and SEO visibility.",
          "Implemented new features while efficiently resolving bugs to ensure smooth application functionality.",
          "Translated UI/UX designs into a refreshed main landing page and blog for MyEduSolve, enhancing overall user experience.",
          "Developed and launched multiple landing pages for flagship programs such as the Conference of Educators, Bootcamps, Our Team, Our Mentors, Free Trial, and more.",
        ],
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
    "React",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "Figma",
    "Jira",
    "Git",
    "SCSS",
    "JavaScript",
    "HTML",
    "CSS",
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
    {
      label: "Phone",
      href: "tel:+6282389372989",
      icon: Phone,
      text: "+62 823 8937 2989",
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0a0a] text-white antialiased">
      {/* Glow / gradient background accents */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/10 to-transparent blur-3xl" />
        <div className="absolute right-[-10%] top-1/3 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-indigo-500/20 to-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-fuchsia-500/10 to-cyan-400/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-6 backdrop-blur supports-[backdrop-filter]:bg-black/20">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-white" />
            <span className="text-sm font-semibold tracking-tight text-white/90">
              Dimas Rendy Febianto
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#experience" className="hover:text-white">
              Experience
            </a>
            <a href="#education" className="hover:text-white">
              Education
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
          <a
            href="/CV-Dimas.pdf"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-20 sm:pt-28"
      >
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <motion.div initial="hidden" animate="visible" variants={fadeIn}>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <Chip>Front‑End Developer</Chip>
                <Chip>React • Next.js • Tailwind</Chip>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Dimas Rendy <span className="text-white/60">Febianto</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                A 28‑year‑old engineer with 2.5+ years in Front‑End (after 4
                years in IT Support). Passionate about coding and
                problem-solving, I embrace every challenge as an opportunity to
                grow.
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
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white"
                >
                  Get in touch
                </a>
              </div>
            </motion.div>
          </div>
          <div className="md:col-span-5">
            <motion.div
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" kicker="About" title="From IT Support to Front‑End">
        <div className="grid gap-8 md:grid-cols-12">
          <motion.p
            className="md:col-span-7 text-white/70 leading-relaxed"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            I transitioned from IT Support into software development and now
            focus on building responsive, accessible, and performant interfaces.
            I enjoy solving product problems and translating design into
            production‑ready code with React, Next.js, and Tailwind.
          </motion.p>
          <motion.div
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
                  <p>Indonesia (WIB)</p>
                </div>
                <div>
                  <p className="text-white/50">Experience</p>
                  <p>2.5+ years Front‑End</p>
                </div>
                <div>
                  <p className="text-white/50">Background</p>
                  <p>4 years IT Support</p>
                </div>
                <div>
                  <p className="text-white/50">Focus</p>
                  <p>React • Next.js • UI</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" kicker="Experience" title="What I've done">
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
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
              <ul className="mt-4 grid list-disc gap-2 pl-6 text-white/75">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Education & Certifications */}
      <Section id="education" kicker="Education" title="Learning never stops">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {education.map((e, i) => (
              <motion.div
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
              </motion.div>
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
      <Section id="projects" kicker="Projects" title="Selected work">
        <div className="grid gap-6 md:grid-cols-2">
          {projects?.map((n, i) => (
            <motion.a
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
            </motion.a>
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
          {contacts.map(({ label, href, icon: Icon, text }, i) => (
            <motion.a
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06]"
              custom={i}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-white/60">{label}</p>
                <p className="font-medium">{text}</p>
              </div>
            </motion.a>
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
