// The "Ship It" group: three step-by-step chapters covering GitHub, a database,
// and deployment/hosting — framed for the Claude desktop app (direct Claude, no
// plan-mode reliance) with an opinionated stack: GitHub + Supabase + Vercel.
import type { Phase } from "./phase-content";

const githubHtml = `
<div class="breadcrumb">Ship It · <b>Set Up GitHub</b></div>
<div class="phasehead"><div><h1>Set Up GitHub</h1><p class="phase-sub">Give your project a safe home and a complete history — the foundation everything else builds on.</p></div></div>
<div class="why">
<p class="lead">Before Claude writes much code, give your project a home on GitHub. A repository — a "repo" — is your project's folder plus a complete, rewindable history of every change. That history is the undo button that makes it safe to let Claude move fast.</p>
<p>Two words, in plain terms: <b>git</b> is the tool that records the history on your computer; <b>GitHub</b> is the website that keeps a copy online, so nothing lives only on your laptop and your hosting service has somewhere to pull the code from. You will not type the commands below — in the desktop app you tell Claude what you want, it runs them, and you approve the changes.</p>
</div>
<h2>Why a repo is where going live begins</h2>
<p>A repo isn't just a backup — it's the launch pad. When you deploy (see <a class="lu-link" data-goto="ship-deploy">Deploy &amp; Host It</a>), your hosting service doesn't grab files off your laptop; it connects to your GitHub repo and pulls the code from there. From then on GitHub is the single source of truth: every time new code is pushed, the host notices and updates the live site on its own. No repo, no clean way to deploy — which is why you set this up before you build, not after.</p>
<h2 id="repo-setup">The one thing you do yourself, once</h2>
<p>Almost everything here is Claude's job, but connecting your computer to your GitHub account is a one-time step only you can do. Claude uses a small program called the GitHub CLI (<code>gh</code>) to talk to GitHub for you.</p>
<ul>
<li>Make a free account at <b>github.com</b> if you don't have one.</li>
<li>The first time you ask Claude to put something on GitHub, the desktop app offers to install the GitHub CLI — let it.</li>
<li>Sign in once by asking Claude to run <code>gh auth login</code> (or run it yourself). It opens your browser, you click approve, and you're done — on that computer, for good.</li>
</ul>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Why there's no "Connect GitHub" button</div><p>The app borrows the sign-in you do here, on purpose, so your GitHub login stays in one trusted place instead of being pasted into another app. You only do it once per computer.</p></div>
<h2>Create the repo and push your code</h2>
<p>Once you're signed in, this is a single plain-language request. Claude creates the repository, makes the first saved snapshot (a "commit"), and uploads it (a "push").</p>
<div class="tablewrap"><table><thead><tr><th>You ask for</th><th>What Claude does for you</th></tr></thead><tbody>
<tr><td>"Put this project on GitHub as a new private repo."</td><td>Runs <code>gh repo create</code>, sets up git, makes a first commit, and pushes it up.</td></tr>
</tbody></table></div>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Private vs public</div><p>Start <b>private</b> unless you specifically want the code visible to everyone. You can switch it to public later in a click.</p></div>
<details><summary>Go deeper — prefer to create the repo yourself first?</summary><div class="dcontent">
<p>Some people like to make the repo by hand before Claude touches anything — it's quick and gives you a clear picture of where your code will live. It's entirely optional; Claude can do all of this for you. If you'd rather:</p>
<ol>
<li>Go to <b>github.com</b> and click <b>New</b> (the green button, or the "+" menu in the top-right → <b>New repository</b>).</li>
<li>Give it a name, choose <b>Private</b>, and leave "Add a README" <b>unchecked</b> so the repo starts empty.</li>
<li>Click <b>Create repository</b> and copy the URL it shows you.</li>
</ol>
<p>Then hand it to Claude: <i>"Connect this project to my existing GitHub repo at [paste the URL] and push the code."</i> You'll still do the one-time sign-in above the first time, and starting the repo empty avoids a conflict on that first push.</p>
</div></details>
<h2>Keep secrets out with .gitignore</h2>
<p>Some files must never reach GitHub: passwords, API keys, and database logins (usually kept in a file called <code>.env</code>), plus bulky auto-generated folders. A <code>.gitignore</code> file is simply the list of what to leave out. Ask Claude to add one for your stack <b>before</b> the first push.</p>
<div class="box skip"><span class="bx-icon">🪶</span><div class="bx-h">This is a security line, not housekeeping</div><p>A leaked key in a repo can be found fast. Getting <code>.gitignore</code> right up front is the cheapest security you'll ever do — more on this in <a class="lu-link" data-goto="scale-security">Security &amp; Boundaries</a>.</p></div>
<h2>How your files get organized</h2>
<p>Your repo mirrors your project folder exactly — the same files and folders on your computer are what live on GitHub. You don't arrange anything by hand: when Claude builds, it puts files where they conventionally belong for your stack (for example, app code in a <code>src</code> or <code>app</code> folder, settings files at the top level, and a <code>README</code> that describes the project). That predictable structure is part of what lets Claude — and any future collaborator — find things fast.</p>
<p>At the top level a healthy repo usually has your code folders, a <code>README</code>, a <code>.gitignore</code>, and a few configuration files. If it ever feels messy, just ask Claude to tidy the structure and tell you where things live.</p>
<h2>The everyday rhythm: commit, branch, pull request</h2>
<p>You don't manage this by hand, but knowing the shape helps you direct Claude well:</p>
<ul>
<li><b>Commit</b> — a saved snapshot with a short label. Ask Claude to commit often, in small pieces, so the history stays easy to read and undo.</li>
<li><b>Branch</b> — a private workspace for one change, so your working version (called <b>main</b>) never breaks while something new is in progress.</li>
<li><b>Pull request (PR)</b> — the proposal to merge a branch into main. It's the natural review checkpoint: you (and, if you like, a review agent) look before it lands.</li>
</ul>
<p>The desktop app makes this comfortable: after Claude makes changes, a <b>diff viewer</b> shows exactly what changed for you to approve, and once a PR is open a <b>status bar</b> tracks its automated checks — Claude can even fix failing checks and merge once they pass.</p>
<h2>Your time machine: seeing and restoring old versions</h2>
<p>Because every commit is a labeled snapshot, your whole history is browsable — the real payoff of using GitHub with agentic coding, where a lot can change quickly.</p>
<ul>
<li><b>On github.com:</b> open your repo and click <b>Commits</b> to see every change with its message and date. Click any one to see exactly what changed, line by line — or view any file as it looked at that moment.</li>
<li><b>In the desktop app:</b> the diff viewer shows the latest changes, and you can just ask Claude "what changed in the last few commits?" or "show me this file as it was yesterday."</li>
<li><b>Going back:</b> if something broke, you don't hand-undo it — ask Claude to "revert to the last working version" and it uses the history to do it safely.</li>
</ul>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">This is what makes moving fast safe</div><p>You can let Claude try something ambitious knowing that if it doesn't pan out, every earlier version is one request away.</p></div>
<h2>Add a collaborator</h2>
<p>Want a teammate to work on the same project — pointing their own Claude at the code and pushing changes too? Add them to the repo as a collaborator. It's a quick, one-time step on GitHub:</p>
<ol>
<li>On <b>github.com</b>, open your repo and go to <b>Settings → Collaborators</b> (you may need to confirm your password).</li>
<li>Click <b>Add people</b>, enter their GitHub username or email, and send the invite. They click the link in their email to accept.</li>
</ol>
<p>Once they've accepted, they open the project on their own computer, sign in to GitHub there once (the same <code>gh auth login</code> step you did), and connect it to their own Claude — from then on they can read, edit, and push just like you.</p>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">Work without stepping on each other</div><p>When more than one person is in the repo, lean on branches and pull requests (above) so each change is reviewed before it lands on the main version — and only add people you trust, since a collaborator has full access to the code.</p></div>
<h2>Staying safe without plan mode</h2>
<p>The habit that keeps agentic coding safe is simple: have Claude tell you its plan before it acts. If your setup doesn't include plan mode, you get the same protection two ways —</p>
<div class="saydontsay">
  <div class="sds-col good"><div class="sds-h">✅ Say this</div><div class="sds-prompt" data-copy>Before you change anything, tell me the exact git and GitHub steps you'll take and wait for my go-ahead. Make small commits and show me the diff before each one.</div><p class="sds-why">You approve the plan first, then review each change in the diff viewer.</p></div>
  <div class="sds-col bad"><div class="sds-h">❌ Not this</div><div class="sds-prompt">Set up GitHub and push everything however you think is best.</div><p class="sds-why">No checkpoint, no review — exactly what version history exists to prevent.</p></div>
</div>
<div class="example"><div class="ex-head">Worked example</div><div class="ex-body">
<p class="ex-scenario">You're starting a donor CRM and want it safely on GitHub before building.</p>
<p style="margin-bottom:0"><b>What you'd do:</b> sign in once with <code>gh auth login</code>. Then tell Claude: "Create a new private GitHub repo for this project, add a .gitignore that keeps .env and node_modules out, make a first commit, and push — show me the diff before committing." Claude sets it up; you glance at the diff, approve, and the project has a home and a history before a single feature exists.</p>
</div></div>
<div class="box ask askbox"><span class="bx-icon">🤖</span><div class="bx-h">Ask Claude about this chapter</div><p style="margin-bottom:0">Copy this into your Claude session:</p><pre data-copy>I'm using the Claude desktop app and want this project on GitHub. Check whether the GitHub CLI is installed and I'm signed in, then create a new private repo, add a .gitignore that keeps .env and other secrets out, make a first commit, and push — pausing to show me the diff before you commit.</pre></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="ship1">
<li data-id="g0"><span class="cbox">✓</span><span class="ctext">Signed in once with the GitHub CLI (gh auth login).</span></li>
<li data-id="g1"><span class="cbox">✓</span><span class="ctext">Project is a private GitHub repo with a first commit pushed.</span></li>
<li data-id="g2"><span class="cbox">✓</span><span class="ctext">A .gitignore keeps .env and secrets out of the repo.</span></li>
<li data-id="g3"><span class="cbox">✓</span><span class="ctext">Claude commits in small pieces and shows the diff before committing.</span></li>
<li data-id="g4"><span class="cbox">✓</span><span class="ctext">You understand the branch → pull request → review rhythm.</span></li>
</ul>
<button class="markbtn" data-mark="ship1">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const databaseHtml = `
<div class="breadcrumb">Ship It · <b>Set Up Your Database</b></div>
<div class="phasehead"><div><h1>Set Up Your Database</h1><p class="phase-sub">Where your app's information lives — set up once, for anything that needs to remember data.</p></div></div>
<div class="why">
<p class="lead">If your project needs to remember things between visits — contacts, orders, tasks, whatever it tracks — it needs a database. A CRM (the first project this guide is tested on) is a classic example: underneath the friendly screen, it's mostly a well-organized database.</p>
<p>You don't need to become a database expert. You need to pick one, set it up once, and let Claude handle the wiring.</p>
</div>
<h2 id="db-setup">Pick one: the opinionated choice</h2>
<p>For a real app you can share, use <b>Supabase</b> — a hosted database built on Postgres (a trusted, industry-standard database). It has a free tier, a visual table editor you can click around in, and it handles the fiddly parts for you.</p>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">The principle, so you can swap later</div><p>Use a real, hosted database for anything with real users; use a tiny local file database (SQLite) only for a throwaway personal tool. Supabase is the easy on-ramp — Neon or Railway's Postgres follow the same principle if you outgrow it.</p></div>
<h2>Getting Supabase started</h2>
<p>Setting up Supabase is a quick browser task you do once — Claude can't click through the sign-up, but it only takes a couple of minutes:</p>
<ol>
<li>Go to <b>supabase.com</b>, sign in (you can use your GitHub account), and click <b>New project</b>.</li>
<li>Give it a name, set a <b>database password</b> and save it somewhere safe, and pick a <b>region</b> close to your users.</li>
<li>Wait a minute or two while it provisions. When it's ready, open <b>Project Settings → API</b> and <b>Database</b> to find your <b>Project URL</b> and <b>keys / connection string</b> — the details your app uses to connect.</li>
</ol>
<p>Those connection details are the secrets you hand to Claude (kept in <code>.env</code>) so it can wire your app to the database. That's the whole handoff: you create the project and copy the keys; Claude does the rest.</p>
<h2>Design your data shape</h2>
<p>A database is organized into <b>tables</b> — think spreadsheets that can link to each other. Describe what your app needs to remember and let Claude propose the tables. For a simple contact tracker (a CRM), that might be just a few:</p>
<div class="tablewrap"><table><thead><tr><th>Table</th><th>What it holds</th></tr></thead><tbody>
<tr><td><b>contacts</b></td><td>name, email, phone, which organization they belong to</td></tr>
<tr><td><b>organizations</b></td><td>company or nonprofit name, website</td></tr>
<tr><td><b>gifts</b></td><td>amount, date, and which contact gave it</td></tr>
<tr><td><b>notes</b></td><td>free-text notes attached to a contact</td></tr>
</tbody></table></div>
<p>You don't design this alone — describe what you're tracking and let Claude propose the tables and how they link, then adjust.</p>
<h2>Let Claude wire it up</h2>
<p>Create the Supabase project in your browser (a few clicks), then hand Claude the connection details so it can build against them. The connection string and keys are secrets — they go in a <code>.env</code> file, never in the code and never in the repo.</p>
<div class="box skip"><span class="bx-icon">🪶</span><div class="bx-h">Keep the keys out of GitHub</div><p>Your database login lives in <code>.env</code>, which your <code>.gitignore</code> keeps out of the repo — the same rule as the GitHub chapter, and it matters most here because these keys open your data. See <a class="lu-link" data-goto="scale-security">Security &amp; Boundaries</a>.</p></div>
<h2>Managing it day to day</h2>
<p>Once it's running, there are two ways to work with your data, and it helps to know which is which:</p>
<ul>
<li><b>The Table Editor</b> in Supabase is a spreadsheet-like view where you can look at, add, or fix individual rows by hand — handy for spot checks and small corrections.</li>
<li><b>Claude</b> handles the bigger, structural changes — adding a table or column, changing how something is stored. Ask it to make the change as a <b>migration</b> (a tracked, repeatable change) so your database's structure lives in your repo alongside the code, not just as clicks nobody recorded.</li>
</ul>
<p>A few habits keep it healthy: keep an eye on your plan's limits (the free tier is generous but not unlimited), be careful editing live data by hand, and let Claude make the structural changes so there's always a record of what changed and why. Supabase also keeps automatic backups you can fall back on.</p>
<h2>Keep the safe habit</h2>
<div class="saydontsay">
  <div class="sds-col good"><div class="sds-h">✅ Say this</div><div class="sds-prompt" data-copy>I'm building a donor CRM with Supabase. Propose a simple set of tables for contacts, organizations, gifts, and notes and how they link, and show me the plan first. Put the connection keys in .env and make sure .env is gitignored.</div><p class="sds-why">You see the data design before it's built, and secrets are handled correctly from the start.</p></div>
  <div class="sds-col bad"><div class="sds-h">❌ Not this</div><div class="sds-prompt">Set up a database and connect it.</div><p class="sds-why">You'll get a guessed structure and no guarantee your keys stayed out of the repo.</p></div>
