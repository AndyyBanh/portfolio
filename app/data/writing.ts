// Pieces on /writing. Each `slug` needs a matching body in app/writing/[slug]/page.tsx.

import type { WritingItem } from "@/types"

export const writing: WritingItem[] = [
  { slug: "out-of-reach", kind: "essay", title: "About Me Reflective Essay", description: "Where I came from, what I'm good at, what I'm still working on, and why I keep pushing to get 1% better each day." },
  { slug: "dependable-by-design", kind: "reflection", title: "Vision as an Engineer Reflective Essay", description: "I want to build the software people never notice fails. Here's what that means for society, the environment, and my career." },
  { slug: "competency-assessment", kind: "reflection", title: "Competency Self-Assessment", description: "Out of every competency, these are the three I most want to grow, and how they shaped my co-op goals." },
  { slug: "values", kind: "reflection", title: "Values Assessment", description: "Work, money, people, and life outside the office. What I want from each, and why none of it surprised me." },
  { slug: "eq-reflection", kind: "reflection", title: "EQ Reflection", description: "Early in my co-op, I got stuck on a legacy ticket for way too long. What it taught me about myself, and what I changed." },
  { slug: "learning-style", kind: "reflection", title: "Learning Style Reflection", description: "I learn best by getting my hands in the code and watching it run. My co-op put that to work on real production systems." },
]
