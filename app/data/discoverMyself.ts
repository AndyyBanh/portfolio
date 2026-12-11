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
      "The values that drive me, how I notice and handle my emotions, and what kind of person I am. I hoped to learn more about myself and work on the things I need to improve on.",
    items: [
      { kind: "assessment", title: "Values Assessment", href: "/writing/values", note: "What I value most at work and what that means for my career." },
      { kind: "reflection", title: "EQ Reflection", href: "/writing/eq-reflection", note: "A reflection on noticing the things I need to work on." },
      { kind: "reflection", title: "Learning Style Reflection", href: "/writing/learning-style", note: "How learning hands-on helped me pick things up and adapt fast at my co-op." },
    ],
  },
  {
    title: "Building Credentials",
    intro:
      "The work I've collected along the way from school, work, and life in general. I hoped to learn how to build products people actually use at the end of the day.",
    items: [
      { kind: "portfolio", title: "Work Portfolio", href: "/portfolio", note: "My GoodLife co-op and Riipen project work, including 5-star feedback from the director of Noble Solutions." },
      { kind: "projects", title: "Projects", href: "/projects", note: "My personal projects." },
    ],
  },
]

// Values assessment summary, shown on /writing/values.
export const valuesSummary =
  "My values assessment didn't surprise me. The values I picked reflect my current mindset and goals. These values are derived from my life experiences, and they best represent the inner child in me who was always curious, always asking why, and loved creating. At work, I want a secure job building a real product that benefits someone, in a fast-paced environment with deadlines that pushes me to come up with clever solutions and leaves room to grow. I also want to be around like-minded people who push each other to be the best version of themselves and tell you what you need to hear. Outside of work, I want to work on myself, find a good work-life balance, be sociable, live life to the fullest, be adventurous, and take risks."

// EQ reflection, shown on /writing/eq-reflection.
export const eqReflection =
  "For my EQ competency, I chose emotional self-awareness, which is noticing what I'm feeling while it's happening and how it affects my work. Early in my co-op, I picked up a ticket on a legacy repository with deprecated dependencies and features that no longer worked. I spent a long time trying to piece it together on my own before I noticed my frustration and asked a teammate, which allowed me to get the context I needed to find the solution. It showed me that I tend to keep pushing on a problem alone long after I should have asked for help. This is something I'm working towards improving, so I can notice sooner when I'm stuck and see asking for help as a chance to learn from the experienced teammates around me."

// Learning style reflection, shown on /writing/learning-style.
export const learningReflection =
  "I'm a hands-on, visual learner. I learn best when the code is right in front of me and I can run it, break it, and watch how the data moves through it. Things only really click once I see them working, and my co-op at GoodLife has been the best place to learn this way. Instead of reading about how production systems work, I get to open the code, run it locally, and follow a request from the API down to the database. Building and refactoring APIs showed me how the pieces connect. I enjoy working with the debugger and seeing how things can be traced, as well as working with diagrams. With AI, the debugger seems like a lost art, but it's something every CS student should know. Going forward, I want to keep growing my ability to familiarize myself with unfamiliar codebases by starting small and visualizing as I go."

// Competency self-assessment, shown on /writing/competency-assessment.
export const competencyReflection =
  "The three skills I want to grow most from my undergrad competency self-assessment are critical thinking and problem solving, collaboration and leadership, and effective oral and written communication. These are skills I use every day at my co-op, and I still have a lot of room to grow in each. Problem solving is most of the job at GoodLife, so I set goals to own tickets end to end and review my teammates' pull requests, which makes me think through why a solution works and what the alternatives were. Collaboration is the one I've learned the most about. Getting stuck on a legacy ticket taught me that leaning on my team gets things done faster than going it alone. Leadership is further off, but I want to get there by being someone my team can count on. Communication is still the hardest for me. I struggle to explain my thought process in meetings, so I'm writing Confluence docs and preparing questions before stakeholder meetings to get better at it. Ranking these gave me a clear place to focus my SMART goals instead of trying to improve everything at once."
