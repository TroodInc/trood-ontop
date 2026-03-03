# Stable Error Model & Exit Codes

This document defines the stable error model shared by **trood-ontop-validator** and **trood-ontop-interface**.

Goal: deterministic, machine-consumable errors with stable codes across runtimes.

## Error Object (Canonical JSON)

All runtimes must be able to emit errors in the following canonical shape (fields are normative unless marked optional):

- `code` (string)
- `message` (string)
- `severity` (string; one of `error`, `warning`)
- `location` (object; optional)
- `details` (object; optional)

### `location` (optional)

A location points into either the graph, the rules, or the ontology.

- `kind` (string; one of `graph`, `rule`, `ontology`)
- `pointer` (string; JSON Pointer)
- `hint` (string; optional)

## Code Namespacing

Codes are stable identifiers.

Conventions:
- Use uppercase with underscores.
- Prefix by domain.

Domains:
- `GRAPH_...` graph schema / graph semantics issues
- `RULE_...` rule schema / rule semantics issues
- `ONTOLOGY_...` ontology reference / ontology validation issues
- `ENGINE_...` runtime engine internal deterministic errors

## Minimum Stable Code Set (Phase 1)

### Graph ingestion
- `GRAPH_SCHEMA_INVALID`
- `GRAPH_VERSION_UNSUPPORTED`

### Rule ingestion
- `RULE_SCHEMA_INVALID`
- `RULE_VERSION_UNSUPPORTED`

### Ontology reference
- `ONTOLOGY_REFERENCE_UNKNOWN`

### Evaluation
- `RULE_VIOLATION`

### Engine
- `ENGINE_INTERNAL`

## CLI Exit Codes (Phase 1)

Exit codes are shared across runtimes to enable CI usage.

- `0` Success (no violations, no fatal errors)
- `1` Violations found (deterministic rule violations exist)
- `2` Invalid input (graph or rules fail schema validation)
- `3` Unsupported version (spec/rules/graph version unsupported)
- `4` Internal error (bug or invariant breach in runtime)

## Relationship Between Exit Code and Error Objects

- Exit code indicates the highest-severity class of outcome.
- Error objects provide structured detail and stable codes.

Mapping (normative):
- Exit `1` must include at least one `RULE_VIOLATION` error.
- Exit `2` must include `GRAPH_SCHEMA_INVALID` and/or `RULE_SCHEMA_INVALID`.
- Exit `3` must include `GRAPH_VERSION_UNSUPPORTED` and/or `RULE_VERSION_UNSUPPORTED`.
- Exit `4` must include `ENGINE_INTERNAL`.

## Compatibility Notes

Any change to:
- the stable code set,
- the exit code mapping,
- or the error object shape

is a Class B decision (see `GOVERNANCE.md`).
