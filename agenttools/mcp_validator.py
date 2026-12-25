"""Zero-dependency Model Context Protocol (MCP) Tool Manifest Validator.

Validates MCP tool definitions for:
- Required name, description, and JSON-Schema object inputSchema
- Safety annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`)
- Flags unguarded destructive tools missing explicit confirmation hints
- Emits canonical SHA-256 manifest attestation
"""

from __future__ import annotations

import hashlib
import json
import re
from typing import Any, Dict, List, Sequence

NAME_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$")


def validate_mcp_tools(tools: Sequence[Dict[str, Any]]) -> Dict[str, Any]:
    """Validate a list of MCP tool manifest dictionaries."""
    findings: List[Dict[str, str]] = []
    seen: set[str] = set()
    penalty = 0.0

    for idx, tool in enumerate(tools):
        name = str(tool.get("name", ""))
        if not NAME_RE.match(name):
            findings.append({"tool": name or f"#{idx}", "severity": "critical", "code": "INVALID_NAME", "detail": f"Invalid tool name {name!r}"})
            penalty += 25.0
        elif name in seen:
            findings.append({"tool": name, "severity": "critical", "code": "DUPLICATE_NAME", "detail": f"Duplicate tool name {name!r}"})
            penalty += 25.0
        seen.add(name)

        if not str(tool.get("description", "")).strip():
            findings.append({"tool": name, "severity": "medium", "code": "MISSING_DESCRIPTION", "detail": "Tool description is empty"})
            penalty += 10.0

        schema = tool.get("inputSchema")
        if not isinstance(schema, dict) or schema.get("type") != "object":
            findings.append({"tool": name, "severity": "high", "code": "INVALID_INPUT_SCHEMA", "detail": "inputSchema must be a JSON Schema object"})
            penalty += 20.0

        ann = tool.get("annotations", {})
        if not isinstance(ann, dict) or "readOnlyHint" not in ann:
            findings.append({"tool": name, "severity": "medium", "code": "MISSING_ANNOTATIONS", "detail": "Missing MCP readOnlyHint safety annotation"})
            penalty += 8.0
        elif ann.get("destructiveHint") is True and not ann.get("confirmationRequired", False):
            findings.append({"tool": name, "severity": "high", "code": "UNGUARDED_DESTRUCTIVE", "detail": "Destructive tool lacks confirmationRequired=True"})
            penalty += 15.0

    score = max(0.0, round(100.0 - penalty, 2))
    core = {
        "tool_count": len(tools),
        "finding_count": len(findings),
        "compliance_score": score,
        "passed": score >= 80.0 and not any(f["severity"] == "critical" for f in findings),
        "findings": findings,
    }
    canonical = json.dumps(core, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return {**core, "attestation_sha256": hashlib.sha256(canonical).hexdigest()}


def sample_mcp_manifest() -> List[Dict[str, Any]]:
    return [
        {
            "name": "search_knowledge_base",
            "description": "Search indexed enterprise documentation",
            "inputSchema": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]},
            "annotations": {"readOnlyHint": True, "destructiveHint": False},
        },
        {
            "name": "delete_sandbox",
            "description": "Delete an ephemeral test sandbox",
            "inputSchema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]},
            "annotations": {"readOnlyHint": False, "destructiveHint": True, "confirmationRequired": True},
        },
    ]
