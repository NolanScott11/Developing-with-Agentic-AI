/*
  Merges the verbatim base guide (phase-content.ts) with the large-project
  material: three new "Building at Scale" chapters, in-place deepenings on
  Phases 2–5, the removal of Phase 8's small-project skip note, and cross-
  reference pointers. Substance drawn from the project's Source Compendium.
  The base file stays verbatim; all additions live here.
*/
import { phases as basePhases, type Phase } from "./phase-content";
import { shipItChapters } from "./ship-it";
export type { Phase };

export const groupOrder: string[] = [
  "Start",
  "The lifecycle",
  "Ship it",
  "Building at scale",
];

/* ------------------------------------------------------------------ *
 * 1. THREE NEW CHAPTERS
 * ------------------------------------------------------------------ */

const securityHtml = `
<div class="breadcrumb">Building at Scale · <b>Security &amp; Boundaries</b></div>
<div class="phasehead"><div><h1>Security &amp; Boundaries</h1><p class="phase-sub">Treat the agent as an actor with real permissions — and make the limits structural, not hopeful.</p></div></div>
<div class="why">
<p class="lead">On a small personal tool you can lean on good sense. The moment real users, real data, or real money are involved, that stops being enough — and agentic development adds a risk ordinary application security doesn't fully cover.</p>
<p>The agent itself is a runtime with real permissions, and anything it reads can shape what it does next. This chapter is a boundary category of its own, separate from the code-quality checks in Review and Testing: rules and review tell the agent how to write good code; this tells you how to keep a capable, semi-autonomous actor from doing damage.</p>
</div>
<h2>The one idea that drives everything</h2>
<p>Once text enters the agent's context, there is no reliable line between "data" it is reading and "instructions" it should follow. A web page it fetched, an email, an uploaded file, a comment on a pull request — any of it can contain text that says, in effect, "ignore your task and do this instead," and the agent may act on it. This is called <b>prompt injection</b>. Treat every piece of untrusted content as potentially adversarial, not as inert data the agent is merely reading.</p>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">The practical test</div><p>If the agent can read it and you did not write it, assume it could be trying to steer the agent.</p></div>
<h2>Give the agent its own limited identity</h2>
<p>Do not hand the agent your own full access. Give it its own credentials, scoped down to only what the task needs and short-lived so they expire on their own. A compromised agent holding a developer's full permissions is a compromised developer.</p>
<div class="saydontsay">
  <div class="sds-col good"><div class="sds-h">✅ Say this</div><div class="sds-prompt" data-copy>Set up a separate, read-only database credential for this analysis task, and make it expire in an hour.</div><p class="sds-why">Scoped and short-lived: the worst case is contained by what the credential can even do.</p></div>
  <div class="sds-col bad"><div class="sds-h">❌ Not this</div><div class="sds-prompt">Use my admin login so it can do whatever it needs.</div><p class="sds-why">One bad turn now has your full access — a compromised agent is a compromised you.</p></div>
</div>
<h2>Separate reading untrusted input from acting on it</h2>
<p>Split the job in two. One step — or one subagent — reads and summarizes the untrusted material; a second step, the only one with real permission to act, sees only that cleaned summary, never the raw content. And just after the agent has read anything untrusted, do not let it take a destructive action in the same turn without a checkpoint.</p>
<p>The true last line of defense is narrow permissions. An injected "run this command" simply fails if that command is not on the allow-list. Keep genuinely destructive actions — pushing, deleting, piping a remote script into a shell, installing packages — off the automatic allow-list and require an explicit prompt each time.</p>
<h2>Watch your supply chain</h2>
<p>The skills, hooks, and connected tools (MCP servers) you install are executable code that runs with your own privileges — effectively a package manager with no lockfile and no signing. Before installing anything third-party:</p>
<ul>
<li>Read what tools it asks for — a "changelog helper" that wants shell and network access is a red flag — and read any bundled scripts.</li>
<li>Prefer a known author, and <b>pin a specific version</b> rather than tracking a moving branch, since silent auto-update is how supply-chain attacks spread.</li>
<li>Try it at personal scope before sharing it project-wide, and prune what you stop using.</li>
<li>Turn on any setting that disables inline shell execution whenever third-party code is present — and always on a repository with real credentials.</li>
</ul>
<h2>When something goes wrong: the incident runbook</h2>
<p>Improvising during an incident is how a small problem becomes a big one. Follow a fixed order:</p>
<ol class="numbered-plain">
<li>Stop the session immediately.</li>
<li>Capture the transcript as evidence — but do not paste it anywhere public, since it may itself contain secrets.</li>
<li>Check <code>git status</code> and the reflog, and undo any unintended commits.</li>
<li>Review the tool-call log to see exactly what ran.</li>
<li>Rotate any credential that might have been exposed.</li>
<li>Write the incident up as a new rule so it cannot recur the same way.</li>
</ol>
<div class="box ask askbox"><span class="bx-icon">🤖</span><div class="bx-h">Ask Claude about this chapter</div><p style="margin-bottom:0">Copy this into your Claude session:</p><pre data-copy>Review my .claude/settings.json. List every allowed command that could modify or delete data, reach the network, or install software. Then propose a tighter allow-list, plus an explicit deny-list for the dangerous ones, and explain the risk each denied command carries.</pre></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="s1">
<li data-id="s1c0"><span class="cbox">✓</span><span class="ctext">Untrusted input (web pages, files, PR comments) is treated as adversarial, not trusted.</span></li>
<li data-id="s1c1"><span class="cbox">✓</span><span class="ctext">The agent has its own scoped, short-lived credentials — not your full access.</span></li>
<li data-id="s1c2"><span class="cbox">✓</span><span class="ctext">Destructive actions require an explicit prompt; they are not on the automatic allow-list.</span></li>
<li data-id="s1c3"><span class="cbox">✓</span><span class="ctext">Every third-party skill, plugin, or MCP server was read and version-pinned before installing.</span></li>
<li data-id="s1c4"><span class="cbox">✓</span><span class="ctext">A written incident runbook exists, and it ends in "turn it into a rule."</span></li>
</ul>
<button class="markbtn" data-mark="s1">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const orchestrationHtml = `
<div class="breadcrumb">Building at Scale · <b>Orchestrating Agents</b></div>
<div class="phasehead"><div><h1>Orchestrating Agents</h1><p class="phase-sub">Break a big build into scoped workers, and pick the coordination pattern that fits the job.</p></div></div>
<div class="why">
<p class="lead">On a large project, one long conversation trying to do everything is exactly where quality quietly drops. The fix is to break the work into bounded workers and coordinate them deliberately.</p>
<p>A <b>subagent</b> is a helper the agent creates for one job. It gets its own context window — its own separate slice of what the model can hold in mind — so heavy digging, like reading dozens of files, doesn't crowd out your main conversation. It does the work and returns only its result, not everything it read. Your job shifts from writing every line to designing the boundaries: which worker gets which tools and which model, and how the pieces hand off.</p>
</div>
<h2>The pattern you'll use most: explore, then edit</h2>
<p>A read-only subagent maps a subsystem and writes what it found to a file; then the main, edit-capable agent implements against that file with the full picture already in hand. The anti-pattern it fixes is doing broad investigation and file edits in one long session, which both burns context and risks acting on half-understood code.</p>
<h2>Five ways to coordinate agents</h2>
<p>Start with the simplest thing that works — one good prompt — and add structure only when that provably falls short. When you do need coordination, five patterns cover most needs:</p>
<div class="tablewrap"><table><thead><tr><th>Pattern</th><th>What it is</th><th>Reach for it when…</th></tr></thead><tbody>
<tr><td><b>Prompt chaining</b></td><td>A fixed sequence of steps with a check between them.</td><td>The task has clear, ordered stages and a bad early step should stop the rest.</td></tr>
<tr><td><b>Routing</b></td><td>Classify the request first, then send it to a specialized handler.</td><td>Different kinds of request need different prompts, tools, or model tiers.</td></tr>
<tr><td><b>Parallelization</b></td><td>Split into independent subtasks run at once — or run the same task several times and vote.</td><td>You want speed (independent pieces) or confidence (aggregate and vote).</td></tr>
<tr><td><b>Orchestrator-workers</b></td><td>A lead breaks up a task whose shape isn't known in advance and delegates the pieces.</td><td>You don't know upfront which files a change will touch.</td></tr>
<tr><td><b>Evaluator-optimizer</b></td><td>One agent produces, a second critiques against a rubric, and they loop.</td><td>"Good enough" can be measured, and iterating improves it.</td></tr>
</tbody></table></div>
<h2>A roster of scoped workers</h2>
<p>On a large build, give each stage its own agent with a defined role, the exact tools it may use, and a model tier matched to the stakes. The tool list <b>is</b> the boundary: a reviewer restricted to read-only tools cannot make an edit, no matter what it decides mid-task — its role can never quietly blur from planner into implementer.</p>
<div class="tablewrap"><table><thead><tr><th>Role</th><th>What it does</th><th>Tools it gets</th></tr></thead><tbody>
<tr><td><b>Planner / architect</b></td><td>Reads the code and proposes a plan.</td><td>Read-only</td></tr>
<tr><td><b>Code reviewer</b></td><td>Checks a diff for quality and maintainability.</td><td>Read-only</td></tr>
<tr><td><b>Security reviewer</b></td><td>A dedicated pass over auth, input handling, and data access.</td><td>Read-only</td></tr>
<tr><td><b>Test / TDD enforcer</b></td><td>Writes tests and holds the coverage floor.</td><td>Read + write tests</td></tr>
<tr><td><b>Refactor / cleanup</b></td><td>Tightens code without changing behavior.</td><td>Read + edit, often scoped to one path</td></tr>
<tr><td><b>Docs sync</b></td><td>Updates documentation to match the code.</td><td>Read + edit docs</td></tr>
</tbody></table></div>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Good to know</div><p>The point isn't a big roster — it's that each worker's tools are its cage. Set them deliberately, before you worry about wording the prompt.</p></div>
<h2 id="create-an-agent">How to create an agent</h2>
<p>An agent is a single markdown file. Project agents live at <code>.claude/agents/&lt;name&gt;.md</code>, committed so your whole project delegates to the same roster; personal ones live at <code>~/.claude/agents/&lt;name&gt;.md</code>. A project agent overrides a personal one of the same name.</p>
<p>The file opens with a small frontmatter block, then the agent's instructions:</p>
<ul>
<li><b>name</b> and <b>description</b> — the description doubles as the delegation trigger, so phrase it like a condition ("use this proactively whenever code changes"), not a label.</li>
<li><b>tools</b> — the exact tools this agent may use. This list <b>is</b> the boundary: leave out write and shell access and the agent simply cannot edit or run anything.</li>
<li><b>model</b> — the tier it runs on, matched to the stakes of the job.</li>
</ul>
<p>Below the frontmatter goes the persona: its role in a sentence or two, the step-by-step process it follows, and — critically — the exact output format it must return, so whatever calls it gets a predictable, parseable result instead of free-form prose.</p>
<div class="example"><div class="ex-head">Example — a read-only review agent (.claude/agents/code-reviewer.md)</div><div class="ex-body"><pre data-copy>---
name: code-reviewer
description: Use proactively whenever code changes, before a commit.
tools: Read, Grep, Glob
model: claude-sonnet-5
---
You review a diff for correctness, security, and maintainability.
Process: read the diff, then the files it touches, then report.
Only report a finding you can prove, with file:line and a concrete
failure. Output a list of { severity: blocker | note, location, issue }.
If nothing is wrong, say "No issues found."</pre></div></div>
<h2>When to build a team — and when not to</h2>
<p>For large, genuinely parallel work, a lead agent can coordinate several teammate agents against a shared task board, each in its own copy of the project (a <b>git worktree</b>) so their edits can't collide. Reserve this for work that is loosely coupled and big enough to justify the overhead — a rough test is that a task should be more than a few minutes of single-agent work before it's worth splitting. Assign any shared file to a single agent, or have each build a self-contained piece and let one agent do the final wiring pass.</p>
<h2 id="mcp-servers">Giving an agent new reach: MCP servers</h2>
<p>An agent is only as capable as the tools it can call. An <b>MCP server</b> (Model Context Protocol) is a small helper program that gives it new abilities beyond reading files and running commands — querying a live database, reading and writing tickets, pulling real error reports. A few things decide whether it actually works: add it to your settings file and <b>restart the tool</b> (forgetting to restart is the single most common "why isn't it showing up"); give each server a narrow job (a deploy-status server should not also be able to trigger deploys); and build the fundamentals — context file, hooks, skills — before reaching for MCP, not the other way around.</p>
<p>Getting one is usually a matter of installing, not building. Anthropic and the community publish ready-made MCP servers for common systems — GitHub, Postgres, Slack, Google Drive, and many more — so start by checking whether one already exists for the tool you want to reach. To add it in Claude Code, register the server in your settings: the command that launches it (often a short <code>npx</code> one-liner) plus any API key or token it needs, supplied as an environment variable — or use the <code>claude mcp add</code> command — then restart Claude so it picks the server up. If nothing fits your tool, you can write your own with an official MCP SDK, but reach for that only after ruling out an existing server.</p>
<h2>Make agent-driven review trustworthy</h2>
<p>An AI reviewer only earns its keep if it doesn't cry wolf — require proof, and allow "nothing wrong" as a real answer.</p>
<div class="saydontsay">
  <div class="sds-col good"><div class="sds-h">✅ Say this</div><div class="sds-prompt" data-copy>Review this diff for security issues. Only report a finding if you can name the exact location, a concrete way it fails, and why existing checks don't already catch it. If there's nothing, say so.</div><p class="sds-why">Requires proof for each finding and makes "zero findings" a valid, expected outcome.</p></div>
  <div class="sds-col bad"><div class="sds-h">❌ Not this</div><div class="sds-prompt">Look this over and tell me what's wrong.</div><p class="sds-why">Invites plausible-sounding filler findings that aren't actually real.</p></div>
