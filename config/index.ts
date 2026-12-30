import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "VaniGo | Learn Sanskrit through the Ramayana",
  description:
    "Learn Sanskrit as an English speaker through Ramayana stories, characters, vocabulary, and interactive lessons.",
  applicationName: "VaniGo",
  keywords: [
    "VaniGo",
    "learn Sanskrit",
    "Sanskrit for English speakers",
    "Ramayana learning",
    "Sanskrit vocabulary",
    "Sanskrit grammar",
    "Devanagari",
    "language learning",
  ],
  authors: [
    {
      name: "VaniGo",
      url: "https://github.com/dukhiistudent/VaniGo",
    },
  ],
  creator: "VaniGo",
} as const;

export const links = {
  sourceCode: "https://github.com/dukhiistudent/VaniGo",
} as const;
