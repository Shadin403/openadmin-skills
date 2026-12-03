#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
openadmin-skills - Install HTML-to-React/Vue agent skills

Usage:
  npx github:Shadin403/openadmin-skills [options]

Options:
  --global          Install globally to ~/.gemini/config/skills (default)
  --local           Install to ./.agent/skills in the current project
  --claude          Install globally to ~/.claude/skills
  --target <dir>    Install to a custom skills directory
  -h, --help        Show this help message
`);
  process.exit(0);
}

function getTargetDir() {
  const targetIdx = args.indexOf('--target');
  if (targetIdx !== -1 && args[targetIdx + 1]) {
    return path.resolve(args[targetIdx + 1]);
  }
  if (args.includes('--local')) {
    return path.resolve(process.cwd(), '.agent', 'skills');
  }
  if (args.includes('--claude')) {
    return path.join(os.homedir(), '.claude', 'skills');
  }
  return path.join(os.homedir(), '.gemini', 'config', 'skills');
}

const sourceSkillsDir = path.resolve(__dirname, '..', 'skills');
const targetSkillsDir = getTargetDir();

if (!fs.existsSync(sourceSkillsDir)) {
  console.error('Error: skills directory not found in package.');
  process.exit(1);
}

fs.mkdirSync(targetSkillsDir, { recursive: true });

const skillFolders = fs
  .readdirSync(sourceSkillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const skillName of skillFolders) {
  const src = path.join(sourceSkillsDir, skillName);
  const dest = path.join(targetSkillsDir, skillName);
  fs.cpSync(src, dest, { recursive: true, force: true });
  console.log(`Installed skill "${skillName}" -> ${dest}`);
}

console.log('\nDone! Prompt your AI agent with:');
console.log('  "Use the html-to-spa-converter skill to convert this HTML website to React (or Vue)."');
