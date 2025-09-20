import React from "react";
import { motion } from "framer-motion";
import { Download, Mail, Phone, Linkedin } from "lucide-react";

export default function AishPortfolio() {
  const nav = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "awards", label: "Awards" },
    { id: "contact", label: "Contact" },
  ];

  const skills = {
    "Programming Languages": ["C++", "Python", "C", "R"],
    "ML / DL": ["TensorFlow", "Keras", "PyTorch", "Scikit-Learn", "NLP", "Regression", "CNN", "RNN"],
    "Computer Vision": ["OpenCV", "Image Segmentation", "Classification", "Object Detection", "Pattern Recognition"],
    "LLM / RAG": ["BERT", "GPT", "Prompt Engineering", "LangChain"],
    "Data & Visualization": ["Pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn", "Power BI", "Polars", "KNIME"],
    "Databases": ["PostgreSQL", "SQL", "Pinecone", "Chroma DB"],
    "Dev & MLOps": ["Linux", "Bash", "Git", "Docker", "DBT", "MLflow", "Jira", "MLOps"],
    "Protocols": ["I2C", "SPI", "D-BUS", "CAN", "TCP/IP", "UART", "eRPC", "MQTT"],
    "Soft Skills": ["Adaptability", "Problem Solving", "Analytical Thinking", "Decision-making", "Teamwork", "Leadership", "Communication", "Agile collaboration"],
  };

  const experience = [
    {
      role: "Data Scientist",
      org: "Hochschule Luzern",
      loc: "Switzerland",
      period: "Dec 2024 – May 2025",
      bullets: [
        "Built classical + deep time-series models with Darts to forecast residential power consumption.",
        "Performed EDA, feature engineering, and MLflow experiment tracking; visualized performance across seasonal trends.",
      ],
    },
    {
      role: "Embedded Linux Software Development Engineer",
      org: "Toradex AG",
      loc: "Switzerland",
      period: "Aug 2022 – Sep 2023",
      bullets: [
        "Led integration and testing of camera modules across SoCs, improving compatibility.",
        "Managed image analysis and processing at driver/kernel levels; set up automated testing and CI/CD pipelines with GitHub and Jenkins.",
        "Followed structured software development practices: version control, unit testing, documentation.",
      ],
    },
    {
      role: "Software Engineer",
      org: "Larsen & Toubro Technology Services",
      loc: "India",
      period: "Aug 2018 – Sep 2021",
      bullets: [
        "Developed eRPC framework for automotive TCU; built MQTT client on Linux and managed SQLite database in C.",
        "Aligned technical solutions with business goals through stakeholder communication.",
        "Collaborated in a cross-functional team of four, leading to 20% faster project delivery.",
      ],
    },
  ];

  const projects = [
    {
      name: "Generating Authentic Images for Anonymization",
      period: "Oct 2023 – Apr 2024",
      details: "Built a StyleGAN pipeline (FID 30). Trained YOLOv8-OBB on self-annotated dataset, achieving >90% mAP.",
    },
    {
      name: "InsureBot – AI-driven Insurance Query Assistant",
      period: "Sep 2023",
      details: "Developed QA system using LangChain + LLaMA-2, integrated via Telegram bot. Embedded policy docs in Chroma DB for RAG.",
    },
    {
      name: "Autonomous Surgical Tools Detection",
      period: "Mar 2023 – Aug 2023",
      details: "Built MiR robot dataset; improved YOLOv8 detection to 89% mAP. Reduced manual labeling by 50% using segmentation.",
    },
    {
      name: "Sentiment Analysis by Audio",
      period: "Sep 2022 – Feb 2023",
      details: "Engineered sentiment analysis using MFCC + Chroma features from natural audio streams.",
    },
    {
      name: "Aid for Speech Impaired (ASL-to-Text)",
      period: "Jan 2018 – Jun 2018",
      details: "Built ASL-to-text translation with TensorFlow Inception V3; integrated GSM-GPS for responsiveness.",
    },
  ];

  const education = [
    {
      school: "Lucerne University of Applied Sciences and Arts",
      degree: "M.Sc. in Engineering (Data Science)",
      period: "Sep 2021 – Jul 2024",
      notes: "Courses: Text & Sequential Data, ML, Optimization, CV, Deep Learning, Data Management",
    },
    {
      school: "Visvesvaraya Technological University",
      degree: "B.E. in Electronics & Instrumentation Engineering",
      period: "Jun 2014 – Jul 2018",
      notes: "—",
    },
  ];

  const awards = [
    { name: "HackZurich – Hackathon", when: "Sep 2023" },
    { name: "Super Performer – Genesis Training (C#), L&T", when: "Jan 2018" },
    { name: "Innovative Concept Presentation, L&T (3D scanning)", when: "Jan 2018" },
    { name: "Finalist – POC Presentation, L&T (Vehicle Assistance using AI)", when: "May 2017" },
  ];

  const languages = [
    { name: "English", level: "C2" },
    { name: "Hindi", level: "C2" },
    { name: "Kannada", level: "B2" },
    { name: "German", level: "A2 (B1 in progress)" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/80 border-b border-neutral-900">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#home" className="font-bold text-emerald-400 tracking-wide">Aish</a>
          <nav className="hidden md:flex gap-6 text-sm">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-emerald-300 transition">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="https://drive.google.com/file/d/1OqxhnDESvGzIf7LnPPKIRezM6PxMXxyC/view?usp=drive_link"
            target="_blank" rel="noreferrer"
            className="rounded-full flex items-center gap-2 border px-4 py-1 text-sm hover:bg-neutral-800"
          >
            <Download className="w-4 h-4" /> CV
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-6xl px-6 pt-20 pb-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Aishwarya Kothari
        </motion.h1>
        <p className="mt-6 text-lg text-neutral-300 max-w-2xl mx-auto">
          Machine Learning Engineer | Data Science | Embedded Systems
        </p>
      </section>

      {/* About */}
      <Section id="about" title="About">
        <p className="text-neutral-300">
          Machine Learning Engineer with 3+ years of experience in developing intelligent systems across embedded, automotive, and AI. Skilled in end-to-end ML pipelines, computer vision, NLP, and LLM apps. I thrive in cross-functional collaboration and bring a structured approach to building data-driven products.
        </p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} className="rounded-2xl border border-neutral-800 p-4 hover:border-neutral-700">
              <div className="font-semibold mb-2">{cat}</div>
              <div className="flex flex-wrap gap-2">
                {items.map((i) => <span key={i} className="text-sm rounded-full bg-neutral-800 px-3 py-1">{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience">
        <div className="space-y-6">
          {experience.map((e) => (
            <div key={e.org+e.role} className="rounded-2xl border border-neutral-800 p-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div className="text-lg font-semibold">{e.role} · {e.org}</div>
                <div className="text-sm text-neutral-400">{e.period} · {e.loc}</div>
              </div>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-neutral-300">
                {e.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <motion.article key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
              className="rounded-2xl border border-neutral-800 p-6 hover:border-emerald-500/50">
              <h3 className="font-semibold text-xl">{p.name}</h3>
              <div className="text-sm text-neutral-400">{p.period}</div>
              <p className="mt-3 text-neutral-300">{p.details}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education">
        <div className="space-y-4">
          {education.map((ed) => (
            <div key={ed.school} className="rounded-2xl border border-neutral-800 p-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div className="font-semibold">{ed.degree}</div>
                <div className="text-sm text-neutral-400">{ed.period}</div>
              </div>
              <div className="text-neutral-300">{ed.school}</div>
              {ed.notes !== "—" && <div className="mt-1 text-sm text-neutral-400">{ed.notes}</div>}
            </div>
          ))}
        </div>
      </Section>

      {/* Awards & Languages */}
      <Section id="awards" title="Awards & Languages">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Awards</h3>
            <ul className="space-y-2 text-neutral-300">
              {awards.map((a) => (
                <li key={a.name} className="flex items-center justify-between">
                  <span>{a.name}</span>
                  <span className="text-sm text-neutral-400">{a.when}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Languages</h3>
            <ul className="space-y-2 text-neutral-300">
              {languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between">
                  <span>{l.name}</span>
                  <span className="text-sm text-neutral-400">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <div className="flex flex-col gap-4 items-start text-neutral-300">
          <a href="mailto:aishwaryakothari47@gmail.com" className="flex items-center gap-2 hover:text-emerald-300"><Mail className="w-5 h-5" /> aishwaryakothari47@gmail.com</a>
          <a href="tel:+918660937697" className="flex items-center gap-2 hover:text-emerald-300"><Phone className="w-5 h-5" /> (+91) 86609 37697</a>
          <a href="https://www.linkedin.com/in/aishwaryakothari" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-300"><Linkedin className="w-5 h-5" /> /in/aishwaryakothari</a>
        </div>
      </Section>

      <footer className="mt-20 py-10 border-t border-neutral-900 text-center text-sm text-neutral-500">© {new Date().getFullYear()} Aishwarya Kothari • Built with React, Tailwind & Framer Motion</footer>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8 text-emerald-300">{title}</h2>
      {children}
    </section>
  );
}
