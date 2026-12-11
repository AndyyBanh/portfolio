import type { ArtifactCaption } from "@/types"

// The twelve Lassonde undergraduate competencies. Tag each artifact with 1–3.
export const undergradCompetencies = [
  "Knowledge Base for Engineering",
  "Problem Analysis",
  "Investigation",
  "Design",
  "Use of Engineering Tools",
  "Individual and Teamwork",
  "Communication Skills",
  "Professionalism",
  "Impact on Society and the Environment",
  "Ethics and Equity",
  "Economics and Project Management",
  "Life-Long Learning",
] as const

export const artifacts = {
  whyMe: {
    source: "COOP-2100 coursework",
    caption:
      "Why Me video. A short video about me that covers things every CS student can relate to, like how I got into tech, building my first project, and struggling when starting out. Fitting my story into a few minutes for someone who has never met me pushed my communication skills. Making it reminded me that we all go through the same struggles and share a lot of the same small moments, but everyone's path is still unique. I also learned that my presentation skills can get better.",
    competencies: ["Communication Skills"],
  },
  essay: {
    source: "COOP-2100 coursework",
    caption:
      "Reflective essay, “Out of reach.” A short essay that draws on my experiences so far, covering my strengths, my weaknesses and how I plan to address them, my values, and how I learn. Writing it meant being honest about where I fall short, like explaining my thought process in meetings, and setting a plan to get 1% better each day. It shows how I communicate in writing and how I keep learning. It matters because it's a deeper look at who I am beyond my resume.",
    competencies: ["Communication Skills", "Life-Long Learning"],
  },
  vision: {
    source: "COOP-2100 coursework",
    caption:
      "Vision essay, “Dependable by design.” A reflective essay on the engineer I want to become and how my goals balance with the needs of society. Thinking through who depends on the systems I build, how much energy they use, and what outages cost pushed my sense of ethics, social impact, and economics. Writing it gave me a better grasp of how technical choices like architecture affect the environment. I usually think about throughput, networking, and cloud infrastructure in terms of performance, not the environment. It made me aware of how much ethics, economics, and the environment play a part in tech, and that everything we do has an impact.",
    competencies: ["Ethics and Equity", "Impact on Society and the Environment", "Economics and Project Management"],
  },
  competencyAssessment: {
    source: "COOP-2100 coursework",
    caption:
      "Undergrad competency self-assessment. A coursework self-assessment where I ranked the competencies I most want to develop, with critical thinking and problem solving, collaboration and leadership, and oral and written communication at the top. Turning those rankings into SMART goals for my co-op, like reviewing pull requests and writing technical docs, pushed my problem analysis, teamwork, and communication skills in real work. It matters because it showed me where to focus first, and it gives me a way to measure whether I'm actually getting better.",
    competencies: ["Problem Analysis", "Individual and Teamwork", "Communication Skills"],
  },
  values: {
    source: "COOP-2100 coursework",
    caption:
      "Values assessment. A coursework assessment where I picked and defined my top work and lifestyle values, like building a product I can see at the end of the day, intellectually stimulating work, and peers who push each other to be better. My co-op has put those values to the test. Decommissioning an API meant tracing every service that depended on it and updating them all, which was tricky but fulfilling since those APIs handle member data people see every day, and working through it with my team grew my individual and teamwork skills. It matters because knowing what I value helps me choose roles and teams where I'll keep learning and growing, not just ones that look good on paper.",
    competencies: ["Individual and Teamwork", "Life-Long Learning"],
  },
  eq: {
    source: "COOP-2100 coursework",
    caption:
      "EQ reflection. A reflection on emotional self-awareness, built around a time early in my co-op when I got stuck on a legacy ticket and kept going alone instead of asking for help. Noticing my frustration and reaching out to a teammate pushed my communication skills and showed me how much faster a team moves when people share context. It matters because getting stuck is part of the job, and knowing when to ask for help is how I keep learning from the people around me.",
    competencies: ["Communication Skills", "Individual and Teamwork"],
  },
  learningStyle: {
    source: "COOP-2100 coursework",
    caption:
      "Learning style reflection. A short reflection on how I learn best and how that plays out at work. As a hands-on, visual learner, I picked up my co-op's codebases by running the code and tracing how data moved through each service, which grew my use of engineering tools like .NET, Azure, and the debugger. I learned that I really love getting into the technical details, like stepping through the debugger and making diagrams. AI could do it for me, but I take pride in doing it myself and find a lot of passion in it.",
    competencies: ["Use of Engineering Tools", "Life-Long Learning"],
  },
  goodlife: {
    source: "GoodLife co-op · Sept 2026 – Present",
    caption:
      "Software Developer Co-op, Member Applications team at GoodLife Fitness. I helped simplify and strengthen our member services by removing a legacy database's API from several .NET services as part of its decommissioning, and by raising unit test coverage on a core authentication service to 83%. Together, these changes made our applications less complex, cheaper to run, and safer to change. Tracing every place the old API was used sharpened my problem analysis. Working in .NET and our test tooling grew my use of engineering tools. Cutting compute costs showed me the economic side of engineering decisions. I learned that I really do have a passion for building, and software has rejuvenated my ambition and reignited my curiosity.",
    competencies: ["Problem Analysis", "Use of Engineering Tools", "Economics and Project Management"],
  },
  riipen: {
    source: "Riipen project · Feb – Apr 2026",
    caption:
      "Software Developer Intern, Noble Solutions via Riipen. On a real estate platform, I researched technologies, wrote implementation plans, and built features for the website. My main result was the property listing page: I built an investment index that scores each property's value, and added caching that cut latency by 90% across 10k+ properties. The work grew my investigation, design, and problem analysis skills, and the company's director rated it 5 out of 5. I learned there's more to software development than coding. You have to understand how the business ties into the software. Building the index meant learning real estate formulas and thinking in real estate terms.",
    competencies: ["Investigation", "Design", "Problem Analysis"],
  },
  gatewayDiagrams: {
    source: "Personal project",
    caption:
      "Architecture diagrams, Financial API Gateway. These map how every request passes through one gateway, and how Kafka carries transfer events between services that scale and fail on their own. Designing it meant working out where each service's job starts and ends and what happens when one goes down. It grew my design, problem analysis, and use of engineering tools like Kafka, Redis, and Docker. I learned how to really visualize how data moves through microservices with Kafka. This project is where I found my passion for distributed systems.",
    competencies: ["Design", "Problem Analysis", "Use of Engineering Tools"],
  },
  facilityProject: {
    source: "Personal project",
    caption:
      "Facility Management System. A full stack app where clients request toiletries for a washroom and businesses track and fulfill those requests. It was my first Spring Boot project, and every time I learned something new, like JWT auth, Redis caching, rate limiting, or unit testing, I built it in here. Designing both the client and business sides grew my design skills, and working with Spring Boot, Redis, and Docker grew my use of engineering tools. It taught me that I learn best by doing, and that a project can keep growing as long as I keep learning.",
    competencies: ["Design", "Use of Engineering Tools", "Life-Long Learning"],
  },
  chatbotProject: {
    source: "Personal project",
    caption:
      "Discrete Math Chatbot. A study tool where students ask questions and get answers grounded in Discrete Math course material, or quiz themselves by topic. Testing how the answers changed as I tuned chunk size, how many passages to pull, and the relevance cutoff grew my investigation skills, and building the RAG pipeline with LangChain and FastAPI grew my use of engineering tools. I learned how these chatbots work under the hood, and that grounding answers in the source text beats trusting the model on its own.",
    competencies: ["Investigation", "Use of Engineering Tools"],
  },
  formCoachProject: {
    source: "Personal project",
    caption:
      "Form Coach. A computer vision app that coaches your workout form in real time from your webcam, counting reps and telling you how to adjust. Designing how frames stream between the client and server with WebSockets and OpenCV grew my design skills and use of engineering tools, and tracking payload size and latency to find where the stream was slow grew my problem analysis. I learned to measure before optimizing, and that seeing results live on screen keeps me motivated through the hardest parts.",
    competencies: ["Design", "Problem Analysis", "Use of Engineering Tools"],
  },
} satisfies Record<string, ArtifactCaption>