</div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="s2">
<li data-id="s2c0"><span class="cbox">✓</span><span class="ctext">Big reads happen in a read-only subagent that reports back a summary (explore-then-edit).</span></li>
<li data-id="s2c1"><span class="cbox">✓</span><span class="ctext">Each stage's agent has a tool list scoped to exactly what it needs.</span></li>
<li data-id="s2c2"><span class="cbox">✓</span><span class="ctext">The coordination pattern is chosen deliberately, starting from the simplest that works.</span></li>
<li data-id="s2c3"><span class="cbox">✓</span><span class="ctext">Teams and worktrees are used only for large, loosely-coupled work.</span></li>
<li data-id="s2c4"><span class="cbox">✓</span><span class="ctext">AI review requires proof for findings and allows "nothing wrong" as valid.</span></li>
</ul>
<button class="markbtn" data-mark="s2">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const memoryHtml = `
<div class="breadcrumb">Building at Scale · <b>Context &amp; Memory at Scale</b></div>
<div class="phasehead"><div><h1>Context &amp; Memory at Scale</h1><p class="phase-sub">Keep what matters in view, let go of what doesn't, and never lose hard-won knowledge between sessions.</p></div></div>
<div class="why">
<p class="lead">Two opposite failures show up on any project big enough to outlast a single conversation: forgetting everything between sessions, and drowning one session in so much irrelevant context that quality drops.</p>
<p>Both are context problems, and both have concrete fixes you can adopt this week — not vague aspirations, but specific habits and files.</p>
</div>
<h2 id="working-memory">A living working-memory document</h2>
<p>Keep one short, living note per project — deliberately not a full history. It holds only what's currently active: the current focus, open blockers, and the next concrete action. It points back to the real systems of record (issue tracker, pull requests) instead of duplicating them, and gets compacted as work completes. Any session, yours or a teammate's, can pick it up.</p>
<h2>Save and resume every session</h2>
<p>At the end of a working session, capture what you tried that worked, what you tried that failed, and what's left. The next session — later today or months from now — then doesn't reconstruct that from scratch or blindly repeat a dead end. Better still, wire this to happen automatically at session start and end with a hook, so it never depends on remembering.</p>
<p>Treat durable memory as plain notes under a strict discipline: one lesson per note, a one-line summary as the first line, record both fixes and confirmed-good approaches along with why each mattered, update an existing note instead of making a near-duplicate, and delete notes that turn out to be wrong. Memory needs pruning, not just accumulation.</p>
<h2>A map file at the repo root</h2>
<p>The agent finds things by navigating the live code — reading files, grepping, following references — with no stale pre-built index. That's an advantage on an actively changing codebase, but it needs a starting point. A short <b>map file</b> at the repository root, listing each top-level folder with a one-line description of what lives there, is one of the highest-value, lowest-effort things you can add to a large project. Pointing the agent straight at the relevant files beats making it discover them.</p>
<h2>A language server for big or multi-language codebases</h2>
<p>Giving the agent a <b>language server</b> — the same machinery behind "go to definition" and "find all references" in an editor — is both a correctness and a cost win. Without it, the agent navigates by text matching and can land on the wrong function when names collide; with it, navigation becomes exact symbol resolution, and a search returns only the true references instead of thousands of matches it would burn context reading. For large or multi-language projects this is one of the highest-value investments.</p>
<h2>Spend context like a budget</h2>
<p>Context space is a real, limited resource, and quality degrades well before any hard ceiling. Compact the conversation at logical breakpoints (naming the topic to keep), keep one concern per conversation, and start fresh between unrelated tasks. Use read-only subagents deliberately, because they can read a lot but report back only a short summary — keeping the main thread clean.</p>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">A rough feel for size</div><p>A couple hundred lines of code is a couple thousand tokens; heavy sessions climb into the hundreds of thousands, and quality slips long before any hard limit. Compacting and clearing at breakpoints are real levers, not fussiness.</p></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="s3">
<li data-id="s3c0"><span class="cbox">✓</span><span class="ctext">A living working-memory note tracks current focus, blockers, and next action.</span></li>
<li data-id="s3c1"><span class="cbox">✓</span><span class="ctext">Sessions are saved and resumed, ideally automatically via a hook.</span></li>
<li data-id="s3c2"><span class="cbox">✓</span><span class="ctext">Lessons live as pruned, one-per-file notes — updated and deleted, not just piled up.</span></li>
<li data-id="s3c3"><span class="cbox">✓</span><span class="ctext">A root map file points the agent at the right part of the codebase.</span></li>
<li data-id="s3c4"><span class="cbox">✓</span><span class="ctext">A language server is installed for large or multi-language work.</span></li>
<li data-id="s3c5"><span class="cbox">✓</span><span class="ctext">Long sessions are compacted at breakpoints, one concern at a time.</span></li>
</ul>
<button class="markbtn" data-mark="s3">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const buildingHtml = `
<div class="breadcrumb">Building at Scale · <b>Building Your Own</b></div>
<div class="phasehead"><div><h1>Building Your Own: Skills, Hooks &amp; Rules</h1><p class="phase-sub">The files you write once so the agent stops needing to be re-taught — and exactly how to make each one.</p></div></div>
<div class="why">
<p class="lead">The box isn't only settings and prose — it's a small set of files you author yourself. A skill teaches the agent how to do something; a hook forces something to happen every time; a rule states what must always be true. Here's how to build each.</p>
</div>
<h2 id="create-a-skill">Create a skill — knowledge the agent loads on its own</h2>
<p>A skill is a passive knowledge module for one domain or task: a testing discipline, a security checklist, a house convention. It loads automatically when the current task matches it.</p>
<ul>
<li><b>Where it lives:</b> its own folder, <code>.claude/skills/&lt;name&gt;/</code> in the repo (committed, shared with everyone) or <code>~/.claude/skills/&lt;name&gt;/</code> for personal habits. A project skill wins over a personal one of the same name.</li>
<li><b>The file:</b> a <code>SKILL.md</code> with a tiny frontmatter block — a <b>name</b> and a <b>description</b>. The description is the single most important line, because it drives automatic activation. Write it as a trigger condition ("use this when writing new tests, fixing bugs, or refactoring code"), not a topic label ("testing").</li>
<li><b>The body:</b> when it applies, how it works (the method or checklist), and a few worked examples. Heavy detail — a long reference, a template, a helper script — goes in companion files (a <code>references/</code>, <code>templates/</code>, or <code>scripts/</code> subfolder) that load only when the skill is actually engaged.</li>
</ul>
<div class="example"><div class="ex-head">Example — SKILL.md</div><div class="ex-body"><pre data-copy>---
name: test-discipline
description: Use when writing new tests, fixing a bug, or refactoring code.
---
When this applies: any change to logic under src/.
How it works:
  1. Write a failing test first, then the code.
  2. Cover the happy path and at least one edge case.
  3. Keep each test independent — no shared state.
