"""Command-line interface for agenttools (MCP validator & workflow DAG planner)."""

from __future__ import annotations

import argparse
import json
import sys
from typing import Sequence

from agenttools import __version__
from agenttools.mcp_validator import sample_mcp_manifest, validate_mcp_tools
from agenttools.workflow_dag import plan_workflow_dag, sample_agent_dag


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="agenttools-cli", description="Agentic AI MCP Validator & Workflow DAG CLI")
    parser.add_argument("--version", action="version", version=f"agenttools-cli {__version__}")
    sub = parser.add_subparsers(dest="command")
    sub.add_parser("validate-mcp", help="Validate sample MCP tool manifest")
    dag_p = sub.add_parser("plan-dag", help="Plan sample agent workflow DAG")
    dag_p.add_argument("--budget", type=int, default=32_000)

    args = parser.parse_args(argv)
    if args.command == "validate-mcp":
        result = validate_mcp_tools(sample_mcp_manifest())
    elif args.command == "plan-dag":
        result = plan_workflow_dag(sample_agent_dag(), token_budget=args.budget)
    else:
        parser.print_help()
        return 0
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
