"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  Code,
  Mail,
  ChevronDown,
  Palette,
} from "lucide-react";
import { useCustomTheme } from "@/hooks/use-theme";
import { ColorTheme } from "@/config/themes";

interface NavigationProps {
  className?: string;
}

export function Navigation({ className = "" }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { mounted } = useCustomTheme();

  const navigationItems = useMemo(
    () => [
      { name: "Home", href: "#home", icon: Home },
      { name: "About", href: "#about", icon: User },
      { name: "Projects", href: "#projects", icon: Briefcase },
      { name: "Skills", href: "#skills", icon: Code },
      { name: "Contact", href: "#contact", icon: Mail },
    ],
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      // Update active section based on scroll position
      const sections = navigationItems.map((item) => item.href.substring(1));
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigationItems]);

  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass shadow-theme-lg" : "bg-transparent"
        } ${className}`}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="text-2xl lg:text-3xl font-bold gradient-text cursor-pointer"
                onClick={() => scrollToSection("#home")}
              >
                Portfolio
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.substring(1);

                return (
                  <motion.button
                    key={item.name}
                    onClick={() => {
                      scrollToSection(item.href);
                      setActiveSection(item.href.substring(1)); // Ensure activeSection updates on click
                    }}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                      isActive
                        ? "theme-text-primary bg-theme-primary/10"
                        : "text-gray-600 dark:text-gray-300 hover:theme-text-primary"
                    }`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    layout // <-- Add this prop for smooth tap animation
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 theme-primary rounded-full"
                        layoutId="activeIndicator"
                        initial={false}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Theme Selector & Mobile Menu */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle (desktop) */}
              <div className="hidden lg:block">
                <ThemeSelector />
              </div>

              {/* Mobile Menu Button - Always on top of everything */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:theme-text-primary hover:bg-theme-primary/10 transition-all duration-200 fixed top-4 right-4 z-[120] shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <X className="w-7 h-7" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Menu className="w-7 h-7" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[90vw] theme-card border-l theme-border shadow-2xl"
            >
              {/* Hamburger Button on top of menu panel */}
              <div className="absolute top-4 right-4 z-[120]">
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:theme-text-primary hover:bg-theme-primary/10 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close menu"
                >
                  <X className="w-7 h-7" />
                </motion.button>
              </div>
              <div className="flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between sm:justify-start p-6 border-b theme-border bg-theme-muted/80 backdrop-blur-md">
                  <h2 className="text-xl font-semibold gradient-text">Menu</h2>
                </div>
                {/* Navigation Links */}
                <nav className="flex-1 px-6 py-8 overflow-y-auto">
                  <ul className="space-y-3">
                    {navigationItems.map((item, index) => {
                      const Icon = item.icon;
                      const isActive = activeSection === item.href.substring(1);
                      return (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <button
                            onClick={() => scrollToSection(item.href)}
                            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl font-semibold text-lg transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-theme-primary ${
                              isActive
                                ? "bg-theme-primary text-white shadow-lg"
                                : "text-gray-700 dark:text-gray-200 hover:bg-theme-primary/10 hover:theme-text-primary"
                            }`}
                            style={{ minHeight: 56 }}
                          >
                            <Icon className="w-6 h-6" />
                            <span>{item.name}</span>
                            {isActive && (
                              <motion.div
                                className="ml-auto w-2 h-2 bg-white rounded-full"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.2 }}
                              />
                            )}
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
                {/* Footer */}
                <div className="p-6 border-t theme-border bg-theme-muted/80 backdrop-blur-md">
                  <ThemeSelector />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Navigation (appears on scroll) */}
      <AnimatePresence>
        {isScrolled && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 hidden lg:block"
          >
            <div className="flex items-center gap-2 px-4 py-2 glass rounded-full shadow-theme-lg">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href.substring(1);

                return (
                  <motion.button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`relative p-3 rounded-full transition-all duration-300 ${
                      isActive
                        ? "theme-primary text-white shadow-lg"
                        : "text-gray-600 dark:text-gray-300 hover:theme-text-primary hover:bg-theme-primary/10"
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={item.name}
                  >
                    <Icon className="w-4 h-4" />
                    {isActive && (
                      <motion.div
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Quick Theme Selector Component
function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { colorTheme, setColorTheme, toggleAppearance, isDark } =
    useCustomTheme();

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-theme-primary/10 transition-all duration-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Palette className="w-4 h-4" />
        <span className="text-sm font-medium hidden sm:block">Theme</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="fixed lg:absolute top-full mt-2 right-0 w-64 max-w-[90vw] glass rounded-xl shadow-theme-lg p-4 max-h-[60vh] overflow-y-auto z-[100]"
            style={{ overscrollBehavior: "contain", touchAction: "pan-y" }}
          >
            <div className="space-y-3">
              <button
                onClick={toggleAppearance}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-theme-primary/10 transition-colors"
              >
                {isDark ? "☀️" : "🌙"}
                <span className="text-sm">
                  Toggle {isDark ? "Light" : "Dark"}
                </span>
              </button>

              <div className="border-t theme-border pt-3">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Quick Themes
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {["aurora", "midnight", "sunset", "cosmic"].map((theme) => (
                    <button
                      key={theme}
                      onClick={() => {
                        setColorTheme(theme as ColorTheme);
                        setIsOpen(false);
                      }}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        colorTheme === theme
                          ? "border-white shadow-lg scale-110"
                          : "border-gray-300 hover:scale-105"
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${
                          theme === "aurora"
                            ? "#10b981, #3b82f6"
                            : theme === "midnight"
                            ? "#1e40af, #f59e0b"
                            : theme === "sunset"
                            ? "#ea580c, #ec4899"
                            : "#7c3aed, #a855f7"
                        })`,
                      }}
                      title={theme}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
