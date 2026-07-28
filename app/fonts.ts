import { Hanken_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

/*
 * Roles tipográficos para toda la aplicación. app/theme.css los expone como
 * las utilidades Tailwind font-heading, font-sans y font-label.
 */
const heading = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--app-font-heading",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--app-font-body",
});

const label = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--app-font-label",
});

export const appFontVariables = `${heading.variable} ${body.variable} ${label.variable}`;