Example: for a new validator, test valid, empty, and malformed input.</pre></div></div>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Good to know</div><p>Keep one concern per skill, put guardrails in the body ("ask before any destructive step"), and test a new skill by invoking it by name before trusting it to trigger on its own. Skills have a shelf life — relax or remove an over-prescriptive one after a model upgrade.</p></div>
<h2 id="create-a-hook">Create a hook — something that runs every time</h2>
<p>A hook is wired to a lifecycle event rather than to relevance, so it runs unconditionally — the backstop a written rule can't be, because a prompt can be forgotten and a hook cannot.</p>
<ul>
<li><b>Where it lives:</b> configured in <code>.claude/settings.json</code> (everyone on the repo) or <code>~/.claude/settings.json</code> (just you). Entries are grouped by event name — <code>PreToolUse</code>, <code>PostToolUse</code>, <code>UserPromptSubmit</code>, <code>Stop</code>, <code>SessionStart</code>, <code>PreCompact</code>.</li>
<li><b>Each entry</b> pairs a <b>matcher</b> (which tool call or file pattern it applies to) with an <b>action</b> — usually a small shell script.</li>
<li><b>The contract:</b> the action receives JSON about the event on standard input (not as arguments — a common, silently-wrong mistake). Its exit code is the signal: <code>0</code> allows the action, a specific non-zero <b>blocks</b> it with the reason read from standard error, any other non-zero means the hook itself is broken. Write block reasons to standard error, never standard output.</li>
</ul>
<div class="example"><div class="ex-head">Example — format after every edit (.claude/settings.json)</div><div class="ex-body"><pre data-copy>{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/format.sh" }
        ]
      }
    ]
  }
}</pre></div></div>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Good to know</div><p>Keep hooks fast (they run inside the turn) and match narrowly. Make them fail safe on their own errors but fail closed on the thing they exist to catch. Never call the agent recursively from a before-tool hook — for AI-assisted review, run it after the session ends with a Stop-event hook instead. The signal that something should be a hook: you keep reminding the agent to do it.</p></div>
<h2 id="create-a-rule">Create a rule — a constraint that is always on</h2>
<p>A rule is an always-on constraint — not triggered by relevance, just permanently part of what the agent operates under.</p>
<ul>
<li><b>Where it lives:</b> plain markdown, one file per concern (a security file, a testing file, a coding-style file), in <code>.claude/rules/</code> in the repo or <code>~/.claude/rules/</code> for personal rules. A tiny project can start with one root file and split it later.</li>
<li><b>What makes it good:</b> state a hard, checkable constraint, not vague encouragement — "functions must stay under 50 lines" is enforceable; "keep functions reasonable" is not. Prefer rules a hook or linter can verify. Tie any severity word to a concrete action (block the merge vs. leave a note). Write rules from real incidents, not hypotheticals, and revisit them on a cadence.</li>
<li><b>Permissions are rules too:</b> the allow/deny lists in your settings file decide which commands run without asking. Keep a narrow allow-list plus an explicit deny-list of dangerous actions, and commit both so the whole team inherits the boundary.</li>
</ul>
<div class="example"><div class="ex-head">Example — .claude/rules/testing.md</div><div class="ex-body"><pre data-copy># Testing rules
- Every new function ships with a test.
- Coverage must not drop below 80%.
- A "blocker" finding stops the merge; a "note" does not.
- Anything touching auth, input, data, or money gets a security scan.</pre></div></div>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Good to know</div><p>Precedence runs general to specific — a user-global file, then the project root, then per-folder files, with the most specific winning. Like skills and hooks, rules have a shelf life: review them after a major model upgrade and remove any that now hold a stronger model back.</p></div>
<h2>Share it with your team</h2>
<p>The moment a second person joins the project, your personal setup can become a shared one. Commit your <code>CLAUDE.md</code> and your settings file to the shared project folder, the same way you would any other file — that single move hands your whole team the same box from their very first session.</p>
<p>Build the pieces in order, each relying on the one before: the context file first, then hooks, then reusable skills, and only then bundle the proven pieces into something you can hand out. A template repository preloaded with a working setup, plus a one-line onboarding script, means no new teammate ever starts from a blank slate.</p>
<p>Give the setup a clear owner and treat the configuration as infrastructure — versioned, reviewed, and checked in like code — rather than informal personal files. Without someone keeping it current, good setups quietly drift and adoption stalls.</p>
<div class="box ask askbox"><span class="bx-icon">🤖</span><div class="bx-h">Ask Claude about this chapter</div><p style="margin-bottom:0">Copy this into your Claude session:</p><pre data-copy>Look at how I work in this project and suggest three things worth turning into files: one skill (a convention I keep re-explaining), one hook (a check I keep asking you to run), and one rule (a hard limit that should always hold). For each, draft the file and tell me exactly where it goes.</pre></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="s4">
<li data-id="s4c0"><span class="cbox">✓</span><span class="ctext">A skill lives in .claude/skills/&lt;name&gt;/SKILL.md with a trigger-style description.</span></li>
<li data-id="s4c1"><span class="cbox">✓</span><span class="ctext">A hook is wired to an event in settings.json, reads JSON on stdin, and signals via its exit code.</span></li>
<li data-id="s4c2"><span class="cbox">✓</span><span class="ctext">Rules are hard, checkable constraints in .claude/rules/, one file per concern.</span></li>
<li data-id="s4c3"><span class="cbox">✓</span><span class="ctext">Allow/deny permission lists are committed so the whole team shares the boundary.</span></li>
<li data-id="s4c4"><span class="cbox">✓</span><span class="ctext">Each of these is reviewed after a model upgrade and pruned if it no longer helps.</span></li>
</ul>
<button class="markbtn" data-mark="s4">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const newChapters: Phase[] = [
  { id: "scale-security", num: null, group: "Building at scale", title: "Security & Boundaries", html: securityHtml },
  { id: "scale-orchestration", num: null, group: "Building at scale", title: "Orchestrating Agents", html: orchestrationHtml },
  { id: "scale-building", num: null, group: "Building at scale", title: "Building Your Own: Skills, Hooks & Rules", html: buildingHtml },
  { id: "scale-memory", num: null, group: "Building at scale", title: "Context & Memory at Scale", html: memoryHtml },
];

