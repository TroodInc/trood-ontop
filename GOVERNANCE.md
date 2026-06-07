# Ontop Core Governance

Ontop Core is an open standard for software topology. Anyone may implement it.
Product Engine by Trood is the reference commercial implementation.

This document defines how the standard evolves — who may propose changes,
how AI assists without replacing human judgment, and how implementations
signal compatibility.

---

# Governance

This repository is the coordination hub for the trood-ontop ecosystem.

## Roles

### Beans (Humans)

Beans are the decision authority.

Responsibilities:
- Approve ontology and schema evolution
- Approve changes to canonical formats and invariants
- Approve the stable error model and exit code contract

### Lobsters (AI Agents)

Lobsters are execution and drafting capacity.

Responsibilities:
- Draft changes as PRs
- Propose spec extensions with impact analysis
- Produce documentation and test corpus additions

All Lobster-authored PRs must include an Ontology Impact Statement.

## Decision Classes

Decisions are classified to keep the ecosystem deterministic and cross-runtime consistent.

### Class A — Canonical Authority (Spec)

Changes that alter the canonical meaning or allowed structure.

Includes:
- Any change to the JSON Schemas in `trood-ontop-spec`
- Canonical artifact set and their semantics
- Versioning rules and compatibility policy
- Canonical graph model (`graph.schema.json`)
- Canonical rules DSL model (`rules.schema.json`)
- Ontology model (`ontology.schema.json`)

Required for approval:
- At least 1 Bean approval
- Impact analysis
- Version bump in `trood-ontop-spec`

### Class B — Deterministic Runtime Behavior

Changes that affect how a runtime interprets the canonical artifacts.

Includes:
- Validator execution semantics and rule evaluation determinism
- Error mapping to stable error codes
- CLI exit code behavior
- Conformance harness behavior

Required for approval:
- At least 1 Bean approval
- Conformance corpus pass for the affected runtime(s)

### Class C — Conformance Corpus

Changes to the golden test corpus.

Includes:
- Adding new fixtures
- Adding new test cases
- Tightening expected outputs

Required for approval:
- At least 1 reviewer (Bean preferred)
- If it changes expectations, include rationale and runtime impact notes

### Class D — Docs / Process / Tooling

Changes that do not change canonical semantics.

Includes:
- Documentation
- Templates
- Contribution process
- CI configuration (in this coordination repo)

Required for approval:
- Maintainer review

## Locked Architectural Decisions (Phase 1)

Phase 1 is optimized for deterministic cross-runtime parity.

Locked:
- DSL canonical form is JSON-based and defined via JSON Schema in `trood-ontop-spec`.
- No parser generators in Phase 1.
- Validator input is a canonical dependency graph JSON representation.
- Static analysis of real codebases is out of scope for Phase 1; analyzers are adapter layers that emit the canonical graph.

Additionally:
- The golden conformance corpus in this repository is authoritative for runtime parity.
- `conformance/cases/minimal-violation/` is normative and is the seed for v0.1.
- `trood-ontop-spec` must publish JSON Schemas that validate the `graph.json` and `rules.json` shapes in that case for the corresponding spec version.

## PR Requirements

### Ontology Impact Statement (Required for Class A/B and all Lobster PRs)

Include:
- What schema elements change (if any)
- Backward compatibility assessment
- Required version bumps
- Expected impact on existing rule packs and fixtures

### Determinism Statement (Required for Class B)

Include:
- Why the change is deterministic
- How conformance coverage proves it

## Escalation

If a change touches more than one decision class, it is reviewed under the strictest class involved.

## Where Canonical Artifacts Live

Canonical JSON Schemas live in `trood-ontop-spec`.

This repository publishes:
- The governance and contribution process
- The conformance corpus structure definition
- The stable error model and exit code contract definition
- The version compatibility matrix
