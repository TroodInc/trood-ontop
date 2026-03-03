# Version Compatibility Matrix

This repository publishes the compatibility policy for the trood-ontop ecosystem.

The spec repository (**trood-ontop-spec**) is the source of truth.

## Policy

- Runtimes must declare which spec versions they support.
- Deterministic parity is enforced through the golden conformance corpus.
- Breaking spec changes require a spec version bump and corresponding runtime updates.

## Matrix (Populate as Releases Happen)

| Spec (trood-ontop-spec) | Go Runtime (trood-ontop-validator) | TS Runtime (trood-ontop-interface) | Notes |
|---|---|---|---|
| v0.1.x | TBD | TBD | Initial JSON schemas + graph model + minimal rule evaluation |

## Required Runtime Declarations

Each runtime repo must document:
- Supported spec version range
- Supported `graph.schema.json` version
- Supported `rules.schema.json` version

## Conformance Gate

A runtime version is considered compatible with a spec version only if:
- it passes the conformance corpus for that spec version, and
- it emits stable error codes and exit codes per `ERROR_MODEL.md`.