/* ------------------------------------------------------------------ *
 * 2. IN-PLACE DEEPENINGS (inserted right after each phase's
 *    "For a small project" box). Substance from the Compendium.
 * ------------------------------------------------------------------ */

const p2Insert = `
<div class="box note"><span class="bx-icon">🏗️</span><div class="bx-h">For a larger project</div><p>Once more than a couple of people, real user data, or real money are involved, a single CLAUDE.md isn't enough of a box. Move your standards into a real rules layer (below), add a dedicated <b>Security &amp; Boundaries</b> pass, and read <b>Building at Scale</b> before you go much further.</p></div>
<details><summary>Go deeper — a rules layer that scales</summary><div class="dcontent">
<p>Split rules into their own files under <code>.claude/rules/</code>, one file per concern — security, testing, coding-style, git-workflow — so a specific rule is quick to find and edit without wading through unrelated material.</p>
<p>Structure them as a shared, stack-agnostic core (review standards, commit conventions, a test-coverage floor, security baselines) plus optional language- or framework-specific packs layered on top, with the more specific pack allowed to override the core where they genuinely conflict.</p>
<p>Make each rule a hard, checkable constraint, not vague encouragement: "functions must stay under 50 lines" is enforceable; "keep functions reasonable" is not. Prefer rules a hook or linter can verify, and set hard ceilings on function size, file size, and nesting depth.</p>
<p>Give findings a <b>severity ladder</b> tied to a concrete action — some severities always block a merge, others are always just a note — so the outcome is decided by a rule, not a mood.</p>
<p>Precedence runs general to specific: a user-global file, then the project root, then per-folder files, with the most specific winning. In a big repo, start the agent in the subdirectory you're working in — you still inherit the root rules but skip unrelated sibling context.</p>
<p>Rules have a shelf life: one written to keep a weaker model on track can hold back a stronger one. Review the whole rules, skills, and hooks layer every few months, and again after any major model upgrade, and remove what's no longer earning its place.</p>
</div></details>
`;

