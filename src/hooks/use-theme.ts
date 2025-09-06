"use client";

import {
  useContext,
  createContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  ColorTheme,
  AppearanceMode,
  colorThemes,
  defaultColorTheme,
  ThemeColors,
} from "@/config/themes";

interface ThemeContextType {
  // Appearance mode (light/dark/system)
  appearanceMode: AppearanceMode;
  setAppearanceMode: (mode: AppearanceMode) => void;

  // Color theme (aurora/midnight/sunset/etc)
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;

  // Current resolved theme colors
  colors: ThemeColors;

  // Utility functions
  isDark: boolean;
  isLight: boolean;
  isSystem: boolean;
  mounted: boolean;

  // Reset to defaults
  resetTheme: () => void;

  // Toggle between light and dark (ignoring system)
  toggleAppearance: () => void;

  // Animation controls
  enableAnimations: boolean;
  setEnableAnimations: (enable: boolean) => void;

  // Theme history
  themeHistory: ColorTheme[];
  goToPreviousTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function useCustomTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useCustomTheme must be used within a CustomThemeProvider");
  }
  return context;
}

export function useThemeColors() {
  const { colors } = useCustomTheme();
  return colors;
}

export function useColorTheme() {
  const { colorTheme, setColorTheme } = useCustomTheme();
  return { colorTheme, setColorTheme };
}

export function useAppearanceMode() {
  const {
    appearanceMode,
    setAppearanceMode,
    toggleAppearance,
    isDark,
    isLight,
    isSystem,
  } = useCustomTheme();

  return {
    appearanceMode,
    setAppearanceMode,
    toggleAppearance,
    isDark,
    isLight,
    isSystem,
  };
}

export function useThemeStorage() {
  const [colorTheme, setColorTheme] = useState<ColorTheme>(defaultColorTheme);
  const [enableAnimations, setEnableAnimations] = useState(true);
  const [themeHistory, setThemeHistory] = useState<ColorTheme[]>([]);

  useEffect(() => {
    // Load preferences from localStorage on mount
    const savedColorTheme = localStorage.getItem("color-theme") as ColorTheme;
    const savedAnimations = localStorage.getItem("enable-animations");
    const savedHistory = localStorage.getItem("theme-history");

    if (savedColorTheme && colorThemes[savedColorTheme]) {
      setColorTheme(savedColorTheme);
    }

    if (savedAnimations !== null) {
      setEnableAnimations(savedAnimations === "true");
    }

    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory) as ColorTheme[];
        setThemeHistory(history);
      } catch (e) {
        console.warn("Failed to parse theme history:", e);
      }
    }
  }, []);

  const updateColorTheme = useCallback((theme: ColorTheme) => {
    setColorTheme((prevTheme) => {
      // Add previous theme to history
      if (prevTheme !== theme) {
        setThemeHistory((prev) => {
          const newHistory = [
            prevTheme,
            ...prev.filter((t) => t !== prevTheme),
          ].slice(0, 5);
          localStorage.setItem("theme-history", JSON.stringify(newHistory));
          return newHistory;
        });
      }

      localStorage.setItem("color-theme", theme);
      return theme;
    });
  }, []);

  const updateEnableAnimations = useCallback((enable: boolean) => {
    setEnableAnimations(enable);
    localStorage.setItem("enable-animations", enable.toString());

    // Add/remove animation class to document
    if (enable) {
      document.documentElement.classList.remove("reduce-motion");
    } else {
      document.documentElement.classList.add("reduce-motion");
    }
  }, []);

  return {
    colorTheme,
    updateColorTheme,
    enableAnimations,
    updateEnableAnimations,
    themeHistory,
  };
}

export function applyThemeColors(colors: ThemeColors) {
  if (typeof window === "undefined") return;

  const root = document.documentElement;

  Object.entries(colors).forEach(([key, value]) => {
    const cssVariable = `--theme-${key
      .replace(/([A-Z])/g, "-$1")
      .toLowerCase()}`;
    root.style.setProperty(cssVariable, value);
  });
}

// Advanced theme utilities
export function useThemeTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const triggerTransition = useCallback(async (duration = 300) => {
    setIsTransitioning(true);
    await new Promise((resolve) => setTimeout(resolve, duration));
    setIsTransitioning(false);
  }, []);

  return { isTransitioning, triggerTransition };
}

export function useColorAnalysis() {
  const { colors } = useCustomTheme();

  const getContrastRatio = useCallback(
    (color1: string, color2: string): number => {
      // Simplified contrast ratio calculation
      const getLuminance = (color: string): number => {
        const hex = color.replace("#", "");
        const r = parseInt(hex.substr(0, 2), 16) / 255;
        const g = parseInt(hex.substr(2, 2), 16) / 255;
        const b = parseInt(hex.substr(4, 2), 16) / 255;

        const toLinear = (c: number) =>
          c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

        return (
          0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
        );
      };

      const l1 = getLuminance(color1);
      const l2 = getLuminance(color2);
      const brightest = Math.max(l1, l2);
      const darkest = Math.min(l1, l2);

      return (brightest + 0.05) / (darkest + 0.05);
    },
    []
  );

  const isAccessible = useCallback(
    (backgroundColor: string, textColor: string): boolean => {
      return getContrastRatio(backgroundColor, textColor) >= 4.5;
    },
    [getContrastRatio]
  );

  return {
    getContrastRatio,
    isAccessible,
    colors,
  };
}

export function useSystemPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [prefersColorScheme, setPrefersColorScheme] = useState<
    "light" | "dark"
  >("light");

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check for reduced motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    motionQuery.addEventListener("change", handleMotionChange);

    // Check for color scheme preference
    const colorQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setPrefersColorScheme(colorQuery.matches ? "dark" : "light");

    const handleColorChange = (e: MediaQueryListEvent) => {
      setPrefersColorScheme(e.matches ? "dark" : "light");
    };

    colorQuery.addEventListener("change", handleColorChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      colorQuery.removeEventListener("change", handleColorChange);
    };
  }, []);

  return {
    prefersReducedMotion,
    prefersColorScheme,
  };
}
