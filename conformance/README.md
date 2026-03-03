# Golden Conformance Corpus (Structure)

This directory defines the **golden conformance corpus** used to prove deterministic parity across runtimes.

The conformance corpus is authoritative for cross-runtime parity and defines the minimum viable ontology contract for Phase 1.

Phase 1: the corpus is the contract between:
- canonical schemas (in **trood-ontop-spec**), and
- runtime behavior (Go validator + TS interface).

## Directory Layout

- `cases/` test cases (each case is an isolated fixture)
- `cases/<case-id>/graph.json` canonical dependency graph input
- `cases/<case-id>/rules.json` canonical JSON rule document
- `cases/<case-id>/expected.json` expected structured output (stable error codes + exit code)

## Expected Output Contract (`expected.json`)

`expected.json` must contain:
- `exitCode` (number)
- `errors` (array of error objects)

Error objects must follow `ERROR_MODEL.md`.

## Naming Conventions

- `<case-id>` is lowercase kebab-case.
- Cases should be minimal: one intent per case.

## Minimal Example Case

`cases/minimal-violation/` is normative and is the seed for v0.1.

`trood-ontop-spec` must publish JSON Schemas that validate the current `graph.json` and `rules.json` shapes in this case.
