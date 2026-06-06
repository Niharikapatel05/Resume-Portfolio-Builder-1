import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, ExternalLink, Code2, Camera, ChevronRight, Download, TerminalSquare, Database, Layout } from "lucide-react";
import { SiCplusplus, SiC, SiPython, SiHtml5, SiJavascript, SiReact, SiTailwindcss, SiBootstrap, SiMongodb, SiMysql, SiGit, SiGithub, SiFigma, SiCanva } from "react-icons/si";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills", "projects", "education", "achievements", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#hero" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border/50 transition-all duration-300">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-display font-bold text-xl tracking-tight text-primary">NP.</a>
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary relative py-2 ${
                  activeSection === link.href.substring(1) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.name}
                {activeSection === link.href.substring(1) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground h-9 px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors">
            Get in touch
          </a>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-primary)_0%,transparent_20%)] opacity-5"></div>
          <div className="container mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="order-2 md:order-1"
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
                <MapPin className="w-4 h-4 mr-2" />
                Lucknow, India
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-4 text-foreground leading-[1.1]">
                Hi, I'm <span className="text-primary">Niharika</span>
              </h1>
              <h2 className="text-xl md:text-2xl text-muted-foreground font-mono mb-6">
                Computer Science & Engineering Student <br/> & Aspiring Web Developer
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                I build clean, responsive, and functional web applications. Passionate about algorithms, creative problem solving, and writing code that makes an impact.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground h-12 px-6 text-base font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                  View my work
                  <ChevronRight className="w-4 h-4 ml-2" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border-2 border-border bg-background h-12 px-6 text-base font-medium hover:bg-muted hover:border-primary/50 transition-all">
                  <SiGithub className="w-5 h-5 mr-2" />
                  GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border-2 border-border bg-background h-12 px-6 text-base font-medium hover:bg-muted hover:border-primary/50 transition-all text-[#0A66C2]">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="order-1 md:order-2 flex justify-center md:justify-end relative"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-dashed border-primary/30 flex items-center justify-center bg-card shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors flex flex-col items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                  <Camera className="w-12 h-12 mb-2 opacity-50" />
                  <span className="font-medium text-sm">Add your photo</span>
                </div>
                {/* Image tag goes here eventually */}
                {/* <img src="..." alt="Niharika Patel" className="absolute inset-0 w-full h-full object-cover rounded-full z-10" /> */}
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 -right-4 bg-card p-3 rounded-2xl shadow-xl border border-border/50 transform rotate-12">
                <SiReact className="w-8 h-8 text-[#61DAFB]" />
              </div>
              <div className="absolute bottom-10 -left-4 bg-card p-3 rounded-2xl shadow-xl border border-border/50 transform -rotate-12">
                <TerminalSquare className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-muted/20 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-accent-foreground/5 blur-3xl" />
          </div>

          <div className="container mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-14 text-center"
            >
              <span className="text-primary font-mono text-sm tracking-widest uppercase mb-3 block">What I work with</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Skills & Technologies</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">From algorithms to interfaces — here's the stack I build with.</p>
            </motion.div>

            {/* Category groups */}
            {[
              {
                label: "Languages",
                color: "#00599C",
                skills: [
                  { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
                  { name: "C", icon: <SiC />, color: "#A8B9CC" },
                  { name: "Python", icon: <SiPython />, color: "#3776AB" },
                ]
              },
              {
                label: "Frontend",
                color: "#61DAFB",
                skills: [
                  { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26" },
                  { name: "CSS3", icon: <span className="font-bold text-[11px] leading-none">CSS3</span>, color: "#1572B6" },
                  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
                  { name: "React", icon: <SiReact />, color: "#61DAFB" },
                  { name: "Tailwind", icon: <SiTailwindcss />, color: "#06B6D4" },
                  { name: "Bootstrap", icon: <SiBootstrap />, color: "#7952B3" },
                ]
              },
              {
                label: "Databases",
                color: "#47A248",
                skills: [
                  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
                  { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
                ]
              },
              {
                label: "Tools & Design",
                color: "#F05032",
                skills: [
                  { name: "Git", icon: <SiGit />, color: "#F05032" },
                  { name: "GitHub", icon: <SiGithub />, color: "#e6edf3" },
                  { name: "Figma", icon: <SiFigma />, color: "#F24E1E" },
                  { name: "Canva", icon: <SiCanva />, color: "#00C4CC" },
                ]
              },
              {
                label: "Core Concepts",
                color: "#a78bfa",
                skills: [
                  { name: "Data Structures", icon: <Code2 />, color: "#a78bfa" },
                  { name: "Algorithms", icon: <TerminalSquare />, color: "#a78bfa" },
                ]
              }
            ].map((group, gIdx) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gIdx * 0.08 }}
                className="mb-10"
              >
                {/* Group label */}
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: group.color, boxShadow: `0 0 8px ${group.color}` }}
                  />
                  <span className="text-xs font-mono font-semibold tracking-widest uppercase text-muted-foreground">{group.label}</span>
                  <div className="flex-1 h-px bg-border/40" />
                </div>

                {/* Skill cards */}
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: gIdx * 0.06 + sIdx * 0.04 }}
                      whileHover={{ scale: 1.07, y: -2 }}
                      className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card border border-border/60 cursor-default transition-all duration-200"
                      style={{
                        ["--skill-color" as string]: skill.color,
                      }}
                    >
                      {/* Hover glow border */}
                      <span
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                        style={{ boxShadow: `inset 0 0 0 1px ${skill.color}60, 0 0 16px ${skill.color}25` }}
                      />
                      {/* Icon */}
                      <span
                        className="text-xl leading-none flex-shrink-0 transition-all duration-200"
                        style={{ color: skill.color, filter: `drop-shadow(0 0 6px ${skill.color}80)` }}
                      >
                        {skill.icon}
                      </span>
                      {/* Name */}
                      <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors whitespace-nowrap">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured Projects</h2>
                <p className="text-muted-foreground max-w-2xl text-lg">A selection of things I've built to practice my skills and solve problems.</p>
              </div>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary font-medium hover:underline">
                View all on GitHub <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Spotify Clone",
                  description: "A responsive music player inspired by Spotify. Features play/pause functionality, track navigation, dynamic progress bar, and volume control.",
                  tags: ["HTML", "CSS", "JavaScript"],
                  link: "#",
                  github: "#",
                  color: "bg-[#1DB954]/10 border-[#1DB954]/20",
                  textAccent: "text-[#1DB954]"
                },
                {
                  title: "X (Twitter) Clone",
                  description: "A responsive social media platform clone featuring a dynamic feed, post creation functionality, and an interactive interface matching the original.",
                  tags: ["Tailwind CSS", "JavaScript", "HTML"],
                  link: "#",
                  github: "#",
                  color: "bg-foreground/5 border-foreground/10",
                  textAccent: "text-foreground"
                },
                {
                  title: "Weather App",
                  description: "A real-time weather application that fetches data via API to display temperature, location, humidity, and wind speed within a clean, intuitive UI.",
                  tags: ["React", "API", "CSS"],
                  link: "#",
                  github: "#",
                  color: "bg-blue-500/10 border-blue-500/20",
                  textAccent: "text-blue-500"
                },
                {
                  title: "Task Master (Todo)",
                  description: "A comprehensive To-Do application that allows users to add, delete, and mark tasks as completed with a smooth user experience.",
                  tags: ["React", "State Management"],
                  link: "#",
                  github: "#",
                  color: "bg-primary/10 border-primary/20",
                  textAccent: "text-primary"
                }
              ].map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group rounded-3xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-colors shadow-sm hover:shadow-xl"
                >
                  <div className={`h-48 ${project.color} flex items-center justify-center p-6 relative overflow-hidden`}>
                    <h3 className={`text-3xl font-display font-bold ${project.textAccent} opacity-80 group-hover:scale-110 transition-transform duration-500`}>{project.title}</h3>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-display font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-muted rounded-full text-xs font-mono text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <a href={project.github} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <SiGithub className="w-5 h-5" />
                      </a>
                      <a href={project.link} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Achievements */}
        <section id="education" className="py-20 bg-muted/30 border-y border-border/50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16">
              
              {/* Education */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-display font-bold mb-8 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-3 text-sm">
                      <Layout className="w-4 h-4" />
                    </span>
                    Education
                  </h2>
                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                    {[
                      {
                        degree: "B.Tech in Computer Science & Engineering",
                        school: "Dr. A.P.J. Abdul Kalam Technical University, Lucknow",
                        year: "2023–2027",
                        score: "79.93%"
                      },
                      {
                        degree: "Senior Secondary (Class XII)",
                        school: "Canossa School",
                        year: "2023",
                        score: "82.0%"
                      },
                      {
                        degree: "Secondary (Class X)",
                        school: "Canossa School",
                        year: "2021",
                        score: "94.2%"
                      }
                    ].map((edu, idx) => (
                      <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary/20 text-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow absolute left-0 md:left-1/2 z-10">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] pl-12 md:pl-0 md:group-odd:pr-12 md:group-even:pl-12">
                          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm group-hover:border-primary/30 transition-colors">
                            <span className="text-primary font-mono text-sm block mb-1">{edu.year}</span>
                            <h3 className="font-bold text-lg mb-1 leading-tight">{edu.degree}</h3>
                            <p className="text-muted-foreground text-sm mb-2">{edu.school}</p>
                            <div className="inline-block px-2 py-1 bg-muted rounded text-xs font-medium">Score: {edu.score}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Achievements */}
              <div id="achievements">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h2 className="text-3xl font-display font-bold mb-8 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-3 text-sm">
                      <TerminalSquare className="w-4 h-4" />
                    </span>
                    Achievements & Certifications
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors flex gap-4 items-start">
                      <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                        <SiPython className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Python Full Stack Development</h3>
                        <p className="text-muted-foreground text-sm">Certification from SRDT</p>
                      </div>
                    </div>
                    <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors flex gap-4 items-start">
                      <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Data Chat: RAG Workshop</h3>
                        <p className="text-muted-foreground text-sm">Workshop on Retrieval-Augmented Generation</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5"></div>
          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's build something together.</h2>
              <p className="text-lg text-muted-foreground mb-10">
                I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <a href="mailto:niharikapatel441@gmail.com" className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground h-14 px-8 text-lg font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 mb-12">
                <Mail className="w-5 h-5 mr-3" />
                Say Hello
              </a>
              
              <div className="flex justify-center gap-6 mb-16">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <SiGithub className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background border border-border hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors text-muted-foreground">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:niharikapatel441@gmail.com" className="p-3 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-background py-8 border-t border-border text-center">
        <div className="container mx-auto px-6">
          <p className="text-muted-foreground text-sm">
            Designed & Built by <span className="font-medium text-foreground">Niharika Patel</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