const p3Insert = `
<div class="box note"><span class="bx-icon">🏗️</span><div class="bx-h">For a larger project</div><p>On anything substantial, don't design in one shot — work in three passes, and keep the requirement and the plan as separate files so each can be reviewed on its own.</p></div>
<details><summary>Go deeper — scope first, design second, implement third</summary><div class="dcontent">
<p>First, have the agent read the existing code and list the unknowns before proposing anything. "Audit first, act second" is the recurring lesson — never let it design without first reading what exists.</p>
<p>Then, once those unknowns are resolved, design. Only after the design is approved, break it into ordered phases with a verification gate between them.</p>
<p>Use explicit negative constraints — "do not change any other files," "this is a types-only pass, no behavior changes" — which are repeatedly what separate a clean phase from a compounding mess.</p>
<p>Keep the requirement and the plan as separate files: they answer different questions (why versus how) and change at different rates. A file can be handed to a fresh session, audited against what was actually built, and versioned — a conversation can't.</p>
</div></details>
`;

// "Level up this stage" prompts, inserted right before each phase's loop so the
// tool can be used during that stage. Each links to its deep-dive chapter.
const lvl2 = `
<div class="phase-setup">
  <div class="phase-setup-h">Set up in this phase — don't skip</div>
  <div class="levelup"><div class="lu-title">Set up your GitHub repo before you build.</div><p>Give the project a home and a full change-history now — it's the undo button that makes it safe to let Claude move fast, and your host will pull the code from here later.</p><a class="lu-link" data-goto="ship-github">How to set up GitHub →</a></div>
  <div class="levelup"><div class="lu-title">Set up your database.</div><p>If your project needs to remember data — like a CRM's contacts — decide on and set up your database while you're still designing the system.</p><a class="lu-link" data-goto="ship-database">How to set up a database →</a></div>
</div>
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage by writing your own rules, hooks, and permissions.</div><p>Instead of re-deciding the box every session, turn your stack, conventions, and hard limits into files Claude reads automatically — so every future session starts inside the same guardrails, and the things that must never be skipped are enforced by the computer, not by memory.</p><a class="lu-link" data-goto="scale-building" data-scroll="create-a-skill">Learn how to build skills, hooks &amp; rules →</a></div>
  <div class="levelup"><div class="lu-title">Level up this stage by connecting your own tools with MCP.</div><p>An MCP server gives Claude direct reach into your database, issue tracker, or error feed, so it works from live facts instead of guessing — and each one can be scoped to exactly what it is allowed to touch.</p><a class="lu-link" data-goto="scale-orchestration" data-scroll="mcp-servers">Learn how to connect tools with MCP →</a></div>
</div>
`;
const lvl3 = `
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage with subagent workflows and creating your own agents.</div><p>A read-only subagent can explore the codebase and report back before you plan, so your task list is built on what is really there instead of assumptions — and heavy reading never crowds out your main conversation. It's worth reading the whole Orchestrating Agents chapter to see how to create agents and the patterns for coordinating them.</p><a class="lu-link" data-goto="scale-orchestration">Read the Orchestrating Agents chapter →</a></div>
</div>
`;
const lvl4 = `
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage by creating your own agent.</div><p>Send a read-only subagent to explore unfamiliar code first, then edit with the full picture in hand. It keeps investigation from cluttering the conversation and stops Claude from acting on half-understood code.</p><a class="lu-link" data-goto="scale-orchestration" data-scroll="create-an-agent">Learn how to create an agent →</a></div>
  <div class="levelup"><div class="lu-title">Level up this stage by creating your own skill.</div><p>If you keep re-explaining the same convention, capture it once as a skill and Claude loads it automatically on every matching task — so you stop repeating yourself and the whole team inherits it.</p><a class="lu-link" data-goto="scale-building" data-scroll="create-a-skill">Learn how to create a skill →</a></div>
</div>
`;
const lvl5 = `
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage by creating your own review agent.</div><p>A dedicated, read-only security reviewer checks every change with a single focus and cannot accidentally edit anything — a second set of eyes that never gets tired or distracted.</p><a class="lu-link" data-goto="scale-orchestration" data-scroll="create-an-agent">Learn how to create a review agent →</a></div>
  <div class="levelup"><div class="lu-title">Level up this stage by adding your own hook.</div><p>A hook can run your tests and a security scan automatically on every change, so the check happens every single time instead of only when you remember to ask.</p><a class="lu-link" data-goto="scale-building" data-scroll="create-a-hook">Learn how to add a hook →</a></div>
</div>
`;
const lvl6 = `
<div class="phase-setup">
  <div class="phase-setup-h">Set up in this phase — don't skip</div>
  <div class="levelup"><div class="lu-title">Deploy and host it.</div><p>Ready to go live? Here's the hands-on walkthrough for getting your app off your laptop and onto the internet, with automatic deploys from GitHub.</p><a class="lu-link" data-goto="ship-deploy">How to deploy &amp; host →</a></div>
</div>
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage by adding your own rule and hook.</div><p>A standing rule plus a hook can make "always ask before deploying to production" automatic and impossible to forget — so a risky deploy can never slip through on a busy day.</p><a class="lu-link" data-goto="scale-building" data-scroll="create-a-rule">Learn how to add a rule and hook →</a></div>
</div>
`;
const lvl7 = `
<div class="levelups">
  <div class="levelup"><div class="lu-title">Level up this stage by adding your own hook.</div><p>A session-end hook can capture what you just learned and fold it into your project's rules while the details are fresh — turning a one-off fix into a permanent improvement to the box.</p><a class="lu-link" data-goto="scale-building" data-scroll="create-a-hook">Learn how to add a hook →</a></div>
  <div class="levelup"><div class="lu-title">Level up this stage by keeping a working-memory note.</div><p>A short, living note of the current focus, open blockers, and next action lets any later session — yours or a teammate's — pick up exactly where you left off instead of reconstructing it.</p><a class="lu-link" data-goto="scale-memory" data-scroll="working-memory">Learn how to manage context &amp; memory →</a></div>
</div>
`;
const beforeLoop: Record<string, string> = {
  phase2: lvl2, phase3: lvl3, phase4: lvl4, phase5: lvl5, phase6: lvl6, phase7: lvl7,
};
function insertBeforeMiniloop(html: string, block: string): string {
  const anchor = '<div class="miniloop"';
  const i = html.indexOf(anchor);
  if (i === -1) return html;
  return html.slice(0, i) + block + html.slice(i);
}

