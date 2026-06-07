# Ontop Core

Ontop Core is an open standard for representing software topology.

It defines a canonical, machine-readable format for describing software systems — their nodes (services, frontends, backends, databases, infrastructure, integrations) and the edges between them (dependency kinds, relationships). Any tool, platform, or AI system that understands Ontop Core can reason about a project's structure without custom parsing or tribal knowledge.

Software systems are routinely built without a shared vocabulary for their own shape. Teams document topology in whiteboards, wikis, and tribal knowledge. Ontop Core changes that: it gives topology a schema, a validation contract, and a governance model — the same way OpenAPI gave HTTP APIs a schema, or JSON Schema gave data a grammar.

## Ecosystem

| Repo | Role |
|------|------|
| [`trood-ontop-spec`](https://github.com/troodinc/trood-ontop-spec) | The schema — source of truth for the ontology, DSL grammar, invariants, versioning |
| [`trood-ontop-validator`](https://github.com/troodinc/trood-ontop-validator) | Reference CLI validator (Go) — deterministic, exit-code-stable, CI-friendly |
| [`trood-ontop-interface`](https://github.com/troodinc/trood-ontop-interface) | Archived — AI advisory layer now handled natively by implementations |
| `trood-ontop` (this repo) | Standard documentation and governance |

## Reference Implementation

Product Engine by Trood stores project topologies in Ontop Core format. It grounds topology nodes in Trood Tree technology IDs and exposes a GPT advisor with topology context — demonstrating what AI-assisted, spec-grounded tooling looks like in practice.

## Core Principles

**Spec-driven.** Architecture is defined before enforcement. The schema in `trood-ontop-spec` is the authority; runtimes conform to it, they do not shape it.

**Deterministic validation.** The validator produces the same result for the same input, always. Validation does not depend on prompts, model versions, or ambient context.

**AI is advisory.** AI may scaffold, explain, draft, and suggest. Humans approve structural change. Undefined structure is invalid structure — AI cannot expand the ontology unilaterally.

**Cross-language.** The canonical format is JSON-based. Multiple runtimes may implement validation; all must conform to the same spec and pass the same conformance corpus.

## Human and AI Collaboration Model

Ontop Core explicitly names two roles:

### Beans (Humans)

- Define the ontology
- Approve schema evolution
- Review DSL changes
- Guard invariants

### Lobsters (AI Agents)

- Scaffold runtime code
- Draft rule packs
- Generate documentation
- Suggest ontology extensions
- Provide impact analysis

AI contributions must include an ontology impact statement. Beans retain final authority over structural change.

## What This Repository Contains

This repository is the coordination hub of the Ontop Core ecosystem. It contains:

- Vision and philosophy
- Cross-repo governance (GOVERNANCE.md)
- Contribution standards (CONTRIBUTING.md)
- Stable error model and exit code contract (ERROR_MODEL.md)
- Version compatibility matrix (COMPATIBILITY_MATRIX.md)
- Conformance corpus structure (conformance/README.md)
- Spec artifact definitions (SPEC_ARTIFACTS.md)

It does not contain runtime code.

## Status

v0.2 — active. The schema is stable for the Product Engine use case. The Go validator is the reference implementation. Governance is in effect.

## Governance

Ontology changes require a formal proposal, impact analysis, version bump, and Bean approval. Runtime repositories may not alter ontology definitions.

See GOVERNANCE.md for decision classes, PR requirements, and escalation rules.

## Contributing

1. Read CONTRIBUTING.md
2. Review governance levels in GOVERNANCE.md
3. Choose a runtime repo or propose a spec change
4. Include an Ontology Impact Statement with any Class A or B PR

We welcome rule packs, runtime improvements, spec clarifications, and AI governance refinements.
