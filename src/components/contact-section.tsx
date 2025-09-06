import { motion } from "framer-motion";
import { Mail } from "lucide-react";

// Use SVGs for LinkedIn and GitHub icons
const LinkedInIcon = () => (
  <svg
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M8 11v5" />
    <path d="M8 8v.01" />
    <path d="M12 16v-5" />
    <path d="M16 16v-3a2 2 0 0 0-4 0" />
  </svg>
);

const GitHubIcon = () => (
  <svg
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-28 bg-theme-muted/60 dark:bg-theme-muted/80 transition-colors overflow-hidden"
    >
      {/* Decorative blurred gradient blobs */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-theme-primary/30 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[180px] bg-theme-primary/20 rounded-full blur-2xl opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl font-extrabold mb-8 text-center gradient-text drop-shadow-lg"
        >
          Let’s Connect
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-600 dark:text-gray-300 mb-12 text-center max-w-2xl mx-auto"
        >
          I’m always excited to collaborate on new projects, share ideas, or
          just chat about tech and design. Drop me a message or connect on
          social!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-8"
        >
          <a
            href="mailto:your@email.com"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-theme-primary shadow-xl text-white font-semibold text-xl hover:bg-theme-primary/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-theme-primary"
          >
            <Mail className="w-7 h-7" strokeWidth={2.2} />
            Send Email
          </a>
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/sabi-ur-rehman-b34408283"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-theme-primary/10 text-theme-primary font-semibold text-lg shadow-lg hover:bg-theme-primary/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              href="https://github.com/sabihDev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-theme-primary/10 text-theme-primary font-semibold text-lg shadow-lg hover:bg-theme-primary/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
      {/* Decorative bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-theme-primary/10 to-transparent" />
    </section>
  );
}
