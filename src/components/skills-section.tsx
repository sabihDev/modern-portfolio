import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Redux",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "Socket.io",
    ],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Git & GitHub", "CI/CD", "Linux", "Vercel", "Jest"],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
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
          My Skills
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="theme-card rounded-3xl shadow-theme-lg p-8 border border-theme-primary/20 hover:border-theme-primary/60 transition-all duration-300 flex flex-col"
            >
              <h3 className="text-2xl font-bold mb-6 theme-text-primary text-center">
                {group.category}
              </h3>
              <ul className="space-y-4">
                {group.items.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-gray-200"
                  >
                    <CheckCircle className="w-5 h-5 text-theme-primary" />
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Decorative background gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-theme-primary/10 to-transparent" />
    </section>
  );
}