export const artifactIndex = [
  { ...artifacts.whyMe, kind: "video", title: "Why Me", href: "/#why-me" },
  { ...artifacts.essay, kind: "essay", title: "Out of reach", href: "/writing/out-of-reach" },
  { ...artifacts.vision, kind: "essay", title: "Dependable by design", href: "/writing/dependable-by-design" },
  { ...artifacts.competencyAssessment, kind: "assessment", title: "Competency Self-Assessment", href: "/writing/competency-assessment" },
  { ...artifacts.values, kind: "assessment", title: "Values Assessment", href: "/writing/values" },
  { ...artifacts.eq, kind: "reflection", title: "EQ Reflection", href: "/writing/eq-reflection" },
  { ...artifacts.learningStyle, kind: "reflection", title: "Learning Style Reflection", href: "/writing/learning-style" },
  { ...artifacts.goodlife, kind: "co-op", title: "GoodLife Fitness", href: "/portfolio" },
  { ...artifacts.riipen, kind: "riipen", title: "Noble Solutions", href: "/portfolio" },
  { ...artifacts.gatewayDiagrams, kind: "project", title: "Financial API Gateway", href: "/projects/financial-api-gateway" },
  { ...artifacts.facilityProject, kind: "project", title: "Facility Management System", href: "/projects/facility-management-system" },
  { ...artifacts.chatbotProject, kind: "project", title: "Discrete Math Chatbot", href: "/projects/discrete-math-chatbot" },
  { ...artifacts.formCoachProject, kind: "project", title: "Form Coach", href: "/projects/form-coach" },
]
