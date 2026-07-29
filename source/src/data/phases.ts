/*
  Content for The Software Lifecycle Guide.
  Adapted faithfully from the Software-Lifecycle-Guide source (Phases 0–8).
  Every phase renders from this one structure so layout and color stay consistent.
*/

export type Beat = {
  key: "Plan" | "Build" | "Review" | "Verify";
  summary: string;
};

export type Tool = {
  name: string;
  does: string;
  when: string;
};

export type Phase = {
  id: string;
  num: number;
  group: "Start" | "The lifecycle" | "Grow";
  title: string;
  subtitle: string;
  /** short reading-time / context label shown in the header */
  meta: string;
  /** optional "skip this phase if…" banner */
  skip?: string;
  /** 1–3 short intro paragraphs */
  intro: string[];
  /** the four-beat loop, described for THIS phase */
  loop?: Beat[];
  /** tools table rows */
  tools?: Tool[];
  /** the featured Say-this / Not-this prompts */
  sayThis?: string;
  notThis?: string;
  /** DO / DON'T lists */
  dos?: string[];
  donts?: string[];
  /** phase checklist */
  checklist?: string[];
  /** Phase 0 vocabulary cards */
  glossary?: { term: string; def: string }[];
  /** Phase 8 power-up cards */
  powerups?: { name: string; body: string; reachWhen: string }[];
};

export const LOOP_ICON: Record<Beat["key"], string> = {
  Plan: "compass",
  Build: "hammer",
  Review: "search",
  Verify: "shield",
};

