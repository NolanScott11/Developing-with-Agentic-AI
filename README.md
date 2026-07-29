# Developing with Agentic AI

An interactive, single-file web guide to building real software with **Claude** — the agentic-AI coding assistant — from a first idea all the way to a deployed, hosted app. It's written in plain language for people who direct Claude rather than hand-write every line, and it walks through the software development lifecycle, phase by phase, showing the best techniques, tips, and tricks to more effectively and efficiently create software using agentic AI.

**▶ Live guide:** https://nolanscott11.github.io/Developing-with-Agentic-AI/

> Prefer offline? Download `index.html` and open it in any browser — it's fully self-contained (all code, styles, and fonts embedded), works with no internet, and can be shared as a single file.

---

## What's inside the guide

- **Orientation** — the mindset ("you design the box, Claude builds inside it"), the core vocabulary, and the four-beat loop the whole guide repeats.
- **The lifecycle (Phases 1–7)** — Idea to Requirements, Architecture & Setup, Planning & Task Breakdown, Implementation, Review & Testing, Deployment, and Maintain & Iterate.
- **Ship it** — the practical "idea → live" layer: setting up a **GitHub** repo the right way for agentic coding, standing up a **database** (Supabase), and **deploying/hosting** the app (Vercel).
- **Building at scale** — deeper chapters on **security & boundaries**, **orchestrating agents** (subagents + workflow patterns), **creating your own skills/hooks/rules**, and **context & memory** on large projects.

### Features
- Sidebar navigation with per-phase progress tracking
- Full-text **search** across the whole guide, with in-page highlighting and jump-to-match (even inside collapsible sections)
- Deep-linkable "level up" prompts that connect each phase to the relevant advanced chapter
- Copy-ready example prompts, worked examples, and checklists throughout
- Clean, editorial, desktop-first design (light theme, embedded typefaces)

---

## How it's built

The site is a **React 18 + TypeScript** application styled with **Tailwind CSS**, then bundled into a single self-contained `index.html` (JavaScript, CSS, and fonts all inlined) so it can be opened or shared as one file with no build step or server.

The source lives in [`/source`](./source):

```
source/
├── src/
│   ├── App.tsx              # app shell: sidebar + reading pane
│   ├── components/          # Sidebar, PhaseView, BrandMark, UI
│   ├── phase-content.ts     # the guide's core content
│   ├── guide.ts             # merges content + added chapters/links
│   ├── ship-it.ts           # the "Ship it" chapters
│   └── *.css                # design tokens and content styling
├── package.json
└── tailwind.config.cjs
```

---

## Sources & acknowledgements

The guide's substance was synthesized from the author's own research compendium, which in turn drew on the work below. These are linked for credit and further reading — none of their material is reproduced in this repository.

- **Everything Claude Code (ECC)** — an open-source framework of skills, agents, rules, hooks, and memory systems for Claude Code — https://github.com/affaan-m/ecc
- **Anthropic — "Building Effective AI Agents"** — https://www.anthropic.com/engineering/building-effective-agents
- **Anthropic — "How Claude Code works in large codebases: best practices and where to start"** — https://claude.com/blog/how-claude-code-works-in-large-codebases-best-practices-and-where-to-start
- **Claude Platform docs — "Prompting Claude"** — https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5
- **Claude Code documentation** — https://code.claude.com/docs
- **SK / QAPulse — "Claude Code Complete Guide: Features, Workflows, Best Practices & Real-World Use Cases"** — https://www.skakarh.com/blog/claude-code-complete-guide

## Credits

Content written by **Nolan Scott**. Built with **Claude Code**.

## License

Released under the **MIT License** — see [`LICENSE`](./LICENSE). You're free to use, modify, and share it; just keep the copyright notice.
