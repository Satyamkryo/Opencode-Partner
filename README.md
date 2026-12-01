# OpenCode Partner

Use your usual coding assistant to plan a project and review changes. OpenCode implements each feature and runs tests using the model you select. You decide when to start and review the visuals yourself.

## Install in a project

Copy the entire `opencode-partner` folder into one of the directories below, relative to the project root. For example, Claude Code should see `.claude/skills/opencode-partner/SKILL.md`. Keep the bundled `scripts` folder alongside it.

| Assistant | Project skill directory | Official guide |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Google Antigravity | `.agents/skills/` | [Antigravity skills](https://antigravity.google/docs/skills/) |
| Qoder CLI | `.qoder/skills/` | [Qoder skills](https://docs.qoder.com/cli/Skills) |
| GitHub Copilot CLI or VS Code agent mode | `.github/skills/` | [Copilot agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) |
| Kiro | `.kiro/skills/` | [Kiro agent skills](https://kiro.dev/docs/skills/) |

For reuse across projects, consult the guide for the host's personal skill directory. Claude Cowork loads skills enabled on your Claude account. Kiro CLI custom agents require the skill in their resources, for example `skill://.kiro/skills/opencode-partner/SKILL.md`.

## Check the setup

Open the project in a session that can run terminal commands. Ask the assistant to run `opencode --version` from the project directory. A cloud or sandboxed session needs its own access to the CLI, project files and selected provider. If terminal access is missing, switch to a terminal-enabled session. The bundled report reader uses Node.js when available.

## First run

1. Ask **“Use OpenCode Partner. Show my available models.”** The assistant checks provider setup and local pricing information. Select the exact provider/model ID you want to use.
2. Describe the product, feature or fix. Ask for a spec if you want one. Choosing a model leaves you in planning mode.
3. Say **“Start building.”** The assistant prompts OpenCode one feature at a time and waits for each run. It reviews the diff and test results, sends back focused fixes, and continues through the agreed scope.
4. Open the preview for visual review. Describe any adjustment in plain language. Say **“stop”** to interrupt the build.

The assistant uses its own model for planning and technical review. OpenCode model calls use the provider selected for the build. Cached prices and saved connections can be checked before making a model call. The first successful build request confirms live provider access.

## Verification

The five hosts above document support for this skill format. An end-to-end OpenCode build has not been verified in each host. To check discovery and terminal access without starting a build, ask **“Use OpenCode Partner to show the CLI version and model menu, then wait for my choice.”**