</div>
<div class="example"><div class="ex-head">Worked example</div><div class="ex-body">
<p class="ex-scenario">Your donor CRM needs to store and search contacts.</p>
<p style="margin-bottom:0"><b>What you'd do:</b> create a free Supabase project and copy its connection details. Tell Claude to design the four tables above, wire the app to Supabase using keys kept in <code>.env</code>, and add a handful of sample contacts so you can see it working. Claude shows you the proposed tables; you approve; minutes later the CRM is reading and writing real data.</p>
</div></div>
<div class="box ask askbox"><span class="bx-icon">🤖</span><div class="bx-h">Ask Claude about this chapter</div><p style="margin-bottom:0">Copy this into your Claude session:</p><pre data-copy>Help me set up a Supabase database for a donor CRM. First propose the tables (contacts, organizations, gifts, notes) and how they relate, and wait for my OK. Then connect the app using keys stored in .env, confirm .env is gitignored, and seed a few sample rows so I can test it.</pre></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="ship2">
<li data-id="db0"><span class="cbox">✓</span><span class="ctext">Chose a hosted database (Supabase) and created the project.</span></li>
<li data-id="db1"><span class="cbox">✓</span><span class="ctext">Claude proposed the tables and you approved the shape.</span></li>
<li data-id="db2"><span class="cbox">✓</span><span class="ctext">Connection keys live in .env, and .env is gitignored.</span></li>
<li data-id="db3"><span class="cbox">✓</span><span class="ctext">The app reads and writes real data, with sample rows to test.</span></li>
</ul>
<button class="markbtn" data-mark="ship2">Mark chapter complete</button>
<div class="pagenav"></div>
`;

const deployHtml = `
<div class="breadcrumb">Ship It · <b>Deploy &amp; Host It</b></div>
<div class="phasehead"><div><h1>Deploy &amp; Host It</h1><p class="phase-sub">Get it off your laptop and onto the internet, where people can actually use it.</p></div></div>
<div class="why">
<p class="lead">Right now your app runs only on your computer. <b>Hosting</b> means putting it on a server on the internet so anyone with the link can use it. Until you do this, nothing you built has reached a single real user.</p>
<p>The good news: once your code is on GitHub, hosting is mostly connect-once-and-forget.</p>
</div>
<h2 id="deploy-setup">Pick one: the opinionated choice</h2>
<p>Use <b>Vercel</b>. You connect it to your GitHub repo once, and from then on, every time new code is pushed, Vercel automatically builds it and updates the live site. You get a real URL right away.</p>
<div class="box note"><span class="bx-icon">💡</span><div class="bx-h">The principle, so you can swap later</div><p>The pattern that matters is <b>push to GitHub → it deploys automatically</b>. Vercel is smoothest for most web apps; Railway or Render follow the same pattern and can also host your database alongside the app if you'd rather keep everything in one place.</p></div>
<h2>Connect the repo and set your secrets</h2>
<ul>
<li>Sign in to Vercel with your GitHub account and <b>import your repo</b> — a few clicks in the browser.</li>
<li>Add your secrets (the Supabase keys from your <code>.env</code>) as <b>environment variables</b> in Vercel's settings. Your <code>.env</code> file never gets uploaded, so the live site needs its own copy of them.</li>
</ul>
<div class="box skip"><span class="bx-icon">🪶</span><div class="bx-h">The same secrets, two homes</div><p>Secrets live in <code>.env</code> for your computer and in the host's settings for the live site — never in the code. If a key ever leaks, rotate it (see <a class="lu-link" data-goto="scale-security">Security &amp; Boundaries</a>).</p></div>
<h2>Ship it, and keep a safety net</h2>
<p>After that first connection, deploying is just: push code to GitHub's main branch, and the site updates on its own. Two habits keep it safe:</p>
<ul>
<li><b>Confirm it's actually live</b> — open the URL and do the key thing (can you add a contact?). "It built" is not "it works."</li>
<li><b>Know your undo</b> — the host keeps previous versions; if a deploy breaks something, roll back to the last good one in a click.</li>
</ul>
<p>For most projects one live version is enough. If a mistake would affect real users or real data, add a separate practice copy first — the dev / staging / production idea from <a class="lu-link" data-goto="phase6">Phase 6 · Deployment</a>.</p>
<h2>Keep the safe habit</h2>
<div class="saydontsay">
  <div class="sds-col good"><div class="sds-h">✅ Say this</div><div class="sds-prompt" data-copy>Walk me through deploying this to Vercel: what I click to connect the repo, which environment variables to add, and how to confirm the live site can read from the database. Tell me the steps before we start.</div><p class="sds-why">You know each step and how to verify it truly works before trusting it.</p></div>
  <div class="sds-col bad"><div class="sds-h">❌ Not this</div><div class="sds-prompt">Just deploy it somewhere.</div><p class="sds-why">You won't know where it lives, whether secrets are set, or how to undo a bad deploy.</p></div>
