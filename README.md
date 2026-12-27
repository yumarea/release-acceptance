# Release Acceptance

Give Release Acceptance a candidate version, the change list, test results and a rollback plan. It guides your assistant through a risk assessment and produces a readiness report showing which checks passed, what evidence is missing and what still needs independent review. It works without AICG.

## Try it

> Use release-acceptance to review v1.2.1. The patch changes a payment retry rule. Check whether the test evidence covers duplicate charges and whether we can roll back safely.

> 使用 release-acceptance 为当前版本梳理发布验收证据清单、检查风险升级信号并核对回滚预案。

The [default policy](assets/release-policy.json) sets three levels of review (`bugfix`, `feature`, `major`). A payment change requires at least feature-level evidence, even for a patch. Reviewers record findings in the [evidence template](assets/release-evidence-template.json). The owner decides whether to release.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

```sh
npm install --save-dev release-acceptance &&
mkdir -p .agents/skills &&
mkdir .agents/skills/release-acceptance &&
cp -R node_modules/release-acceptance/. .agents/skills/release-acceptance/ &&
grep -Fx 'name: release-acceptance' .agents/skills/release-acceptance/SKILL.md
```

The last command prints `name: release-acceptance` when the entry file is in place. Open a new session in this project and check that your client lists `release-acceptance` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/release-acceptance.git ~/.codex/skills/release-acceptance
```

## Review scope

Request a review when preparing a release or assessing deployment readiness. Pushing to Git, publishing to npm and deploying each require separate authorization.

The standalone [workflow](references/workflow.md) and [policy template](assets/release-policy.json) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
