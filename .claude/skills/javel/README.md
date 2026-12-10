# Javel agent skills (for application developers)

These files help **Cursor** and other agents build **your Javel app** using **`javel-jcc`**.

Performance benchmarks and `Core/` framework development live only in the **javel-jcc framework git repository** — they are **not** included here.

## Cursor (recommended)

From your **application** project root (not inside `node_modules`):

```bash
mkdir -p .cursor/skills
cp -r node_modules/javel-jcc/agent-skills/javel .cursor/skills/javel
```

Or symlink:

```bash
mkdir -p .cursor/skills
ln -sf ../../node_modules/javel-jcc/agent-skills/javel .cursor/skills/javel
```

After install or upgrade of `javel-jcc`, re-copy if you do not use a symlink.

Agents discover the skill via the `description` in `SKILL.md`. You can also say: *use the javel skill*.

## Other tools

- **Claude Code / Codex / Windsurf:** copy `SKILL.md` into that tool’s project instructions, or point rules at `node_modules/javel-jcc/AGENTS.md`.
- **Generic:** treat `AGENTS.md` + `documentation/` from `javel-jcc` as the source of truth; this skill is a short routing guide.

## Contents

| File | Purpose |
| --- | --- |
| `SKILL.md` | Main skill: how to apply + **rule index** (like Laravel Boost skills) |
| `rules/*.md` | Focused rules: globals, Carbon, facades, controllers, Bun runtime |
| `globals.md` | Shortcut index into `rules/` for globals / dates / facades |
| `README.md` | This install note (not required for Cursor discovery) |