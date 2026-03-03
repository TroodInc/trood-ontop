# Contributing

This repository is the coordination hub for the trood-ontop ecosystem.

If you want to contribute runtime code, use the runtime repositories. If you want to contribute canonical schemas, use `trood-ontop-spec`.

## Where to Contribute

- `trood-ontop` (this repo)
  - Governance and decision process
  - Stable error model + exit codes contract
  - Spec artifact contract (what `trood-ontop-spec` must publish)
  - Golden conformance corpus structure
  - Version compatibility matrix

- `trood-ontop-spec`
  - `ontology.schema.json`
  - `rules.schema.json`
  - `graph.schema.json`

- `trood-ontop-validator`
  - Deterministic rule evaluation engine
  - CLI + CI integration

- `trood-ontop-interface`
  - UX and tooling around rules, results, and explanations

## Decision Class (Required in PRs)

Every PR must declare its decision class (see `GOVERNANCE.md`).

Use one of:
- Class A — Canonical Authority (Spec)
- Class B — Deterministic Runtime Behavior
- Class C — Conformance Corpus
- Class D — Docs / Process / Tooling

## Lobster Contributions (AI Agents)

AI-authored PRs are welcome, but must include:
- Decision class
- Ontology Impact Statement
- Test plan

## Ontology Impact Statement

Required for:
- All Lobster PRs
- Any Class A or Class B change

Include:
- What changes (or what does not change)
- Backward compatibility assessment
- Any required version bumps
- Expected runtime impact

## Test Plan

For this coordination repo, the test plan is usually one of:
- Docs-only change (no tests)
- Conformance corpus structure change (explain expected runtime impact)

## Code of Conduct

Be constructive and deterministic.

If you are unsure whether a change is Class A/B/C/D, label it with the strictest plausible class and ask for a Bean review.
