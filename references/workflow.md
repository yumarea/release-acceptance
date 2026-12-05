# Release Acceptance Workflow

## 1. Classify change type and risk signals

1. Classify the release candidate as `bugfix` (patch), `feature` (minor), or `major`.
2. Independently evaluate all 9 risk signals (`authorization`, `multi-tenancy`, `payment`, `sensitive-data`, `data-migration`, `external-side-effect`, `public-contract`, `breaking-public-api`, `governance-schema`).
3. Apply escalation: any feature-minimum signal raises `bugfix` evidence requirements to `feature`; `breaking-public-api` or `governance-schema` requires `major`.

## 2. Verify required evidence and tracked artifacts

1. Store release evidence as tracked files matching `HEAD` (never untracked or gitignored notes).
2. Confirm every tier-required evidence item is present and within `maximumEvidenceAgeDays` (`14` days for `bugfix`/`feature`, `30` days for `major`), including concrete defect/negative-probe checks and a rehearsed or concrete rollback plan.
3. Verify zero-tolerance veto conditions: no fabricated business invariants, no unauthorized legacy rewrites, no duplicate client/repository re-creation, no unexecuted commands claimed as passing, and no ignored negative probes.

## 3. Scorecards and independent review

1. Collect independent scorecards across all 9 dimensions (weighted total >= 85; critical dimensions `business-understanding`, `architecture-design`, `code-design`, `security-and-reliability` >= 80; others >= 70).
2. Ensure all `P0` and `P1` findings are resolved; an independent P0 veto cannot be outvoted.
3. Present the verified readiness report to the human owner; obtain separate explicit authorization before pushing, publishing, or deploying.