export const phases: Phase[] = [
  {
    id: "phase0",
    num: 0,
    group: "Start",
    title: "Orientation",
    subtitle:
      "Meet the mindset, the vocabulary, and the loop this whole guide repeats — before you touch anything else.",
    meta: "Start here · ~10 min read",
    intro: [
      "Skipping orientation is exactly how “vibe coding” happens by accident: you open Claude, type a request, and hope. This phase is the ten minutes that turns hoping into a repeatable method — and it costs nothing but reading time.",
      "You do not need to become a software engineer to get real, working software built well. You need to get comfortable directing Claude Code — Claude for short. It is agentic AI: it doesn’t just answer, it takes action — reading files, writing code, running commands — toward a goal you set.",
      "The one big idea: you design the box, Claude builds inside it. The box is the context, rules, and limits you set. You are the architect — you decide what gets built, set the limits, and give final approval. Claude is the fast, capable contractor who builds inside those walls.",
    ],
    glossary: [
      {
        term: "Agentic AI",
        def: "AI that takes actions toward a goal — reading, writing, and running commands — not just answering questions.",
      },
      {
        term: "The box",
        def: "The context, rules, and limits you set for Claude. A clear box is what keeps a fast build from becoming a fast mess.",
      },
      {
        term: "CLAUDE.md",
        def: "A plain-text file of project facts and rules Claude reads every session, so it never re-guesses your setup.",
      },
      {
        term: "Rule",
        def: "A hard limit Claude always follows — e.g. “always ask before deploying to production.”",
      },
      {
        term: "Plan mode",
        def: "A mode where Claude can only read and propose — nothing gets created until you say go.",
      },
      {
        term: "The loop",
        def: "Plan → Build → Review → Verify. The four-beat rhythm you repeat for every task in every phase.",
      },
    ],
    dos: [
      "Read this once so the six words and the loop are familiar before you start.",
      "Treat yourself as the architect — decide the what and the limits.",
      "Expect Claude to take actions, and to pause for your approval.",
    ],
    donts: [
      "Open Claude, type a request, and just hope for the best.",
      "Assume speed equals good judgment about your project.",
      "Try to learn to code first — that isn’t the job here.",
    ],
    checklist: [
      "I can name the four beats of the loop from memory",
      "I understand “I design the box, Claude builds inside it”",
      "I know Claude takes actions, not just answers",
    ],
  },
  {
    id: "phase1",
    num: 1,
    group: "The lifecycle",
    title: "Idea to Requirements",
    subtitle:
      "Turn a fuzzy idea into a clear, written description Claude can act on.",
    meta: "Phase 1 of 8 · ~20 min",
    intro: [
      "Most people skip straight from “I have an idea” to “build it.” But every gap in a fuzzy idea becomes a guess Claude makes silently — and you won’t find out the guess was wrong until there’s real code to unwind.",
      "Get the vision first. This phase is a plain-English conversation that ends in a short written note — the first walls of the box: who this is for, what problem it solves, what “done” looks like, and what is deliberately out of scope.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Agree on the four questions worth pushing on — who it’s for, the problem, what “done” means, and what’s out of scope. You don’t need the answers yet, just the questions.",
      },
      {
        key: "Build",
        summary:
          "Talk the idea through with Claude in plain language and let it write the short requirements note as you go.",
      },
      {
        key: "Review",
        summary:
          "Read the note back. Does every line match what you actually meant? Fix anything vague before it hardens into code.",
      },
      {
        key: "Verify",
        summary:
          "Confirm the note answers all four questions and names what’s explicitly excluded. That’s your first box.",
      },
    ],
    tools: [
      {
        name: "Claude chat or Claude Code",
        does: "Talk through your idea in plain language — no files, folder, or code needed yet.",
        when: "Before you’ve started any project.",
      },
    ],
    sayThis:
      "Here’s my rough idea: [describe it in 2–3 sentences]. Before we build anything, ask me the questions you’d need answered — who this is for, what problem it solves, what “done” looks like, and what should be out of scope for a first version. Ask one at a time and push back if my answers are vague.",
    notThis:
      "Build me an app for [my idea]. You’ll figure out the details as you go.",
    dos: [
      "Spend ~20 minutes in conversation before any code exists.",
      "Let Claude find the gaps by asking you questions one at a time.",
      "Write down what is explicitly out of scope for v1.",
    ],
    donts: [
      "Jump from “I have an idea” straight to “build it.”",
      "Leave “done” undefined and hope Claude guesses right.",
      "Accept your own vague answers — make Claude push back.",
    ],
    checklist: [
      "Wrote who this is for and the problem it solves",
      "Defined what “done” looks like in one sentence",
      "Listed what’s explicitly out of scope for v1",
    ],
  },
  {
    id: "phase2",
    num: 2,
    group: "The lifecycle",
    title: "Architecture and Setup",
    subtitle: "Design the system and build the box before writing code.",
    meta: "Phase 2 of 8 · usually once per project",
    skip: "Continuing an existing project that already has a working CLAUDE.md and .claude/settings.json? Jump straight to Phase 3.",
    intro: [
      "Before Claude writes a single line, you make two decisions: what tools you’ll build with (your tech stack — language, framework, database), and what Claude may do without asking you first.",
      "What you write here is the box: the context, rules, and limits Claude works inside. A clear box means Claude already knows your stack, conventions, and hard limits before you ask for the first feature. Skip it, and Claude re-guesses all three, differently, every session.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Decide two things — your tech stack, and what Claude may do on its own. Have the conversation in plan mode so nothing gets created yet.",
      },
      {
        key: "Build",
        summary:
          "Write both decisions down: the stack into CLAUDE.md, the permissions into .claude/settings.json. That’s the box, made real.",
      },
      {
        key: "Review",
        summary:
          "Check the permissions are as tight as they can be. An over-open permission means one bad turn can do real damage.",
      },
      {
        key: "Verify",
        summary:
          "Start a fresh session and confirm Claude reads and respects the box without being reminded.",
      },
    ],
    tools: [
      {
        name: "Claude Sonnet 5",
        does: "Talks through stack options and trade-offs, and flags choices that are hard to reverse.",
        when: "The everyday choice — switch to Opus 4.8 for sensitive data or genuinely complex design.",
      },
      {
        name: "plan mode",
        does: "Lets Claude discuss and propose a stack and a box without creating any files until you say go.",
        when: "For this whole conversation, before anything is written down.",
      },
    ],
    sayThis:
      "Here are my requirements: [paste the note]. In plan mode, propose a tech stack with trade-offs, flag anything hard to reverse, and draft a CLAUDE.md plus a tight permission list. Don’t create anything until I approve.",
    notThis: "Set up whatever stack you think is best and start building.",
    dos: [
      "Decide stack and permissions once, deliberately, and write them down.",
      "Keep Claude’s standing permissions as tight as the work allows.",
      "Use plan mode so nothing is created before you approve.",
    ],
    donts: [
      "Let Claude re-guess your stack every new session.",
      "Grant broad permissions “to save time” on setup.",
      "Give Claude a standing production credential.",
    ],
    checklist: [
      "Tech stack chosen and written into CLAUDE.md",
      "Permissions set in .claude/settings.json — as tight as possible",
      "A fresh session reads and respects the box",
    ],
  },
  {
    id: "phase3",
    num: 3,
    group: "The lifecycle",
    title: "Planning and Task Breakdown",
    subtitle:
      "Break the work into small, right-sized tasks Claude can finish one at a time.",
    meta: "Phase 3 of 8 · spec-first thinking",
    skip: "If the whole job is one small, obvious task, go straight to Build.",
    intro: [
      "Type one big request and hope, and Claude either builds the whole thing in a single long pass or quietly fills gaps you never agreed to. Either way you discover the problem after a lot of code exists — the most expensive moment to change direction.",
      "Break the work into a list of small tasks and you see the shape of the whole job before any of it is built. This is spec-first thinking: the smallest useful spec is an ordered list of tasks, each so small you can check it and know it’s done.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Agree how small counts as “small enough” (aim for one focused sitting per task) and that order must respect dependencies.",
      },
      {
        key: "Build",
        summary:
          "In plan mode, let Claude read the requirements and draft a first-pass ordered task list — no code yet.",
      },
      {
        key: "Review",
        summary:
          "Read the list. Is anything too big, missing, or out of order? A bad plan is cheap to fix; bad code is not.",
      },
      {
        key: "Verify",
        summary:
          "Confirm each task is independently checkable and the order has no hidden dependencies before you start building.",
      },
    ],
    tools: [
      {
        name: "Plan mode",
        does: "Claude reads your requirements, proposes a first-pass task list, and waits for your OK before doing anything.",
        when: "Turn it on with /plan before breaking down any real work.",
      },
      {
        name: "Skill: task-breakdown",
        does: "A saved recipe for turning a requirement into right-sized tasks the same way each time.",
        when: "You do this often and want it consistent.",
      },
    ],
    sayThis:
      "Here’s my current task list for [feature]. Before I start building, tell me: is anything too big to finish in one sitting, is anything missing, and is the order right given the dependencies?",
    notThis: "Just build the whole [feature] — figure out the steps as you go.",
    dos: [
      "Size every task to one focused sitting.",
      "Order tasks so dependencies come first.",
      "Get the plan reviewed before a line of code is written.",
    ],
    donts: [
      "Hand over one giant request and hope.",
      "Let Claude fill in un-agreed gaps mid-build.",
      "Skip planning on work with real size or uncertainty.",
    ],
    checklist: [
      "Work is an ordered list of small, checkable tasks",
      "Each task fits one focused sitting",
      "Order respects dependencies",
    ],
  },
  {
    id: "phase4",
    num: 4,
    group: "The lifecycle",
    title: "Implementation",
    subtitle: "Let Claude write the code — inside the box, one task at a time.",
    meta: "Phase 4 of 8 · run it once per task",
    intro: [
      "This is the phase people picture when they imagine “AI coding.” Claude doesn’t write your whole app from one request — it writes one focused task at a time, inside the box you built and the plan you agreed on.",
      "Two habits do most of the work: match the model to the task instead of always reaching for the strongest one, and keep each conversation to one concern — start fresh when you switch tasks.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Pick the single task, the model that fits it, and whether Claude should explore the code first or edit right away.",
      },
      {
        key: "Build",
        summary:
          "Let Claude implement just that one task. Start a fresh chat if this is a new, unrelated concern.",
      },
      {
        key: "Review",
        summary:
          "Read the diff — the exact record of every line that changed — before you accept it.",
      },
      {
        key: "Verify",
        summary:
          "Run it. Confirm the task actually does what you asked before moving to the next one.",
      },
    ],
    tools: [
      {
        name: "Claude Haiku 4.5",
        does: "Fast and cheap; good for simple work.",
        when: "Quick questions, one-file edits, boilerplate.",
      },
      {
        name: "Claude Sonnet 5",
        does: "The best balance of quality and cost.",
        when: "Most everyday coding — your default.",
      },
      {
        name: "Claude Opus 4.8",
        does: "The deepest reasoning.",
        when: "Hard architecture, subtle bugs, security-critical work, or a failed first attempt.",
      },
      {
        name: "Claude Fable 5",
        does: "The most capable and autonomous model.",
        when: "A large, open-ended task you’d hand off for hours.",
      },
    ],
    sayThis:
      "Let’s do just this one task: [task]. Use Sonnet 5. Read the relevant files first if you need to, then make the change and show me the diff before anything else.",
    notThis:
      "Now also fix that other thing, and refactor the styling while you’re in there.",
    dos: [
      "Do one task per conversation.",
      "Match the model to the task’s difficulty.",
      "Read every diff before accepting it.",
    ],
    donts: [
      "Ask for the whole app in a single request.",
      "Let three unrelated threads share one chat.",
      "Reach for the strongest model for trivial work.",
    ],
    checklist: [
      "Worked one task at a time",
      "Chose a model that fit each task",
      "Read the diff before accepting each change",
    ],
  },
  {
    id: "phase5",
    num: 5,
    group: "The lifecycle",
    title: "Review and Testing",
    subtitle:
      "Catch problems before they ship — with Claude, and with your own eyes.",
    meta: "Phase 5 of 8 · you are the last gate",
    intro: [
      "Claude can write code that runs and is still wrong. It can report “all tests pass” and still leave a door open to the wrong input. This phase closes that gap before the change reaches real people, donors, or data.",
      "Two kinds of checking matter, and neither replaces the other. Tests and a security scan catch what a machine catches reliably. Reading the diff yourself catches what only you know: whether this matches what you asked for.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Decide what this change needs checked. Does it touch login, payments, or personal data? If so, a security scan is mandatory — not optional.",
      },
      {
        key: "Build",
        summary:
          "Run the tests and, where needed, a security scan. Have Claude add tests for behavior that isn’t covered.",
      },
      {
        key: "Review",
        summary:
          "Read the diff line by line. Confirm it does what you asked — not just that it runs.",
      },
      {
        key: "Verify",
        summary:
          "Run the key test more than once. “It worked once” is not “it works every time.”",
      },
    ],
    tools: [
      {
        name: "plan mode",
        does: "Has Claude list what it intends to check — which files, which tests, what’s security-sensitive — before touching anything.",
        when: "Any change over a couple of files, or anything touching login, payments, or personal data.",
      },
      {
        name: "CLAUDE.md rule",
        does: "Makes “always security-scan anything touching login, input, data, or money” automatic for every future change.",
        when: "Set it once; revisit when what counts as sensitive changes.",
      },
    ],
    sayThis:
      "Before we call this done: run the tests, and since this touches [login/payments/data], run a security scan too. Then walk me through the diff and tell me where it could still be wrong.",
    notThis: "Tests pass, so we’re good — ship it.",
    dos: [
      "Read the full diff yourself, every time.",
      "Security-scan anything touching login, input, data, or money.",
      "Run key tests more than once to rule out luck.",
    ],
    donts: [
      "Trust “all tests pass” as proof of correctness.",
      "Treat a security scan as optional under deadline.",
      "Assume someone downstream will catch it — no one is.",
    ],
    checklist: [
      "Read the diff line by line",
      "Ran a security scan on anything sensitive",
      "Confirmed key behavior passes on a repeat run",
    ],
  },
  {
    id: "phase6",
    num: 6,
    group: "The lifecycle",
    title: "Deployment",
    subtitle: "Get your finished software out into the world, safely.",
    meta: "Phase 6 of 8 · where mistakes get expensive",
    intro: [
      "Deployment means moving your software onto a server on the internet, so people can open a link and use it for real. Until that happens, nothing you built has helped anyone yet.",
      "It’s also where mistakes get expensive fastest. A bad change on your laptop is easy to undo; a bad change on the live version can lock out users or expose data. So you never hand Claude a standing production credential, and you look at what’s about to happen before it happens.",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Agree where the software will live, how many environments you actually need, and the exact command that ships code. Write it into CLAUDE.md.",
      },
      {
        key: "Build",
        summary:
          "Set up deployment in plan mode first, so you approve the steps — not just the result.",
      },
      {
        key: "Review",
        summary:
          "Check labeled commits so you can find and undo exactly the change that broke something.",
      },
      {
        key: "Verify",
        summary:
          "Confirm the live version works, and that production still requires your explicit go-ahead.",
      },
    ],
    tools: [
      {
        name: "CLAUDE.md",
        does: "Stores the deploy facts as standing rules: platform, environments, and the exact deploy command.",
        when: "Once, before your first deploy — update it whenever the setup changes.",
      },
      {
        name: "rule",
        does: "A hard limit such as “always ask before deploying to production.”",
        when: "Set it during planning, before Claude touches any deploy step.",
      },
      {
        name: "plan mode",
        does: "Claude lays out its intended deploy steps before changing anything.",
        when: "Any time you set up or change how deployment works.",
      },
    ],
    sayThis:
      "Before we deploy: what platform are we using, do we need separate dev, staging, and production or is one enough for a project this size, and what’s the exact command that ships code? Write the answers into CLAUDE.md, and add a rule to always ask me before touching production.",
    notThis: "Just push it live — use whatever credentials you have.",
    dos: [
      "Write platform, environments, and the deploy command into CLAUDE.md.",
      "Require explicit approval before any production change.",
      "Keep clear, labeled commits so any change can be undone.",
    ],
    donts: [
      "Give Claude a standing production credential.",
      "Deploy straight to production without a look first.",
      "Spin up more environments than a small project needs.",
    ],
    checklist: [
      "Platform, environments, and deploy command in CLAUDE.md",
      "A rule guards production behind your approval",
      "Commits are labeled clearly enough to undo",
    ],
  },
  {
    id: "phase7",
    num: 7,
    group: "The lifecycle",
    title: "Maintain and Iterate",
    subtitle: "Keep it working, keep the context fresh, and improve over time.",
    meta: "Phase 7 of 8 · the loop, smaller and faster",
    skip: "Skip only if this project truly ends at launch and no one will ever touch it again.",
    intro: [
      "Shipping doesn’t end the work — it starts a smaller, faster version of the same loop. People find bugs, ask for changes, and use the tool in ways you didn’t expect. That means the software is alive.",
      "Two things quietly go stale if you ignore them: your context (what Claude currently knows about the project) and your rules (what you’ve told it to always do, in CLAUDE.md). The highest-leverage habit here costs 30 seconds: every time you fix something, ask “does CLAUDE.md need to know this?”",
    ],
    loop: [
      {
        key: "Plan",
        summary:
          "Read the bug report or request, decide exactly what should change, and whether it’s a one-off fix or something the box should learn.",
      },
      {
        key: "Build",
        summary:
          "Make the smallest change that fixes it. Start a fresh session so stale context doesn’t drag quality down.",
      },
      {
        key: "Review",
        summary:
          "Reread CLAUDE.md — the bug may exist because a rule was missing, not just a coding mistake.",
      },
      {
        key: "Verify",
        summary:
          "Confirm the fix holds, and update CLAUDE.md if this should never happen again.",
      },
    ],
    tools: [
      {
        name: "CLAUDE.md",
        does: "Reread before deciding anything — the bug may trace to a missing rule or convention.",
        when: "Before you decide how to fix anything.",
      },
      {
        name: "plan mode",
        does: "Has Claude read the report and files, then describe what’s wrong and how it’d fix it before changing anything.",
        when: "Any fix that isn’t an obvious one-line typo, or that touches more than one file.",
      },
      {
        name: "/clear (fresh context)",
        does: "Starts a clean conversation so old, unrelated context stops costing quality and money.",
        when: "Whenever you switch to a new bug or request.",
      },
    ],
    sayThis:
      "Here’s the bug report: [paste]. Before fixing anything, read CLAUDE.md and the relevant files, tell me what you think is wrong, and whether this should become a standing rule so it can’t happen again.",
    notThis: "Just patch it quickly, we’ll worry about the rest later.",
    dos: [
      "After every fix, ask whether CLAUDE.md should learn it.",
      "Start fresh context for each new bug or request.",
      "Reread the rules before assuming it’s a code mistake.",
    ],
    donts: [
      "Let long conversations run stale and expensive.",
      "Keep a rule that boxes in a newer, better model.",
      "Treat every fix as a one-off with no lesson.",
    ],
    checklist: [
      "Fixed the issue with the smallest safe change",
      "Asked whether CLAUDE.md needs to learn the fix",
      "Started fresh context for the new task",
    ],
  },
  {
    id: "phase8",
    num: 8,
    group: "Grow",
    title: "Grow and Advanced",
    subtitle: "Optional power-ups for when you outgrow the defaults.",
    meta: "Phase 8 of 8 · a shelf, not a step",
    intro: [
      "You now have the whole core loop: a box you set up once, and a plan-build-review-verify cycle you repeat for every task. That’s genuinely enough to ship good software — nothing past this point is required.",
      "This phase is a shelf of upgrades, not a next step in order. Each one solves exactly one recognizable pain. Read it once so you know what exists, then reach for a tool the day you actually feel that pain — not before.",
    ],
    powerups: [
      {
        name: "Subagents",
        body: "A helper Claude creates for one job, with its own context window — so heavy digging like reading dozens of files doesn’t crowd out your main conversation.",
        reachWhen: "Research-heavy moments; Claude often spins these up on its own.",
      },
      {
        name: "Agent teams & worktrees",
        body: "Several full agents, each in its own copy of the project (a worktree, so they can’t overwrite each other), coordinated by one lead you talk to.",
        reachWhen: "A task would take one helper 10+ minutes and its pieces are genuinely independent.",
      },
      {
        name: "Explore, then edit",
        body: "A helper reads and reports on unfamiliar code first; the main conversation edits with the full picture, without cluttering the chat.",
        reachWhen: "The pattern you’ll actually use day to day on unfamiliar code.",
      },
      {
        name: "Sequential pipeline",
        body: "Research → plan → build → review, each stage handing its output to the next.",
        reachWhen: "A feature with clear, ordered stages.",
      },
      {
        name: "Parallel review",
        body: "More than one reviewer checks the same change at once — say, one for quality and one for security.",
        reachWhen: "High-stakes changes worth two independent sets of eyes.",
      },
      {
        name: "Skills & saved recipes",
        body: "Turn a workflow you repeat into a saved recipe Claude runs the same way every time.",
        reachWhen: "You’ve done the same multi-step task by hand more than twice.",
      },
    ],
    dos: [
      "Read this once so you know what’s on the shelf.",
      "Adopt a tool the day a real pain sends you looking.",
      "Keep small projects on the core loop.",
    ],
    donts: [
      "Adopt structure a project doesn’t need.",
      "Reach for teams when one focused pass would do.",
      "Treat this phase as required next steps.",
    ],
    checklist: [
      "I know what’s on the shelf without adopting it all",
      "I’ll reach for a power-up only when a real pain appears",
      "My small projects still run on the core loop",
    ],
  },
];

export const groupOrder: Phase["group"][] = ["Start", "The lifecycle", "Grow"];
