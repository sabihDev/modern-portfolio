import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "AI Portfolio",
    description:
      "A modern, theme-adaptive portfolio built with Next.js, Tailwind CSS, and Framer Motion. Features dynamic sections, responsive layouts, and smooth animations.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    image: "/images/ai-portfolio.png",
    link: "https://github.com/sabi-ur-rehman/ai-portfolio",
  },
  {
    title: "Code Playground",
    description:
      "A collaborative coding environment supporting multiple languages, live preview, and instant sharing. Designed for rapid prototyping and teamwork.",
    tech: ["React", "Node.js", "Socket.io", "Docker"],
    image: "/images/code-playground.png",
    link: "https://github.com/sabi-ur-rehman/code-playground",
  },
  // Add more projects as needed
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 bg-theme-muted/60 dark:bg-theme-muted/80 transition-colors"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl font-bold mb-10 text-center gradient-text"
        >
          Featured Projects
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="theme-card rounded-3xl shadow-theme-lg overflow-hidden flex flex-col border border-theme-primary/20 hover:border-theme-primary/60 transition-all duration-300 group"
            >
              <div className="relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={224}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 bg-theme-primary text-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  title="View Project"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-2 theme-text-primary">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 flex-1 text-base leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-theme-primary/10 text-theme-primary text-xs font-semibold tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-7 pb-7 pt-2 flex items-center justify-between">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-theme-primary font-semibold hover:underline transition"
                >
                  View Code <ExternalLink className="w-4 h-4" />
                </a>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {/* You can add a date or status here */}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Decorative background gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-theme-primary/10 to-transparent" />
    </section>
  );
}
