# Demo (Showcase)

This folder contains a minimal end-to-end showcase:

- Generates a **canonical** `graph.json` topology for the current workspace.
- Runs the validator via the `ontop` interface against a demo ruleset.
- Produces deterministic, canonical JSON output (`exitCode` + `errors`).

## Prerequisites

- Node.js installed (to run the interface CLI)
- Go installed (only needed if `ontop-validator` is not already on your `PATH`; the interface will build it from source)

## Run

From the `trood-ontop` repo root:

```bash
chmod +x demo/run.sh
./demo/run.sh
```

Expected:

- Exit code `1`
- JSON on stdout containing at least one `RULE_VIOLATION`

## Demo rules

- `rules.forbid-interface-validator.json`

This rule forbids the dependency:

- `repo.trood-ontop-interface` -> `repo.trood-ontop-validator`

which is present in the generated topology.
