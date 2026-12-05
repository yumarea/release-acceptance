# Optional AICG Integration

Use these commands inside an AICG-governed repository. Outside AICG, apply [the standalone workflow](workflow.md) with `assets/release-policy.json`.

## CLI commands

1. Run risk-tiered release acceptance checks against tracked evidence:
   ```sh
   aicg delivery release-check . --type feature --evidence docs/ai/release-evidence/candidate.json --json
   ```
2. Replay recorded verification commands only after inspecting `replayPlan.commands` and approving the exact hash:
   ```sh
   aicg delivery release-check . --type feature --evidence docs/ai/release-evidence/candidate.json --replay --approve <planHash>
   ```
3. To tighten policy locally without weakening built-in floors, add `docs/ai/release-acceptance-override.json` (add signals, raise scores, or add participants; lowering thresholds is rejected).

## Boundaries

- `aicg release-check` (top-level) is retired in favor of `aicg delivery release-check`.
- `npm run release:check` and `node scripts/prepublish-check.mjs` verify clean candidate shape; neither replaces explicit owner release authorization.
