// Pieces on /writing. Each `slug` needs a matching body in app/writing/[slug]/page.tsx.

import type { WritingItem } from "@/types"

export const writing: WritingItem[] = [
  { slug: "out-of-reach", kind: "essay", title: "About Me Reflective Essay", description: "Where I came from, what I'm good at, what I'm still working on, and why I keep pushing to get 1% better each day." },
  { slug: "dependable-by-design", kind: "essay", title: "Vision as an Engineer Reflective Essay", description: "I want to build the software people never notice fails. Here's what that means for society, the environment, and my career." },
  { slug: "competency-assessment", kind: "reflection", title: "Competency Self-Assessment", description: "Out of every competency, these are the three I most want to grow, and how they shaped my co-op goals." },
  { slug: "values", kind: "reflection", title: "Values Assessment", description: "The values that matter most to me in my career, and why none of them surprised me." },
  { slug: "eq-reflection", kind: "reflection", title: "EQ Reflection", description: "A reflection on noticing the things I need to work on." },
  { slug: "learning-style", kind: "reflection", title: "Learning Style Reflection", description: "How learning hands-on helped me pick things up and adapt fast at my co-op." },
]
