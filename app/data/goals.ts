import type { Milestone } from "@/types"

export const milestones: Milestone[] = [
  {
    when: "Now",
    status: "current",
    coop: true,
    goals: [],
  },
  {
    when: "Summer 2028",
    status: "future",
    goals: [
      {
        title: "Land a software engineering internship",
        description: "Land my second co-op or internship, ideally on a backend or distributed systems team.",
        steps: [
          "Apply to backend and distributed systems SWE roles in Fall 2027",
          "Keep up LeetCode and system design practice for interviews",
        ],
      },
    ],
  },
  {
    when: "Expected April 2029",
    status: "future",
    goals: [
      {
        title: "Graduate from York University",
        description: "Finish my BSc in Computer Science with strong co-op experience. Two of four years done, and I go back to classes after my co-op.",
        progress: { done: 2, target: 4, unit: "years" },
        steps: [],
      },
    ],
  },
  {
    when: "Miscellaneous",
    status: "future",
    personal: true,
    goals: [],
  },
]