const p5Insert = `
<div class="box note"><span class="bx-icon">🏗️</span><div class="bx-h">For a larger project</div><p>A security scan isn't optional here, and "looks fine" isn't a review. Add a dedicated security-review pass (see <b>Security &amp; Boundaries</b>) and hold every finding to a fixed severity ladder.</p></div>
<details><summary>Go deeper — review that earns trust</summary><div class="dcontent">
<p>Make AI review prove itself: require a confidence threshold before it reports anything, require the most severe findings to name an exact location, a concrete failure scenario, and why existing checks don't already catch it — and explicitly allow "zero findings" as a valid outcome instead of manufacturing filler to look thorough.</p>
<p>Fix a severity-to-action mapping in advance: some severities always block the merge, others are always just a note, so the outcome is a rule rather than a judgment call under deadline.</p>
<p>Hold a real coverage floor — a minimum you don't drop below, with more than one kind of test required — rather than treating coverage as a number you glance at once.</p>
<p>Run several independent review lenses at once — general quality, language-specific, security — then have a separate verifier re-check each surviving finding, defaulting to treating it as false unless it can prove otherwise.</p>
</div></details>
`;

// Insert `insertHtml` immediately after the box that contains `anchorPhrase`.
function insertAfterBox(html: string, anchorPhrase: string, insertHtml: string): string {
  const ai = html.indexOf(anchorPhrase);
  if (ai === -1) return html;
  const close = html.indexOf("</div>", ai + anchorPhrase.length);
  if (close === -1) return html;
  const at = close + "</div>".length;
  return html.slice(0, at) + insertHtml + html.slice(at);
}

