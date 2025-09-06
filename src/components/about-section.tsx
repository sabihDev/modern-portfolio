import React from "react";
import Image from "next/image";
import { useThemeColors } from "@/hooks/use-theme";

export default function AboutSection() {
  const colors = useThemeColors();
  return (
    <section
      id="about"
      className="about-section py-16 px-4 md:px-8 lg:px-24 xl:px-48 rounded-3xl shadow-2xl max-w-5xl mx-auto mt-12"
      style={{
        background: colors.gradient,
        color: colors.foreground,
        borderColor: colors.border,
      }}
    >
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div
          className="flex-shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden shadow-lg border-4"
          style={{ borderColor: colors.primary }}
        >
          <Image
            src="/images/profile.jpg"
            alt="Sabih Ur Rehman"
            width={160}
            height={160}
            className="w-40 h-40 rounded-full object-cover mx-auto mb-6 shadow-lg"
            priority
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2
            className="text-4xl font-extrabold mb-4"
            style={{ color: colors.muted }}
          >
            About Me
          </h2>
          <p
            className="text-lg md:text-xl leading-relaxed mb-4"
            style={{ color: colors.foreground }}
          >
            Hi, I&apos;m{" "}
            <span className="font-semibold" style={{ color: colors.muted }}>
              Sabih Ur Rehman
            </span>
            , a passionate developer with a love for crafting beautiful,
            performant, and accessible web experiences. With years of hands-on
            experience, I specialize in modern JavaScript frameworks, UI/UX
            design, and building scalable solutions for startups and enterprises
            alike.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-6">
            {["React", "Next.js", "TypeScript", "UI/UX", "Accessibility"].map(
              (skill) => (
                <span
                  key={skill}
                  className="inline-block px-4 py-2 rounded-full font-medium shadow"
                  style={{
                    background: colors.muted,
                    color: colors.primary,
                  }}
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
