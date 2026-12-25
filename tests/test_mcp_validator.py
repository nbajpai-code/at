"""Tests for MCP tool manifest validator."""

from __future__ import annotations

from agenttools.mcp_validator import sample_mcp_manifest, validate_mcp_tools


def test_clean_mcp_manifest_passes() -> None:
    report = validate_mcp_tools(sample_mcp_manifest())
    assert report["passed"] is True
    assert report["compliance_score"] == 100.0
    assert len(report["attestation_sha256"]) == 64


def test_invalid_and_unguarded_tools_flagged() -> None:
    bad = [
        {"name": "bad name!", "description": "", "inputSchema": {}},
        {
            "name": "drop_db",
            "description": "Drops database",
            "inputSchema": {"type": "object"},
            "annotations": {"readOnlyHint": False, "destructiveHint": True},
        },
    ]
    report = validate_mcp_tools(bad)
    assert report["passed"] is False
    codes = {f["code"] for f in report["findings"]}
    assert {"INVALID_NAME", "INVALID_INPUT_SCHEMA", "UNGUARDED_DESTRUCTIVE"}.issubset(codes)
