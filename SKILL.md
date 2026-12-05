---
name: release-acceptance
description: >-
  Evaluate release readiness using a risk-tiered acceptance policy (bugfix, feature, major),
  risk-signal escalation, 9-dimension scorecards, rollback verification, and explicit separation of
  implementation from independent review and owner release authorization.
---

# Release Acceptance

Never let small-looking diffs bypass high-risk acceptance requirements or turn passing tests into release authorization.

## When to use

- Explicitly preparing or auditing a `bugfix`, `feature`, or `major` release candidate.
- Checking whether risk signals (`authorization`, `multi-tenancy`, `payment`, `sensitive-data`, `data-migration`, `external-side-effect`, `public-contract`, `breaking-public-api`, `governance-schema`) escalate acceptance depth.

## When not to use

- Do not load during routine exploration, read-only Q&A, or everyday feature coding.
- Do not treat passing acceptance checks as permission to `git push`, `npm publish`, tag, or deploy without explicit owner authorization.

## Core boundaries

- **Three distinct scopes**: Keep `projectCompletion` (local task completion), `engineeringPublication` (clean candidate + full local checks + package smoke), and `organizationalReleaseCertification` (risk-tiered independent evidence) strictly separate.
- **Risk signals escalate depth**: Even a patch release (`bugfix`) escalates to `feature` evidence depth if security, tenant isolation, payment, migration, or public-contract signals apply; breaking public APIs require `major`.
- **Fail closed on missing/stale evidence**: Referenced reports must be committed, tracked artifacts matching `HEAD`, never unverified worktree notes. Any P0/P1 finding blocks acceptance regardless of average score.

## Workflow and templates

1. Follow [the standalone acceptance workflow](references/workflow.md).
2. Check requirements against [release-policy.json](assets/release-policy.json) and record candidate evidence in [release-evidence-template.json](assets/release-evidence-template.json).
3. If the repository uses AICG, optionally run the commands in [the AICG integration](references/aicg.md).
