# Spec Artifacts (Canonical)

This document defines the canonical artifacts produced by **trood-ontop-spec** and consumed by all runtimes.

Phase 1 goal: deterministic cross-runtime parity.

The golden conformance corpus is the executable specification for Phase 1.
In particular, `conformance/cases/minimal-violation/` is normative and is the seed for v0.1.

## Canonical Formats (Locked)

- Canonical rule format is **JSON**.
- Canonical rule validation is defined via **JSON Schema**.
- Validator input is a canonical **dependency graph JSON** representation.
- Static analysis of real codebases is out of scope for Phase 1; analyzers are adapter layers that emit the canonical graph.

## Artifact Set

`trood-ontop-spec` is the source of truth and must publish the following files.

### 1) `ontology.schema.json`

Purpose:
- Defines the ontology elements that rules may reference.

Consumers:
- Rule authors (validation)
- Validators (runtime checks)
- Interfaces (IDE / UX)

Notes:
- Ontology evolution is governed by Class A decisions (see `GOVERNANCE.md`).

### 2) `rules.schema.json`

Purpose:
- Defines the canonical JSON structure for rule documents.
- Validates that rules only reference allowed ontology concepts.

Consumers:
- Validators (rule ingestion)
- Interfaces (rule authoring UX)

Notes:
- JSON is the canonical rule source of truth.
- Human-friendly syntaxes may be layered later, but must compile to this JSON.

Conformance requirement:
- `rules.schema.json` must validate `conformance/cases/minimal-violation/rules.json` for the corresponding spec version.

### 3) `graph.schema.json`

Purpose:
- Defines the canonical JSON structure for the dependency graph consumed by validators.

Consumers:
- Validators (input validation)
- Analyzer adapters (output contract)
- Interfaces (inspection / visualization)

Notes:
- Analyzer adapters may be language-specific but must output graphs that validate against this schema.

Conformance requirement:
- `graph.schema.json` must validate `conformance/cases/minimal-violation/graph.json` for the corresponding spec version.

## Versioning & Identity

- The spec repository version is authoritative.
- Runtimes must pin to a specific spec version range (see `COMPATIBILITY_MATRIX.md`).

Minimum required metadata for artifacts:
- A spec version identifier (string) embedded in the published artifacts or released alongside them.

## Determinism Requirements

- Artifact semantics must be testable via the golden conformance corpus.
- Runtimes must not introduce interpretation drift beyond what the spec permits.
