"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "styled-components";

import { GlobalStyles } from "@/styles/globalStyles";
import { darkTheme } from "@/styles/theme";

export function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider theme={darkTheme}>
      <GlobalStyles />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
