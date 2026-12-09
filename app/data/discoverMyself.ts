// The "Discover Myself" goal on /goals. Each portfolio links to work that lives elsewhere on the site.
//   - An item without `href` shows "Coming soon".

import type { DiscoverPortfolio } from "@/types"

export const discoverIntro =
  "Discover Myself is the first goal in my ePortfolio. It's split into four portfolios, each with the work and reflections that go with it."

export const discoverPortfolios: DiscoverPortfolio[] = [
  {
    title: "Dreams and Goals",
    intro:
      "Where I came from, the influences that pulled me into computer science, and where I want my career to go. I hoped to get a clearer picture of what I'm working toward and why.",
    items: [
      { kind: "essay", title: "About Me Reflective Essay", href: "/writing/out-of-reach", note: "How I got hooked on tech and why I chose computer science at York." },
      { kind: "video", title: "Why Me", href: "/#why-me", note: "Why I'm drawn to backend and distributed systems." },
      { kind: "roadmap", title: "Where I'm headed", href: "/goals#roadmap", note: "My career goals, from this co-op to a new grad role." },
      { kind: "reflection", title: "Vision as an Engineer Reflective Essay", href: "/writing/dependable-by-design", note: "The engineer I want to become." },
    ],
  },
  {
    title: "Interests and Skills",
    intro:
      "The skills I'm currently building toward, and the SMART goals I use to track them. I hoped to build the skills that apply to backend and distributed systems and fill the gaps in my foundation.",
    items: [
      { kind: "assessment", title: "Competency Self-Assessment", href: "/writing/competency-assessment", note: "My top three competencies to grow, and why I picked them." },
      { kind: "goals", title: "SMART goals", href: "/goals#roadmap", note: "My co-op and personal goals, with measurable targets and progress tracked." },
      { kind: "skills", title: "Tech stack", href: "/#skills", note: "The languages and tools I work with." },
    ],
  },
  {
    title: "Values and Personality",
    intro:
      "The values that drive me, how I notice and handle my emotions, and what kind of person I am. I hoped to learn more about myself and find ways to handle the things I struggle with.",
    items: [
      { kind: "assessment", title: "Values Assessment", href: "/writing/values", note: "What I value most at work and what that means for my career." },
      { kind: "reflection", title: "EQ Reflection", href: "/writing/eq-reflection", note: "A time I noticed my frustration on a legacy ticket and asked for help." },
      { kind: "reflection", title: "Learning Style Reflection", href: "/writing/learning-style", note: "How learning hands-on helped me pick up production code at my co-op." },
    ],
  },
  {
    title: "Building Credentials",
    intro:
      "The work I've collected along the way from school, work, and life in general. I hoped to learn how to build products people actually use at the end of the day.",
    items: [
      { kind: "portfolio", title: "Work Portfolio", href: "/portfolio", note: "My GoodLife co-op and Riipen project work, including 5-star feedback from the director of Noble Solutions." },
      { kind: "projects", title: "Projects", href: "/projects", note: "School and personal projects, including the Financial API Gateway." },
    ],
  },
]

// Values assessment summary, shown on /writing/values.
export const valuesSummary =
  "My values assessment didn't surprise me. The values I picked reflect my current mindset and goals. At work, I want a secure, well-paying job building a real product that benefits someone, in a fast-paced environment with deadlines that pushes me to come up with clever solutions and leaves room to grow. The money matters because it supports my family and lets me afford a life I couldn't have when I was younger. I also want to be around like-minded people who push each other to be the best version of themselves and tell you what you need to hear. Outside of work, I want a good balance, a solid group of friends, and time to explore, since life is short."

// EQ reflection, shown on /writing/eq-reflection.
export const eqSummary =
  "Emotional self-awareness is noticing what I'm feeling while it's happening and how it affects my work. It's the EQ competency I chose to work on during my co-op, because I tend to keep pushing on a problem alone long after I should have asked for help."

export const eqReflection =
  "Early in my co-op, I picked up a ticket on a legacy repository with deprecated dependencies and features that no longer worked. I spent a long time trying to piece it together on my own before I noticed my frustration and asked a teammate, who gave me the context I needed to find a solution. It showed me that I tend to try to figure everything out myself. I'm working on this competency so I notice sooner when I'm stuck and how it affects my work, and so I see asking for help as a chance to learn from the experienced teammates around me."

// Learning style reflection, shown on /writing/learning-style.
export const learningSummary =
  "I'm a hands-on, visual learner. I learn best when the code is right in front of me and I can run it, break it, and watch how the data moves through it. Things only really click once I see them working."

export const learningReflection =
  "My co-op at GoodLife has been the best place to learn this way. Instead of reading about how production systems work, I get to open the code, run it locally, and follow a request from the API down to the database. Building and refactoring APIs showed me how the pieces connect, and seeing it all run is what made it stick. When we moved our Service Bus processing from a Logic App to an Azure Function, I could see exactly how messages flowed before and after the change. Raising test coverage on our authentication service showed me what production-grade code actually takes: clear structure, tests that catch mistakes, and changes the next engineer can trust. Going forward, I want to keep picking up tickets in parts of the codebase I haven't touched yet, so I keep seeing new patterns up close."

// Competency self-assessment, shown on /writing/competency-assessment.
export const competencySummary =
  "For my undergrad competency self-assessment, I ranked the skills I most want to grow. My top three were critical thinking and problem solving, collaboration and leadership, and effective oral and written communication. Critical thinking came first because it's something I can always keep improving, no matter how much experience I have."

export const competencyReflection =
  "These three line up with where I actually feel stretched at work. Problem solving is most of the job at GoodLife, so I set goals to own tickets end to end and review my teammates' pull requests, which makes me think through why a solution works and what the alternatives were. Collaboration is the one I've learned the most about. Getting stuck on a legacy ticket taught me that leaning on my team gets things done faster than going it alone. Leadership is further off, but I want to get there by being someone my team can count on. Communication is still the hardest for me. I struggle to explain my thought process in meetings, so I'm writing Confluence docs and preparing questions before stakeholder meetings to get better at it. Ranking these gave me a clear place to focus my SMART goals instead of trying to improve everything at once."