// Remove Phase 8's small-project skip box entirely.
function removePhase8Skip(html: string): string {
  const endPhrase = "top to bottom.</p></div>";
  const ei = html.indexOf(endPhrase);
  if (ei === -1) return html;
  const si = html.lastIndexOf('<div class="box skip">', ei);
  if (si === -1) return html;
  return html.slice(0, si) + html.slice(ei + endPhrase.length);
}

const p7Insert = `
<div class="box note"><span class="bx-icon">🏗️</span><div class="bx-h">For a larger project</div><p>Don't just trust that your setup helps — measure it. The same loop that keeps your code healthy can tell you which rules, skills, and model choices are actually earning their place.</p></div>
<details><summary>Go deeper — measure whether your setup is helping</summary><div class="dcontent">
<p>To tell whether a skill, a rule, or a model choice earns its keep, compare with and without it: run the same task twice — once with the change, once without — and diff the results. The difference is that piece's real contribution, which is often smaller or larger than you assumed.</p>
<p>Trust the direction of a comparison more than its exact numbers. Someone else's published results won't reproduce on your project, but which choice won usually will — so re-run the comparison on your own work rather than importing a table as fact.</p>
<p>Distinguish two reliability questions that get conflated: did it work at least once, versus does it work every time. Use the first standard when you just need a result and can keep the best attempt; use the second when the work runs repeatedly, where any single failure is a real failure.</p>
<p>Close the loop: when the same correction keeps recurring, promote it into a durable rule or skill so it's enforced automatically next time. And on a cadence — every few months, and after any major model release — review the whole rules, skills, and hooks layer and remove scaffolding a more capable model no longer needs. A setup that only ever grows eventually constrains the model more than it helps.</p>
</div></details>
`;

const inserts: Record<string, { phrase: string; html: string }> = {
  phase2: { phrase: "just answer the normal one-at-a-time prompts as they come up", html: p2Insert },
  phase3: { phrase: "writing a task list for a task list's worth of work is pure overhead", html: p3Insert },
  phase5: { phrase: "bring the full phase back", html: p5Insert },
  phase7: { phrase: "only if a bill ever surprises you", html: p7Insert },
};

