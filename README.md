# Release Acceptance

Apply risk-tiered release acceptance (`bugfix`, `feature`, `major`) with automatic escalation on security/migration/contract risk signals, rollback readiness, and strict separation between implementation, independent review, and owner release authorization. Works standalone; AICG is optional.

## Quick start

Install the Skill for your client, then ask your assistant:

> Use release-acceptance to prepare a feature release evidence bundle for v1.2.0 and check for risk escalations and missing rollback evidence.

> 使用 release-acceptance 为当前版本梳理发布验收证据清单、检查风险升级信号并核对回滚预案。

## Install

```sh
git clone https://github.com/yumarea/release-acceptance.git ~/.codex/skills/release-acceptance
```

Or via npm:

```sh
npm install --save-dev release-acceptance
mkdir -p .agents/skills
cp -R node_modules/release-acceptance .agents/skills/release-acceptance
```

## When it runs

- Explicit release, deployment readiness, or organizational acceptance review (`bugfix`, `feature`, or `major`).
- Never runs on ordinary read-only or implementation turns, and never authorizes git push, npm publish, or deployment on its own.

The standalone [workflow](references/workflow.md) and [policy template](assets/release-policy.json) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
