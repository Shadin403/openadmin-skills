#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const args = process.argv.slice(2);
const home = os.homedir();

const AGENT_PATHS = {
  antigravity: path.join(home, '.gemini', 'config', 'skills'),
  gemini: path.join(home, '.gemini', 'skills'),
  claude: path.join(home, '.claude', 'skills'),
  cursor: path.join(home, '.cursor', 'skills'),
  codex: path.join(home, '.agents', 'skills'),
  opencode: path.join(home, '.config', 'opencode', 'skills'),
  windsurf: path.join(home, '.config', 'agents', 'skills'),
  cline: path.join(home, '.agents', 'skills'),
};

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
openadmin-skills - Install HTML-to-React/Vue agent skills

Usage:
  npx github:Shadin403/openadmin-skills [options]

Agent Flags (Global):
  --antigravity     Install to ~/.gemini/config/skills (default)
  --gemini          Install to ~/.gemini/skills (Gemini CLI)
  --claude          Install to ~/.claude/skills (Claude Code)
  --cursor          Install to ~/.cursor/skills (Cursor)
  --codex           Install to ~/.agents/skills (OpenAI Codex)
  --opencode        Install to ~/.config/opencode/skills (OpenCode)
  --windsurf        Install to ~/.config/agents/skills (Windsurf)
  --cline           Install to ~/.agents/skills (Cline)
  --all             Install to all supported global agent directories

Project-Local & Custom:
  --local           Install to ./.agents/skills (Universal Agent Skills standard)
  --local-agent     Install to ./.agent/skills (Antigravity project-local)
  --local-claude    Install to ./.claude/skills (Claude Code project-local)
  --local-cursor    Install to ./.cursor/skills (Cursor project-local)
  --target <dir>    Install to a custom skills directory
  -h, --help        Show this help message
`);
  process.exit(0);
}

function getTargetDirs() {
  const targets = new Set();

  const targetIdx = args.indexOf('--target');
  if (targetIdx !== -1 && args[targetIdx + 1]) {
    targets.add(path.resolve(args[targetIdx + 1]));
    return [...targets];
  }

  if (args.includes('--all')) {
    Object.values(AGENT_PATHS).forEach((p) => targets.add(p));
    return [...targets];
  }

  if (args.includes('--local')) targets.add(path.resolve(process.cwd(), '.agents', 'skills'));
  if (args.includes('--local-agent')) targets.add(path.resolve(process.cwd(), '.agent', 'skills'));
  if (args.includes('--local-claude')) targets.add(path.resolve(process.cwd(), '.claude', 'skills'));
  if (args.includes('--local-cursor')) targets.add(path.resolve(process.cwd(), '.cursor', 'skills'));

  for (const [flag, dirPath] of Object.entries(AGENT_PATHS)) {
    if (args.includes(`--${flag}`)) {
      targets.add(dirPath);
    }
  }

  if (targets.size === 0) {
    targets.add(AGENT_PATHS.antigravity);
  }

  return [...targets];
}

const sourceSkillsDir = path.resolve(__dirname, '..', 'skills');
if (!fs.existsSync(sourceSkillsDir)) {
  console.error('Error: skills directory not found in package.');
  process.exit(1);
}

const skillFolders = fs
  .readdirSync(sourceSkillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const targetDirs = getTargetDirs();

for (const targetSkillsDir of targetDirs) {
  fs.mkdirSync(targetSkillsDir, { recursive: true });
  for (const skillName of skillFolders) {
    const src = path.join(sourceSkillsDir, skillName);
    const dest = path.join(targetSkillsDir, skillName);
    fs.cpSync(src, dest, { recursive: true, force: true });
    console.log(`Installed "${skillName}" -> ${dest}`);
  }
}

console.log('\nDone! Prompt your AI agent with:');
console.log('  "Use the html-to-spa-converter skill to convert this HTML website to React (or Vue)."');