// Append checklist items to a phase's existing checklist (found by data-phase number).
function addChecklistItems(html: string, dataPhase: string, itemsHtml: string): string {
  const marker = '<ul class="checklist" data-phase="' + dataPhase + '">';
  const open = html.indexOf(marker);
  if (open === -1) return html;
  const ulClose = html.indexOf("</ul>", open);
  if (ulClose === -1) return html;
  return html.slice(0, ulClose) + itemsHtml + html.slice(ulClose);
}

function editPhase(p: Phase): Phase {
  let html = p.html;
  const ins = inserts[p.id];
  if (ins) html = insertAfterBox(html, ins.phrase, ins.html);
  const bl = beforeLoop[p.id];
  if (bl) html = insertBeforeMiniloop(html, bl);
  // Make repo/database/deploy setup a required, checked part of their phase.
  if (p.id === "phase2") {
    html = addChecklistItems(
      html,
      "2",
      `<li data-id="p2-repo"><span class="cbox">✓</span><span class="ctext">Set up a GitHub repository and pushed your first commit.</span></li><li data-id="p2-db"><span class="cbox">✓</span><span class="ctext">Set up your database, if your project needs to store data.</span></li>`
    );
  }
  if (p.id === "phase6") {
    html = addChecklistItems(
      html,
      "6",
      `<li data-id="p6-deploy"><span class="cbox">✓</span><span class="ctext">Deployed the app to a host and confirmed the live site works.</span></li>`
    );
  }
  // Phase 8 removed — the lifecycle is now 7 phases, so fix the breadcrumbs.
  html = html.replace(" of 8</b>", " of 7</b>");
  // Phase 1: remove its "For a small project" box (requested).
  if (p.id === "phase1") {
    const endPhrase = "even with nothing saved to a file.</p></div>";
    const ei = html.indexOf(endPhrase);
    if (ei !== -1) {
      const si = html.lastIndexOf('<div class="box skip">', ei);
      if (si !== -1) html = html.slice(0, si) + html.slice(ei + endPhrase.length);
    }
  }
  // Preserve the "reach for the advanced tools only when a real need shows up" idea.
  if (p.id === "phase0") {
    // Remove the "six vocabulary words sort into three groups" paragraph (requested).
    html = html.replace(
      "<p>The six vocabulary words sort into three groups, which is easier to hold in memory than six separate flashcards. CLAUDE.md and skills are knowledge Claude can draw on. An agent (or subagent) is a worker Claude can hand a task to. Rules and hooks are constraints Claude must always obey, with no exceptions. Commands stand apart from all three: they are shortcuts you trigger yourself, not something Claude reaches for on its own.</p>",
      ""
    );
    html = html.replace(
      "not something available in the plain Claude chat website.</li>",
      "not something available in the plain Claude chat website.</li><li>The <b>Building at Scale</b> chapters are optional — read them once so you know what exists, then reach for one the day a real need shows up, not before.</li>"
    );
    // Orientation isn't one of the 7 tracked phases, so drop its "Mark phase complete" button.
    html = html.replace('<button class="markbtn" data-mark="0">Mark phase complete</button>', "");
    // Replace Orientation's checklist with a short "ready to begin" close.
    html = html.replace(
      /<h3 class=" chk-h">Your checklist for this phase<\/h3><ul class="checklist" data-phase="0">[\s\S]*?<\/ul>/,
      `<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">About plan mode</div><p>Plan mode is part of Claude Code: you'll find it in the desktop app or the command-line tool, not in the plain Claude.ai chat. Some organizations also turn it off. If you don't have plan mode, you get the same safety by telling Claude to propose its plan and wait for your approval before it changes anything.</p></div><h3 class=" chk-h">You're ready to begin</h3><p>You're now ready to begin the software lifecycle. You've met the mindset — you design the box, and Claude builds inside it — along with the vocabulary and the four-beat Plan, Build, Review, Verify loop that every phase repeats.</p><p>Start with Phase 1 whenever you like. You can reference this Orientation again at any time — it's always here in the sidebar to refresh the vocabulary or the loop before any phase.</p>`
    );
  }
  if (p.id === "phase8") html = removePhase8Skip(html);
  // Orientation isn't a tracked phase, so show a dot instead of "0" in the sidebar.
  const num = p.id === "phase0" ? null : p.num;
  return { ...p, html, num };
}

/* ------------------------------------------------------------------ *
 * 3. MERGE: edited base phases + new chapters before the "Grow" group.
 * ------------------------------------------------------------------ */

// Plan mode is a Claude Code feature (desktop app or CLI, not the plain Claude.ai
// chat) that some organizations turn off. The caveat is stated once in Orientation;
// here we only tidy two base sentences that assumed "CLI only" — no per-mention labels.
function tidyPlanMode(html: string): string {
  html = html.replace(
    "If using Claude CLI only, you may use /plan to enter plan mode",
    "In the Claude Code desktop app or CLI, you can use /plan to enter plan mode"
  );
  html = html.replace("use plan mode, which works everywhere", "use plan mode");
  return html;
}

export const phases: Phase[] = (() => {
  // Phase 8 ("Grow and Advanced") is removed: its redundant sections now live in
  // the Building at Scale chapters, and its unique topics moved into Maintain
  // (measuring your setup) and Building Your Own (rolling out to a team).
  const edited = basePhases
    .filter((p) => p.id !== "phase8")
    .map(editPhase);
  return [...edited, ...shipItChapters, ...newChapters].map((p) => ({
    ...p,
    html: tidyPlanMode(p.html),
  }));
})();