</div>
<div class="example"><div class="ex-head">Worked example</div><div class="ex-body">
<p class="ex-scenario">Your donor CRM works on your laptop and you want your team to use it.</p>
<p style="margin-bottom:0"><b>What you'd do:</b> import the GitHub repo into Vercel, paste the Supabase keys into Vercel's environment variables, and deploy. You get a link, open it, and add a test contact to confirm the live site talks to the database. From then on, every push updates the site — and if one breaks it, you roll back in a click.</p>
</div></div>
<div class="box ask askbox"><span class="bx-icon">🤖</span><div class="bx-h">Ask Claude about this chapter</div><p style="margin-bottom:0">Copy this into your Claude session:</p><pre data-copy>I want to deploy my app to Vercel from my GitHub repo. List the exact steps: connecting the repo, which environment variables to set (my Supabase keys), how to trigger the first deploy, how to confirm the live site can read and write data, and how to roll back if a deploy breaks something.</pre></div>
<h3 class=" chk-h">Your checklist for this chapter</h3>
<ul class="checklist" data-phase="ship3">
<li data-id="dep0"><span class="cbox">✓</span><span class="ctext">Connected the GitHub repo to a host (Vercel) for auto-deploy.</span></li>
<li data-id="dep1"><span class="cbox">✓</span><span class="ctext">Set the app's secrets as environment variables on the host.</span></li>
<li data-id="dep2"><span class="cbox">✓</span><span class="ctext">Opened the live URL and confirmed it reads and writes data.</span></li>
<li data-id="dep3"><span class="cbox">✓</span><span class="ctext">You know how to roll back a bad deploy.</span></li>
</ul>
<button class="markbtn" data-mark="ship3">Mark chapter complete</button>
<div class="pagenav"></div>
`;

export const shipItChapters: Phase[] = [
  { id: "ship-github", num: null, group: "Ship it", title: "Set Up GitHub", html: githubHtml },
  { id: "ship-database", num: null, group: "Ship it", title: "Set Up Your Database", html: databaseHtml },
  { id: "ship-deploy", num: null, group: "Ship it", title: "Deploy & Host It", html: deployHtml },
];
