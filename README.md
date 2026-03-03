# trood-ontop

trood-ontop is a cross-language ontology enforcement ecosystem for software architecture.

It provides:
- A formal architecture ontology
- A rule DSL for structural constraints
- Deterministic validation engines (Go, TypeScript)
- AI-assisted explanation layer (advisory only)
- A governance model for human ↔ AI collaboration

Key docs in this repository:
- GOVERNANCE.md
- SPEC_ARTIFACTS.md
- ERROR_MODEL.md
- COMPATIBILITY_MATRIX.md
- conformance/README.md

This repository is the coordination hub of the trood-ontop ecosystem.

Core Repositories:

- trood-ontop-spec → https://github.com/troodinc/trood-ontop-spec
    Ontology schema
    DSL grammar
    Invariants
    Spec evolution rules
    Versioning
- trood-ontop-validator → https://github.com/troodinc/trood-ontop-validator
    Rule execution engine
    Static analysis adapters
    CLI
    Exit codes
    CI integration
- trood-ontop-interface → https://github.com/troodinc/trood-ontop-interface
    AI explanation commands
    Semantic query layer
    TS SDK
    IDE integration
    SaaS scaffolding
    Agent adapters

## 🌍 Ecosystem Structure

trood-ontop consists of three primary repositories:

### 1️⃣ Specification
**trood-ontop-spec**

- Canonical ontology definition
- Rule DSL grammar
- Invariants
- Versioning
- Governance of schema evolution

This is the source of truth.

### 2️⃣ Go Runtime
**trood-ontop-validator**

- Reference CLI implementation
- Deterministic validator engine
- Boundary enforcement
- Production-grade enforcement layer

Intended for infrastructure-heavy and backend systems.

### 3️⃣ TypeScript Runtime
**trood-ontop-interface**

- Node ecosystem integration
- Frontend / SaaS integration
- AI-native tooling support
- Semantic layer adapters

Intended for application-layer and agentic systems.

## 🎯 Vision

Modern AI systems fail in production because they operate on implicit structure.

trood-ontop introduces:

> An explicit ontology firewall for software systems.

- Every architectural rule must reference defined ontology elements.
- Every runtime must conform to the canonical schema.
- AI can assist — but never redefine structure.

## 🧬 Core Principles

### 1. Spec-Driven Development
Architecture is defined before enforcement.

### 2. Ontology as Boundary
Undefined structure is invalid structure.

### 3. Deterministic Enforcement
Validation does not depend on prompts.

### 4. AI is Advisory
AI may explain, draft, and suggest.
Humans approve structural change.

### 5. Cross-Language Consistency
Multiple runtimes.
Single ontology authority.

## 🦞 🫘 Human ↔ AI Collaboration Model

trood-ontop explicitly defines roles:

### Beans (Humans)

- Define ontology
- Approve schema evolution
- Review DSL changes
- Guard invariants

### Lobsters (AI Agents)

- Scaffold runtime code
- Draft rule packs
- Generate documentation
- Suggest ontology extensions
- Provide impact analysis

AI contributions must include an ontology impact statement.

## 📦 What This Repository Contains

This metarepo contains:

- Vision and philosophy
- Cross-repo governance
- Contribution standards
- AI collaboration rules
- Roadmap
- Ecosystem documentation

It does not contain runtime code.

## 🚀 Roadmap

### Phase 1

- Lock canonical formats (JSON rule DSL + dependency graph input)
- Define spec artifacts (JSON Schemas)
- Create golden conformance corpus structure
- Define stable error model + exit codes
- Publish governance model

### Phase 2

- Boundary enforcement engine
- Rule DSL execution
- AI explanation command

### Phase 3

- Semantic export layer
- Plugin rule packs
- Graph database integration (optional)

## 📜 Governance

Ontology changes require:

- Formal proposal
- Impact analysis
- Version bump
- Human approval

Runtime repos may not alter ontology definitions.

See:
- GOVERNANCE.md
- SPEC_ARTIFACTS.md
- ERROR_MODEL.md
- COMPATIBILITY_MATRIX.md
- conformance/README.md
- CONTRIBUTING.md

## 🧠 Why Not Just a Linter?

trood-ontop is not a linter.

It is:

- A structural ontology engine
- A semantic boundary enforcement layer
- A foundation for AI-safe architecture

## 🔐 Long-Term Direction

trood-ontop aims to become:

- A cross-language architectural standard
- A semantic layer for agentic systems
- A deterministic substrate beneath AI orchestration

## 🤝 Contributing

Start here:

- Read CONTRIBUTING.md
- Review governance levels
- Choose a runtime repo
- Propose safely

We welcome:

- Rule packs
- Runtime improvements
- Spec clarifications
- AI governance refinements

## ⚠️ Experimental Status

v0.x — rapid iteration phase.

- Schema may evolve.
- Governance is explicit.
- Architecture discipline is mandatory.
