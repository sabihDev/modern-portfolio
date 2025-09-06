"use client";

import { ReactNode, useEffect, useState, useCallback } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { type ThemeProviderProps } from "next-themes";
import {
  ThemeContext,
  useThemeStorage,
  applyThemeColors,
  useSystemPreferences,
} from "@/hooks/use-theme";
import {
  ColorTheme,
  AppearanceMode,
  colorThemes,
  defaultColorTheme,
  defaultAppearanceMode,
} from "@/config/themes";

interface CustomThemeProviderProps {
  children: ReactNode;
}

function CustomThemeProviderInner({ children }: CustomThemeProviderProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const {
    colorTheme,
    updateColorTheme,
    enableAnimations,
    updateEnableAnimations,
    themeHistory,
  } = useThemeStorage();
  const { prefersReducedMotion } = useSystemPreferences();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply theme colors when appearance mode or color theme changes
  useEffect(() => {
    if (mounted && resolvedTheme) {
      const mode = resolvedTheme as "light" | "dark";
      const colors = colorThemes[colorTheme].colors[mode];
      applyThemeColors(colors);

      // Apply theme class to document
      document.documentElement.setAttribute("data-theme", colorTheme);
      document.documentElement.setAttribute("data-mode", mode);
    }
  }, [mounted, resolvedTheme, colorTheme]);

  // Respect system preference for reduced motion
  useEffect(() => {
    if (prefersReducedMotion && enableAnimations) {
      updateEnableAnimations(false);
    }
  }, [prefersReducedMotion, enableAnimations, updateEnableAnimations]);

  const setAppearanceMode = useCallback(
    (mode: AppearanceMode) => {
      setTheme(mode);
    },
    [setTheme]
  );

  const setColorTheme = useCallback(
    (newColorTheme: ColorTheme) => {
      // Add transition effect
      document.documentElement.style.setProperty(
        "--theme-transition-duration",
        "300ms"
      );
      updateColorTheme(newColorTheme);

      // Remove transition after completion
      setTimeout(() => {
        document.documentElement.style.removeProperty(
          "--theme-transition-duration"
        );
      }, 300);
    },
    [updateColorTheme]
  );

  const resetTheme = useCallback(() => {
    setTheme(defaultAppearanceMode);
    updateColorTheme(defaultColorTheme);
  }, [setTheme, updateColorTheme]);

  const toggleAppearance = useCallback(() => {
    const currentTheme = resolvedTheme || theme;
    if (currentTheme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, [resolvedTheme, theme, setTheme]);

  const goToPreviousTheme = useCallback(() => {
    if (themeHistory.length > 0) {
      const previousTheme = themeHistory[0];
      updateColorTheme(previousTheme);
    }
  }, [themeHistory, updateColorTheme]);

  const resolvedMode =
    (resolvedTheme as AppearanceMode) || (theme as AppearanceMode) || "system";
  const colors =
    mounted && resolvedTheme
      ? colorThemes[colorTheme].colors[resolvedTheme as "light" | "dark"]
      : colorThemes[defaultColorTheme].colors.light;

  const value = {
    appearanceMode: resolvedMode,
    setAppearanceMode,
    colorTheme,
    setColorTheme,
    colors,
    isDark: resolvedTheme === "dark",
    isLight: resolvedTheme === "light",
    isSystem: theme === "system",
    mounted,
    resetTheme,
    toggleAppearance,
    enableAnimations,
    setEnableAnimations: updateEnableAnimations,
    themeHistory,
    goToPreviousTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      {...props}
    >
      <CustomThemeProviderInner>{children}</CustomThemeProviderInner>
    </NextThemesProvider>
  );
}
