#!/usr/bin/env node

/**
 * Unified sync script — generates platform-specific agent-rule and
 * clone-website skill files from the two source-of-truth documents:
 *
 *   AGENTS.md                              → agent rules for each platform
 *   .claude/skills/clone-website/SKILL.md  → /clone-website command for each platform
 *
 * Usage:
 *   node scripts/sync.mjs            # sync everything
 *   node scripts/sync.mjs rules      # sync agent rules only
 *   node scripts/sync.mjs skills     # sync skills only
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ---------------------------------------------------------------------------
// Shared utilities
// ---------------------------------------------------------------------------

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const HEADER =
  '<!-- AUTO-GENERATED — do not edit directly.\n' +
  '     Run `node scripts/sync.mjs` to regenerate. -->';

function writeTarget(relPath, content) {
  const full = join(ROOT, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  console.log(`  \u2713 ${relPath}`);
}

function readSource(relPath, label) {
  const full = join(ROOT, relPath);
  if (!existsSync(full)) {
    console.error(`Error: ${label} not found at ${relPath}`);
    process.exit(1);
  }
  return readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
}

// ---------------------------------------------------------------------------
// Agent Rules  (source: AGENTS.md)
// ---------------------------------------------------------------------------

function syncRules() {
  console.log('Syncing agent rules from AGENTS.md...');

  const raw = readSource('AGENTS.md', 'AGENTS.md');

  // Resolve @file imports (Claude Code syntax) into inline content.
  const resolved = raw.replace(/^@(.+)$/gm, (_match, importPath) => {
    const full = join(ROOT, importPath);
    if (existsSync(full)) {
      return readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
    }
    return `<!-- Import not found: ${importPath} -->`;
  });

  // GitHub Copilot Chat — .github/copilot-instructions.md
  writeTarget('.github/copilot-instructions.md', `${HEADER}\n\n${resolved}\n`);

  // Cline / Roo Code — .clinerules
  writeTarget('.clinerules', `${HEADER}\n\n${resolved}\n`);

  // Continue — .continue/rules/project.md
  const continueFrontmatter =
    '---\n' +
    'description: Project conventions for AI Website Clone Template\n' +
    'alwaysApply: true\n' +
    '---';
  writeTarget('.continue/rules/project.md', `${HEADER}\n\n${continueFrontmatter}\n${resolved}\n`);

  // Amazon Q Developer — .amazonq/rules/project.md
  writeTarget('.amazonq/rules/project.md', `${HEADER}\n\n${resolved}\n`);
}

// ---------------------------------------------------------------------------
// Skills  (source: .claude/skills/clone-website/SKILL.md)
// ---------------------------------------------------------------------------

function syncSkills() {
  console.log('Syncing clone-website skill to all platforms...');

  const raw = readSource(
    '.claude/skills/clone-website/SKILL.md',
    '.claude/skills/clone-website/SKILL.md',
  );

  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    console.error('Error: Could not parse SKILL.md frontmatter');
    process.exit(1);
  }

  const body = match[2];
  const shortDesc = 'Reverse-engineer and clone any website as a pixel-perfect replica';
  const noArgs = (text) => text.replace(/\$ARGUMENTS/g, 'the target URL provided by the user');

  // 1. Codex CLI — same SKILL.md format, same $ARGUMENTS syntax
  writeTarget('.codex/skills/clone-website/SKILL.md', raw);

  // 2. GitHub Copilot — same SKILL.md format
  writeTarget('.github/skills/clone-website/SKILL.md', raw);

  // 3. Cursor — plain markdown, no argument substitution support
  writeTarget('.cursor/commands/clone-website.md', `${HEADER}\n\n${noArgs(body)}`);

  // 4. Windsurf — markdown workflow
  writeTarget('.windsurf/workflows/clone-website.md', `${HEADER}\n\n${noArgs(body)}`);

  // 5. Gemini CLI — TOML format, {{args}} for arguments
  const geminiBody = body.replace(/\$ARGUMENTS/g, '{{args}}');
  writeTarget(
    '.gemini/commands/clone-website.toml',
    `# AUTO-GENERATED from .claude/skills/clone-website/SKILL.md\n` +
      `# Run \`node scripts/sync.mjs\` to regenerate.\n\n` +
      `description = "${shortDesc}"\n` +
      `name = "clone-website"\n\n` +
      `prompt = '''\n${geminiBody}\n'''\n`,
  );

  // 6. OpenCode — markdown + YAML frontmatter, $ARGUMENTS works natively
  writeTarget(
    '.opencode/commands/clone-website.md',
    `---\ndescription: "${shortDesc}"\n---\n${HEADER}\n\n${body}`,
  );

  // 7. Augment Code — markdown + YAML frontmatter
  writeTarget(
    '.augment/commands/clone-website.md',
    `---\ndescription: "${shortDesc}"\nargument-hint: "<url>"\n---\n${HEADER}\n\n${body}`,
  );

  // 8. Continue — prompt file with invokable: true
  writeTarget(
    '.continue/commands/clone-website.md',
    `---\nname: clone-website\ndescription: "${shortDesc}"\ninvokable: true\n---\n${HEADER}\n\n${body}`,
  );

  // 9. Amazon Q — JSON agent definition
  writeTarget(
    '.amazonq/cli-agents/clone-website.json',
    JSON.stringify(
      {
        name: 'clone-website',
        description: shortDesc,
        prompt: noArgs(body),
        fileContext: ['AGENTS.md', 'docs/research/**'],
      },
      null,
      2,
    ) + '\n',
  );
}

// ---------------------------------------------------------------------------
// CLI entry point
// ---------------------------------------------------------------------------

const arg = process.argv[2];

if (!arg || arg === 'rules') syncRules();
if (!arg || arg === 'skills') syncSkills();

console.log('\nDone.');
