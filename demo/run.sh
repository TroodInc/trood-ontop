#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKSPACE_DIR="$(cd "${ROOT_DIR}/.." && pwd)"

ONTOp_INTERFACE="${WORKSPACE_DIR}/trood-ontop-interface/bin/ontop.js"
RULES_JSON="${ROOT_DIR}/demo/rules.forbid-interface-validator.json"
GRAPH_JSON="${ROOT_DIR}/demo/graph.json"

node "${ONTOp_INTERFACE}" topology --workspace "${WORKSPACE_DIR}" --out "${GRAPH_JSON}"
node "${ONTOp_INTERFACE}" validate --graph "${GRAPH_JSON}" --rules "${RULES_JSON}"
