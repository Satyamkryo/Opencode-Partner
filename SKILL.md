---
name: opencode-partner
description: Use when explicitly asked to use OpenCode Partner to plan a product, delegate implementation and tests to a user-selected OpenCode model, or review and iterate on its builds.
---

# OpenCode Partner

## Start the session

Check for a terminal with access to the intended project. If unavailable, stop and suggest opening the project in a terminal-enabled environment such as Codex, ChatGPT Work, or Claude Code. Run `opencode --version` (on Windows the npm launcher may be `opencode.cmd`). If it is missing, explain where the CLI needs installing. If the project is ambiguous, resolve it before running a build.

Use the installed CLI's help. On versions supporting them, run `opencode auth list` and `opencode models --verbose`. Process verbose catalog output locally and bring only a compact model menu into chat. Show exact provider/model IDs, saved provider status and locally listed prices. Label explicit zero input and output rates as locally listed free, positive rates as metered, missing rates as unknown, and subscriptions as plan-dependent when applicable. Prefer the existing catalog; refresh or consult online prices when requested. List providers by name only. Keep secret values and raw credential files out of the conversation. Public free routes may work without a saved login. If authentication is required, have the user connect the provider locally. A saved connection or recent selection alone does not establish live model access.

Use the user's exact model selection for every build and fix until they change it. If unavailable, report the error and return the choice to the user. Never silently switch models or run paid test prompts during discovery.

## Plan, then delegate

Brainstorm or write specs on request. Define scope, dependencies, and observable acceptance criteria per feature. Accept an existing spec or a single bug report. Begin implementation only on the user's build instruction. A model choice alone does not start work.

Record the starting project state, including pre-existing edits. Give OpenCode one coherent feature at a time. Include its acceptance criteria, affected interfaces, relevant constraints, and tests to run. Ask for a short final report listing changed files, test commands and outcomes, and remaining issues. The assistant writes the prompt and reviews the result. OpenCode writes the product code and tests. Its main agent may work alone. Allow optional OpenCode subagents only when helpful and their model routing respects the user's selection.

When starting OpenCode, set the process working directory to the resolved project workspace. If using a shell, change into that folder first and launch OpenCode only if the directory change succeeds. Use the same working directory for follow-up runs and fixes. For a simple brief, pass the prompt as one literal argument to `opencode run --model PROVIDER/MODEL --format json`; for multiline prompts use the installed CLI's supported stdin or file attachment mechanism. Use argument-safe invocation. For revisions reuse the specific session ID when available. Preserve the host's normal permissions.

Launch once per attempt and capture stdout as JSON lines in a task-specific temporary file, with stderr separate. Keep the process or job handle. Use a cancellable process wait or host-side loop on that same handle. Let ordinary code handle timeout-and-wait-again cycles. On exit inspect the process status and use `node <skill-directory>/scripts/report.mjs <events-file>` if Node is available. Otherwise parse JSON lines locally, extracting the final text and any error event. A missing report, denied tool action, or error needs investigation even after a zero exit status. Inspect only relevant diagnostics. Never interpret a wait timeout as permission to relaunch. On “stop,” cancel the active job and its children using the host's job controls, verify termination when possible, preserve completed edits and halt further features.

## Review and continue

Read the feature diff, relevant callers, and test evidence. Verify acceptance criteria independently with focused checks. Scale review to impact. A wording edit usually needs a diff check. A daily streak needs checks for duplicate submissions, the reset boundary, missed days, and existing saved data. Check algorithms, permissions, security, concurrency, and failure recovery wherever the change affects them. Expand review when shared behavior or evidence warrants it.

Send actionable findings back to OpenCode with expected behavior and a way to verify the fix. Recheck the fix and affected paths. Continue through the agreed features without routine approvals. For a recurring failure, diagnose the blocker before spending another build cycle. Keep a compact checkpoint of model, project, completed features, session ID, tests, and next action for longer builds.

Give the user the preview URL or launch command for UI work. The user judges visual appearance and feel. Incorporate their feedback into the next brief. Continue independent work while a visual decision is pending. At completion report what passed and anything unverified.
