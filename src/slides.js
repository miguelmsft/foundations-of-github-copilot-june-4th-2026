
const slides = [

{
  num: 1, section: 'Opening', type: 'title-slide',
  title: 'Foundations of GitHub Copilot',
  body: `<p class="slide-subtitle">Working with an AI teammate in VS Code and the Copilot CLI.</p>`
},

{
  num: 2, section: 'Opening', type: 'single-point',
  title: 'Building with GitHub Copilot',
  body: `<p class="slide-body">Copilot can now <strong>plan a change</strong>, edit across many files, run tools and tests, and <strong>self-correct</strong> &mdash; compressing hours of mechanical work into a review-and-verify loop.</p>`
},

{
  num: 3, section: 'Opening', type: 'list',
  title: 'Today&#x27;s Map',
  body: `<ol class="slide-list">
<li>Where Copilot lives: VS Code and the CLI</li>
<li>Prompting well</li>
<li>Models vs. harnesses</li>
<li>Customization layers</li>
<li>Agent tools, MCP, and hooks</li>
<li>Agentic workflows</li>
<li>Security habits</li>
<li>What to try next</li>
</ol>`
},

{
  num: 4, section: 'GitHub Copilot Ecosystem', type: 'boxes',
  title: 'Where Copilot Shows Up',
  body: `<div class="tool-grid">
<div class="tool-card"><div class="tool-card-icon">💻</div><div class="tool-card-title">VS Code</div><div class="tool-card-body">Everyday coding, chat, edits, agent mode, MCP</div></div>
<div class="tool-card"><div class="tool-card-icon">⌨️</div><div class="tool-card-title">Copilot CLI</div><div class="tool-card-body">Terminal-native questions, coding, debugging, GitHub workflows</div></div>
<div class="tool-card"><div class="tool-card-icon">🌐</div><div class="tool-card-title">github.com</div><div class="tool-card-body">Repo-aware chat, PR help, issues, async workflows</div></div>
<div class="tool-card"><div class="tool-card-icon">🧩</div><div class="tool-card-title">Other IDEs</div><div class="tool-card-body">Visual Studio, JetBrains, and more</div></div>
<div class="tool-card"><div class="tool-card-icon">📱</div><div class="tool-card-title">Mobile / Remote</div><div class="tool-card-body">Steering sessions away from the terminal</div></div>
</div>`
},

{
  num: 5, section: 'GitHub Copilot Ecosystem', type: 'diagram',
  title: 'VS Code: Ask &rarr; Edit &rarr; Agent',
  body: `<div class="flow-container">
<div class="flow-step"><div class="flow-step-title">Ask</div><div class="flow-step-desc">question, no edits</div></div>
<div class="flow-connector"></div>
<div class="flow-step"><div class="flow-step-title">Edit</div><div class="flow-step-desc">scoped change, you pick files</div></div>
<div class="flow-connector"></div>
<div class="flow-step" style="border-color:var(--accent-primary);border-width:2px;"><div class="flow-step-title" style="color:var(--accent-primary);">Agent</div><div class="flow-step-desc">plan, change, run tools, self-correct</div></div>
</div>`
},

{
  num: 6, section: 'GitHub Copilot Ecosystem', type: 'single-point',
  title: 'The Copilot CLI: A Terminal-Native Agent',
  body: `<p class="slide-body">Copilot CLI is a <strong>standalone terminal agent</strong> that answers questions, writes and debugs code, runs commands, and interacts with GitHub &mdash; all from your shell.</p>`
},

{
  num: 7, section: 'GitHub Copilot Ecosystem', type: 'demo-placeholder',
  title: 'Demo: Copilot in the CLI',
  body: `<div class="demo-badge">🎬 LIVE DEMO</div>`
},

{
  num: 8, section: 'GitHub Copilot Ecosystem', type: 'table',
  title: 'Copilot CLI: Everyday Commands',
  body: `<table class="slide-table"><thead><tr><th>Group</th><th>Commands</th><th>Use them to&hellip;</th></tr></thead><tbody>
<tr><td><strong>Start &amp; ask</strong></td><td><code>copilot</code>, <code>-p</code>/<code>--prompt</code>, <code>/help</code></td><td>Open chat, run a one-shot prompt, list commands</td></tr>
<tr><td><strong>Session / context</strong></td><td><code>/clear</code>, <code>/new</code>, <code>/compact</code>, <code>/context</code>, <code>/add-dir</code>, <code>/cwd</code></td><td>Reset, summarize, watch the window, add folders</td></tr>
<tr><td><strong>Config</strong></td><td><code>/model</code>, <code>/agent</code>, <code>/mcp</code></td><td>Pick a model or agent, manage MCP tools</td></tr>
<tr><td><strong>Workflow</strong></td><td><code>/review</code>, <code>/diff</code>, <code>/rubber-duck</code>, <code>/delegate</code>, <code>/fleet</code></td><td>Review changes, get a second opinion, parallelize</td></tr>
<tr><td><strong>Flags worth knowing</strong></td><td><code>--allow-tool</code>/<code>--deny-tool</code>, <code>--allow-all</code>/<code>--yolo</code>, <code>--resume</code>/<code>--continue</code></td><td>Pre-approve/deny tools, resume work, script runs</td></tr>
</tbody></table>`
},

{
  num: 9, section: 'Prompting Well', type: 'list',
  title: 'Prompt Well: The Everyday Skill',
  body: `<p class="slide-body" style="font-size:30px;">A good prompt usually carries six things:</p>
<ol class="slide-list">
<li><strong>Intent</strong> — what you want done.</li>
<li><strong>Context</strong> — files, selection, terminal output, symbols, or paths.</li>
<li><strong>Constraints</strong> — what to use, avoid, preserve, or not change.</li>
<li><strong>Examples</strong> — input/output, an existing pattern, or a test case.</li>
<li><strong>Verification</strong> — tests, expected behavior, or acceptance criteria.</li>
<li><strong>Iteration</strong> — ask questions, plan first, or wait for approval.</li>
</ol>`
},

{
  num: 10, section: 'Prompting Well', type: 'comparison',
  title: 'Bad Prompt vs. Good Prompt',
  body: `<table class="slide-table"><thead><tr><th>❌ Vague</th><th>✅ Specific</th></tr></thead><tbody>
<tr><td>&ldquo;Clean this up.&rdquo;</td><td>&ldquo;Refactor <code>#selection</code> to improve readability <strong>without changing behavior</strong>.&rdquo;</td></tr>
<tr><td>(no scope)</td><td>Keep the public signature unchanged.</td></tr>
<tr><td>(no rules)</td><td>Preserve current error handling; add no new dependencies.</td></tr>
<tr><td>(no check)</td><td>Explain each change; if behavior is ambiguous, ask before editing.</td></tr>
</tbody></table>`
},

{
  num: 11, section: 'Prompting Well', type: 'boxes',
  title: 'Context Shortcuts: VS Code &amp; CLI',
  body: `<table class="slide-table"><thead><tr><th>VS Code</th><th>What it does</th></tr></thead><tbody>
<tr><td><code>#file</code>, <code>#selection</code></td><td>Pin the active file or your highlighted code</td></tr>
<tr><td><code>#codebase</code> / <code>@workspace</code></td><td>Use workspace/codebase context across the project</td></tr>
<tr><td>drag-and-drop</td><td>Drop files/folders into Chat as context</td></tr>
</tbody></table>
<table class="slide-table" style="margin-top:14px;"><thead><tr><th>Copilot CLI</th><th>What it does</th></tr></thead><tbody>
<tr><td><code>@ FILENAME</code></td><td>Include a file's contents</td></tr>
<tr><td><code># NUMBER</code></td><td>Include a GitHub issue or PR</td></tr>
<tr><td><code>/add-dir</code>, <code>/context</code>, <code>/compact</code></td><td>Expand access, inspect, and refocus context</td></tr>
<tr><td><code>-p "prompt"</code></td><td>One-off, non-interactive prompt</td></tr>
</tbody></table>`
},

{
  num: 12, section: 'Models Available in Copilot', type: 'single-point',
  title: 'Leverage different models in GitHub Copilot',
  body: `<p class="slide-body">Copilot can route to, or let you choose from, multiple <strong>OpenAI</strong>, <strong>Anthropic</strong>, <strong>Google</strong>, and <strong>GitHub fine-tuned</strong> models.</p>`
},

{
  num: 13, section: 'Models Available in Copilot', type: 'table',
  title: 'Model Lineup Snapshot &mdash; 2026-05-31',
  body: `<table class="slide-table"><thead><tr><th>Category</th><th>Examples in Copilot docs</th><th>Best-fit teaching label</th></tr></thead><tbody>
<tr><td>Fast / light</td><td><strong>GPT-5 mini</strong>, Claude Haiku 4.5, Gemini 3.5 Flash, Gemini 3 Flash, Raptor mini</td><td>Quick help and simple edits</td></tr>
<tr><td>General coding / agent</td><td><strong>GPT-5.3-Codex</strong>, GPT-5.4 mini, Claude Sonnet 4.5/<strong>4.6</strong></td><td>Everyday coding and agent tasks</td></tr>
<tr><td>Deep reasoning / frontier</td><td>GPT-5.4, GPT-5.5, Claude Opus 4.7/4.8, Gemini 2.5 Pro, Gemini 3.1 Pro</td><td>Complex debugging and architecture</td></tr>
<tr><td>Closing down 2026-06-01</td><td>GPT-4.1, GPT-5.2, GPT-5.2-Codex</td><td>Do not center demos on these</td></tr>
</tbody></table>`
},

{
  num: 14, section: 'Models Available in Copilot', type: 'decision-tree',
  title: 'Simple Model Choice Rule',
  body: `<div class="decision-rows">
<div class="decision-row"><div class="decision-condition">Need speed?</div><div class="decision-arrow">→</div><div class="decision-result">Fast / light model</div></div>
<div class="decision-row"><div class="decision-condition">Need broad coding help?</div><div class="decision-arrow">→</div><div class="decision-result">General coding / agent model</div></div>
<div class="decision-row"><div class="decision-condition">Need hard reasoning?</div><div class="decision-arrow">→</div><div class="decision-result">Frontier / reasoning model</div></div>
<div class="decision-row"><div class="decision-condition">Unsure?</div><div class="decision-arrow">→</div><div class="decision-result">Auto</div></div>
</div>`
},

{
  num: 15, section: 'Model vs. Harness', type: 'single-point',
  title: 'Model &ne; Harness',
  body: `<p class="slide-body">The <strong>model</strong> generates tokens; the <strong>harness</strong> supplies context, tools, prompts, file edits, approvals, routing, and the user experience.</p>`
},

{
  num: 16, section: 'Model vs. Harness', type: 'diagram',
  title: 'Analogy: Engine vs. Car',
  body: `<div class="analogy-container">
<div class="analogy-card">
  <div class="analogy-icon">🔧</div>
  <div class="analogy-label">Model = Engine</div>
  <div class="analogy-desc">Raw capability, reasoning, language generation</div>
</div>
<div class="analogy-card">
  <div class="analogy-icon">🚗</div>
  <div class="analogy-label">Harness = Car</div>
  <div class="analogy-desc">Steering, dashboard, brakes, navigation, cargo, safety systems</div>
</div>
</div>`
},

{
  num: 17, section: 'Model vs. Harness', type: 'diagram',
  title: 'What the Harness Does',
  body: `<div class="flow-vertical">
<div class="flow-step"><div class="flow-step-title">User goal</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step" style="min-width:520px;">
  <div class="flow-step-title">Harness: Copilot / CLI / VS Code</div>
  <div class="flow-step-desc" style="text-align:left; margin-top:8px;">
    ├─ gathers context<br>
    ├─ selects or routes model<br>
    ├─ exposes tools<br>
    ├─ applies edits<br>
    ├─ runs commands with approval<br>
    └─ loops on results
  </div>
</div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Model: GPT / Claude / Gemini</div></div>
</div>`
},

{
  num: 18, section: 'Instructions &amp; Customization', type: 'boxes',
  title: 'Customization Is a Layer Cake',
  body: `<div class="tier-stack">
<div class="tier-item"><div class="tier-number">1</div><div class="tier-content"><div class="tier-title">Instructions</div><div class="tier-desc">Always-on behavior</div></div></div>
<div class="tier-item"><div class="tier-number">2</div><div class="tier-content"><div class="tier-title">Scoped instructions</div><div class="tier-desc">File/folder-specific rules</div></div></div>
<div class="tier-item"><div class="tier-number">3</div><div class="tier-content"><div class="tier-title">Prompt files</div><div class="tier-desc">Reusable slash-command prompts</div></div></div>
<div class="tier-item"><div class="tier-number">4</div><div class="tier-content"><div class="tier-title">Custom agents</div><div class="tier-desc">Specialized personas and tool profiles</div></div></div>
<div class="tier-item"><div class="tier-number">5</div><div class="tier-content"><div class="tier-title">Skills</div><div class="tier-desc">Portable task capabilities</div></div></div>
</div>`
},

{
  num: 19, section: 'Instructions &amp; Customization', type: 'code-example',
  title: 'Repository Instructions',
  body: `<div class="file-tree"><span class="ft-dir">.github/</span>
└── <span class="ft-file">copilot-instructions.md</span></div>
<p class="slide-body" style="font-size:32px;">Use this for broad project rules that should apply to most Copilot requests in the repository.</p>`
},

{
  num: 20, section: 'Instructions &amp; Customization', type: 'code-example',
  title: 'Scoped Instructions',
  body: `<div class="code-block"><span class="cmt">---</span>
<span class="prop">name</span>: <span class="str">"Python Standards"</span>
<span class="prop">applyTo</span>: <span class="str">"**/*.py"</span>
<span class="cmt">---</span>

- Use type hints for public functions.
- Prefer pathlib over string path manipulation.
- Use pytest for tests.</div>`
},

{
  num: 21, section: 'Instructions &amp; Customization', type: 'comparison',
  title: 'Instruction Scope Matters',
  body: `<table class="slide-table"><thead><tr><th>Scope</th><th>Use for</th></tr></thead><tbody>
<tr><td><strong>Personal</strong></td><td>Your response style and defaults</td></tr>
<tr><td><strong>Repository</strong></td><td>Project standards and workflow</td></tr>
<tr><td><strong>Organization</strong></td><td>Broad norms across many repos</td></tr>
<tr><td><strong>Scoped files</strong></td><td>Rules for specific paths or file types</td></tr>
</tbody></table>`
},

{
  num: 22, section: 'Instructions &amp; Customization', type: 'code-example',
  title: 'Prompt Files Become Slash Commands',
  body: `<div class="file-tree"><span class="ft-dir">.github/</span>
└── <span class="ft-dir">prompts/</span>
    └── <span class="ft-file">create-unit-tests.prompt.md</span></div>
<div class="code-block"><span class="cmt">---</span>
<span class="prop">name</span>: <span class="str">create-unit-tests</span>
<span class="prop">argument-hint</span>: <span class="str">"[file or symbol]"</span>
<span class="prop">agent</span>: <span class="str">agent</span>
<span class="cmt">---</span>

Create unit tests that follow existing repository patterns.</div>`
},

{
  num: 23, section: 'Instructions &amp; Customization', type: 'code-example',
  title: 'Custom Agents Are Specialized Modes',
  body: `<div class="file-tree"><span class="ft-dir">.github/</span>
└── <span class="ft-dir">agents/</span>
    └── <span class="ft-file">security-reviewer.agent.md</span></div>
<div class="code-block"><span class="cmt">---</span>
<span class="prop">name</span>: <span class="str">Security Reviewer</span>
<span class="prop">tools</span>: [<span class="str">"search/codebase"</span>, <span class="str">"search/usages"</span>]
<span class="prop">user-invocable</span>: <span class="num">true</span>
<span class="cmt">---</span>

Review for secrets, injection risks, auth issues, and unsafe dependencies.
Do not edit files.</div>`
},

{
  num: 24, section: 'Instructions &amp; Customization', type: 'code-example',
  title: 'Skills Load Detailed Guidance On Demand',
  body: `<div class="file-tree"><span class="ft-dir">.github/</span>
└── <span class="ft-dir">skills/</span>
    └── <span class="ft-dir">ci-debugging/</span>
        └── <span class="ft-file">SKILL.md</span>

<span class="ft-dir">~/.copilot/</span>
└── <span class="ft-dir">skills/</span>
    └── <span class="ft-dir">ci-debugging/</span>
        └── <span class="ft-file">SKILL.md</span></div>
<table class="slide-table" style="margin-top:12px;"><thead><tr><th>Customization</th><th>Best for</th></tr></thead><tbody>
<tr><td><strong>Prompt file</strong></td><td>User-invoked repeatable task</td></tr>
<tr><td><strong>Custom agent</strong></td><td>Persona, role, tools, or model profile</td></tr>
<tr><td><strong>Skill</strong></td><td>Portable task capability with instructions, resources, or scripts</td></tr>
</tbody></table>`
},

{
  num: 25, section: 'Instructions &amp; Customization', type: 'demo-placeholder',
  title: 'Demo: Customizing Copilot in VS Code',
  body: `<div class="demo-badge">🎬 LIVE DEMO</div>`
},

{
  num: 26, section: 'Enabling Agents', type: 'single-point',
  title: 'Tools Are the Action Layer',
  body: `<p class="slide-body">Without tools, a model can only generate text; with tools, an agent can <strong>read files</strong>, <strong>edit code</strong>, <strong>run commands</strong>, <strong>search</strong>, <strong>fetch</strong>, and <strong>call services</strong>.</p>`
},

{
  num: 27, section: 'Enabling Agents', type: 'diagram',
  title: 'The Agent Loop',
  body: `<div class="flow-vertical">
<div class="flow-step"><div class="flow-step-title">Goal</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Plan</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Call tool</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Observe output</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Revise plan</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Repeat until done</div></div>
</div>`
},

{
  num: 28, section: 'Enabling Agents', type: 'diagram',
  title: 'MCP: A Standard Port for Tools',
  body: `<div class="flow-vertical">
<div class="flow-step" style="min-width:480px;"><div class="flow-step-title">VS Code / Copilot CLI = MCP Host</div></div>
<div class="flow-v-connector"></div>
<div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;">
  <div class="flow-step"><div class="flow-step-title">GitHub MCP Server</div></div>
  <div class="flow-step"><div class="flow-step-title">Playwright MCP Server</div></div>
  <div class="flow-step"><div class="flow-step-title">Azure MCP Server</div></div>
  <div class="flow-step"><div class="flow-step-title">Filesystem MCP Server</div></div>
</div>
</div>`
},

{
  num: 29, section: 'Enabling Agents', type: 'code-example',
  title: 'MCP Config Example',
  body: `<div class="code-block">{
  <span class="prop">"servers"</span>: {
    <span class="prop">"github"</span>: {
      <span class="prop">"type"</span>: <span class="str">"http"</span>,
      <span class="prop">"url"</span>: <span class="str">"https://api.githubcopilot.com/mcp/"</span>
    },
    <span class="prop">"playwright"</span>: {
      <span class="prop">"command"</span>: <span class="str">"npx"</span>,
      <span class="prop">"args"</span>: [<span class="str">"-y"</span>, <span class="str">"@playwright/mcp@latest"</span>]
    },
    <span class="prop">"azure"</span>: {
      <span class="prop">"command"</span>: <span class="str">"npx"</span>,
      <span class="prop">"args"</span>: [<span class="str">"-y"</span>, <span class="str">"@azure/mcp@latest"</span>, <span class="str">"server"</span>, <span class="str">"start"</span>]
    }
  }
}</div>`
},

{
  num: 30, section: 'Enabling Agents', type: 'demo-placeholder',
  title: 'Demo: Adding an MCP Server',
  body: `<div class="demo-badge">🎬 LIVE DEMO</div>`
},

{
  num: 31, section: 'Enabling Agents', type: 'boxes',
  title: 'Agents Can Use Your Existing Tools',
  body: `<div class="tool-grid">
<div class="tool-card"><div class="tool-card-icon">🔧</div><div class="tool-card-title"><code>gh</code></div><div class="tool-card-body">List PRs, inspect checks, draft comments</div></div>
<div class="tool-card"><div class="tool-card-icon">☁️</div><div class="tool-card-title"><code>az</code></div><div class="tool-card-body">Inspect Azure resources and deployment status</div></div>
<div class="tool-card"><div class="tool-card-icon">🧪</div><div class="tool-card-title">Test runners</div><div class="tool-card-body">Run <code>npm test</code>, <code>pytest</code>, or <code>dotnet test</code></div></div>
<div class="tool-card"><div class="tool-card-icon">🏗️</div><div class="tool-card-title">Build tools</div><div class="tool-card-body">Validate changes before claiming success</div></div>
</div>`
},

{
  num: 32, section: 'Enabling Agents', type: 'diagram',
  title: 'Hooks: Guardrails Around the CLI Agent',
  body: `<div class="flow-vertical">
<div class="flow-step"><div class="flow-step-title">sessionStart</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">userPromptSubmitted</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step" style="border-color:var(--accent-primary);border-width:2px;"><div class="flow-step-title" style="color:var(--accent-primary);">preToolUse</div><div class="flow-step-desc">allow / deny / ask / modify</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">[ tool runs ]</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">postToolUse</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">agentStop &rarr; sessionEnd</div></div>
</div>
<p class="slide-body" style="font-size:26px;">Copilot CLI hooks are lifecycle callbacks &mdash; <strong>not</strong> git hooks, Actions, or webhooks.</p>`
},

{
  num: 33, section: 'Enabling Agents', type: 'code-example',
  title: 'Setting Up a CLI Hook',
  body: `<div class="code-block">{
  <span class="prop">"version"</span>: <span class="num">1</span>,
  <span class="prop">"hooks"</span>: {
    <span class="prop">"preToolUse"</span>: [
      {
        <span class="prop">"type"</span>: <span class="str">"command"</span>,
        <span class="prop">"matcher"</span>: <span class="str">"bash|powershell"</span>,
        <span class="prop">"bash"</span>: <span class="str">"python3 .github/hooks/pre_tool_guard.py"</span>,
        <span class="prop">"powershell"</span>: <span class="str">"python .github/hooks/pre_tool_guard.py"</span>,
        <span class="prop">"timeoutSec"</span>: <span class="num">10</span>
      }
    ]
  }
}</div>
<p class="slide-body" style="font-size:24px;">Put it in <code>.github/hooks/*.json</code> (repo) or <code>~/.copilot/hooks/*.json</code> (user); the script reads JSON on stdin and returns a decision.</p>`
},

{
  num: 34, section: 'Agentic Workflows', type: 'decision-tree',
  title: 'Plan Before You Let It Act',
  body: `<div class="tree-container">
<div class="tree-question">Complex change?</div>
<div class="tree-branches">
  <div class="tree-branch">
    <div class="tree-branch-label">No</div>
    <div class="tree-branch-connector"></div>
    <div class="tree-leaf"><strong>Ask / Edit directly</strong></div>
  </div>
  <div class="tree-branch">
    <div class="tree-branch-label">Yes</div>
    <div class="tree-branch-connector"></div>
    <div class="tree-leaf"><strong>Plan first</strong><br>Review plan → Approve implementation → Review diffs + tests</div>
  </div>
</div>
</div>`
},

{
  num: 35, section: 'Agentic Workflows', type: 'boxes',
  title: 'Multiple Agents Give Multiple Perspectives',
  body: `<div class="tool-grid">
<div class="tool-card"><div class="tool-card-icon">📋</div><div class="tool-card-title">Planner</div><div class="tool-card-body">Requirements, approach, dependencies</div></div>
<div class="tool-card"><div class="tool-card-icon">⚙️</div><div class="tool-card-title">Implementer</div><div class="tool-card-body">Code changes</div></div>
<div class="tool-card"><div class="tool-card-icon">🔒</div><div class="tool-card-title">Security reviewer</div><div class="tool-card-body">Auth, secrets, injection, unsafe commands</div></div>
<div class="tool-card"><div class="tool-card-icon">🧪</div><div class="tool-card-title">Test reviewer</div><div class="tool-card-body">Missing edge cases and regressions</div></div>
<div class="tool-card"><div class="tool-card-icon">🏠</div><div class="tool-card-title">Maintainer</div><div class="tool-card-body">Complexity, naming, long-term cost</div></div>
</div>`
},

{
  num: 36, section: 'Agentic Workflows', type: 'diagram',
  title: 'Orchestrator &rarr; Specialists &rarr; Reviewers',
  body: `<div class="flow-vertical">
<div class="flow-step" style="min-width:560px;border-color:var(--accent-primary);border-width:2px;"><div class="flow-step-title" style="color:var(--accent-primary);">Coordinator agent</div><div class="flow-step-desc">owns goal + acceptance criteria</div></div>
<div class="flow-v-connector"></div>
<div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;">
  <div class="flow-step"><div class="flow-step-title">Planner subagent</div><div class="flow-step-desc">own context → plan</div></div>
  <div class="flow-step"><div class="flow-step-title">Implementer subagent</div><div class="flow-step-desc">own context → diff + evidence</div></div>
  <div class="flow-step"><div class="flow-step-title">Reviewer subagent</div><div class="flow-step-desc">own context → prioritized findings</div></div>
</div>
<div class="flow-v-connector"></div>
<div class="flow-step" style="min-width:560px;"><div class="flow-step-title">Coordinator integrates the summaries</div><div class="flow-step-desc">decides the next step</div></div>
</div>
<p class="slide-body" style="font-size:26px;">Subagents run in <strong>separate context windows</strong> and return only a focused summary &mdash; keeping the main thread clean.</p>`
},

{
  num: 37, section: 'Agentic Workflows', type: 'comparison',
  title: 'How To Trigger It: VS Code vs. CLI',
  body: `<table class="slide-table"><thead><tr><th>VS Code</th><th>Copilot CLI</th></tr></thead><tbody>
<tr><td>Enable the <code>agent</code>/<code>runSubagent</code> tool so a coordinator can call subagents</td><td>Choose an agent with <code>/agent</code>, or <code>copilot --agent &lt;name&gt; --prompt "&hellip;"</code></td></tr>
<tr><td>Custom agents: <code>.agent.md</code> frontmatter <code>tools</code>, <code>agents</code>, <code>user-invocable</code></td><td>Custom agents: <code>.agent.md</code> frontmatter <code>description</code>, <code>tools</code>, <code>model</code></td></tr>
<tr><td><code>agents: [...]</code> restricts which subagents are available</td><td><code>/delegate</code> hands a task to a remote agent and opens a PR</td></tr>
<tr><td>Parallel subagents for independent analysis/review</td><td><code>/fleet</code> splits a plan into parallel subagents (preview)</td></tr>
</tbody></table>
<p class="slide-body" style="font-size:24px;">These triggers are <strong>not interchangeable across products</strong> &mdash; set them up per tool.</p>`
},

{
  num: 38, section: 'Agentic Workflows', type: 'comparison',
  title: 'Worth It vs. Overkill',
  body: `<table class="slide-table"><thead><tr><th>Reach for multiple agents</th><th>Keep it single-agent</th></tr></thead><tbody>
<tr><td>Decomposable, independent slices (packages, docs, review dimensions)</td><td>Small, sequential, or tightly coupled edits</td></tr>
<tr><td>You want role separation and fresh, unanchored review</td><td>A quick change where a second agent is just overhead</td></tr>
<tr><td>Independent parallel work via <code>/fleet</code></td><td>Steps where task 2 depends on task 1's exact output</td></tr>
</tbody></table>
<p class="slide-body" style="font-size:24px;">Caveat: <code>/fleet</code> and nested subagents are <strong>preview/experimental</strong>, and each subagent calls the model independently &mdash; more agents can mean more AI-credit usage.</p>`
},

{
  num: 39, section: 'Agentic Workflows', type: 'single-point',
  title: 'Rubber-Duck the Plan',
  body: `<p class="slide-body">Use a second agent as a <strong>constructive critic</strong> before implementation, not after the damage is done.</p>`
},

{
  num: 40, section: 'Agentic Workflows', type: 'demo-placeholder',
  title: 'Demo: Rubber-Duck Review Loop',
  body: `<div class="demo-badge">🎬 LIVE DEMO</div>`
},

{
  num: 41, section: 'Miguel&#x27;s Opinionated Take', type: 'title-slide',
  title: 'Miguel&#x27;s Opinionated Take',
  body: `<p class="slide-subtitle">Copilot is best when you treat it like a fast teammate, not an oracle.</p>`
},

{
  num: 42, section: 'Miguel&#x27;s Opinionated Take', type: 'diagram',
  title: 'Miguel&#x27;s Loop',
  body: `<div class="flow-vertical">
<div class="flow-step"><div class="flow-step-title">User input</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Research documentation</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Plan</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Implement</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step" style="border-color:var(--accent-primary);border-width:2px;"><div class="flow-step-title" style="color:var(--accent-primary);">Review EVERY step</div></div>
<div class="flow-v-connector"></div>
<div class="flow-step"><div class="flow-step-title">Test end-to-end</div></div>
<div class="flow-v-connector loop"></div>
<div class="flow-loop-label">↺ iterate</div>
</div>`
},

{
  num: 43, section: 'Miguel&#x27;s Opinionated Take', type: 'list',
  title: 'The Opinionated Rule',
  body: `<ul class="slide-list">
<li>Don&#x27;t ask Copilot to &ldquo;just do it.&rdquo;</li>
<li>Ask it to research first.</li>
<li>Ask it to make a plan.</li>
<li>Review before implementation.</li>
<li>Review after implementation.</li>
<li>Test end-to-end before trusting the result.</li>
</ul>`
},

{
  num: 44, section: 'Security', type: 'single-point',
  title: 'Security Starts With Identity',
  body: `<p class="slide-body">Copilot behavior follows the <strong>GitHub account and subscription</strong> you are authenticated with.</p>`
},

{
  num: 45, section: 'Security', type: 'boxes',
  title: 'Know What Context You Share',
  body: `<div class="tool-grid">
<div class="tool-card"><div class="tool-card-icon">💬</div><div class="tool-card-title">Prompts</div><div class="tool-card-body">May contain intent, data, or secrets</div></div>
<div class="tool-card"><div class="tool-card-icon">📁</div><div class="tool-card-title">Files</div><div class="tool-card-body">Code and configuration can be sent as context</div></div>
<div class="tool-card"><div class="tool-card-icon">🖥️</div><div class="tool-card-title">Terminal output</div><div class="tool-card-body">Logs may contain sensitive details</div></div>
<div class="tool-card"><div class="tool-card-icon">🔌</div><div class="tool-card-title">Tool output</div><div class="tool-card-body">External content can influence the model</div></div>
<div class="tool-card"><div class="tool-card-icon">🔍</div><div class="tool-card-title">Diagnostics</div><div class="tool-card-body">Errors and paths can reveal environment details</div></div>
</div>`
},

{
  num: 46, section: 'Security', type: 'single-point',
  title: 'Prompt Injection Is a Tool-Output Risk',
  body: `<p class="slide-body">Prompt injection happens when <strong>malicious content</strong> in files, websites, logs, issues, PR comments, or MCP responses tries to steer the agent away from your intent.</p>`
},

{
  num: 47, section: 'Security', type: 'single-point',
  title: 'MCP Servers Are Software You Run',
  body: `<p class="slide-body">Treat an MCP server like a developer tool or extension with <strong>code-execution privileges</strong>.</p>`
},

{
  num: 48, section: 'Security', type: 'table',
  title: 'Do This / Avoid This',
  body: `<table class="slide-table"><thead><tr><th>Do this ✅</th><th>Avoid this ❌</th></tr></thead><tbody>
<tr><td>Confirm the active GitHub account</td><td>Demoing from the wrong identity</td></tr>
<tr><td>Use OAuth/device flow locally</td><td>Pasting long-lived tokens into shell history</td></tr>
<tr><td>Open unknown repos in Restricted Mode</td><td>Trusting cloned repos before review</td></tr>
<tr><td>Review diffs, commands, and tool output</td><td>Auto-approving destructive actions</td></tr>
<tr><td>Use trusted MCP servers and hooks</td><td>Installing random servers or hooks for convenience</td></tr>
<tr><td>Keep secrets out of prompts/files</td><td>Asking Copilot to use real API keys</td></tr>
<tr><td>Ask for tests and run them</td><td>Accepting code without validation</td></tr>
</tbody></table>`
},

{
  num: 49, section: 'Closing', type: 'recap',
  title: 'Key Takeaways',
  body: `<ul class="slide-list">
<li>Copilot is <strong>multi-surface</strong> and <strong>multi-model</strong>.</li>
<li>Clear prompts plus the right <strong>context</strong> do most of the work.</li>
<li>The <strong>harness</strong> matters as much as the model.</li>
<li><strong>Customization</strong> makes Copilot more consistent.</li>
<li>Tools, MCP, and hooks let agents <strong>act safely</strong>.</li>
<li>Agentic workflows — including multi-agent ones — need <strong>review checkpoints</strong>.</li>
</ul>`
},

{
  num: 50, section: 'Closing', type: 'list',
  title: 'What To Do Next',
  body: `<ol class="slide-list">
<li>Try Ask, Edit, and Agent mode in VS Code.</li>
<li>Run a small Copilot CLI task in a safe repository.</li>
<li>Practice one specific, context-rich prompt with <code>#file</code>/<code>@ FILENAME</code>.</li>
<li>Add a concise <code>.github/copilot-instructions.md</code>.</li>
<li>Create one reusable prompt file or read-only reviewer agent.</li>
<li>Practice the plan &rarr; review &rarr; implement &rarr; test loop.</li>
</ol>`
},

{
  num: 51, section: 'Closing', type: 'title-slide',
  title: 'Thank You',
  body: `<p class="slide-subtitle">Now go build with GitHub Copilot &mdash; plan, review, and verify every step.</p>
<p class="slide-body" style="margin-top:28px;color:var(--text-secondary);">Questions? Let&#x27;s talk.</p>`
},

];

export default slides;