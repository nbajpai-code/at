"""Tests for Agent Workflow DAG planner and token-budget guard."""

from __future__ import annotations

import pytest

from agenttools.workflow_dag import AgentStep, plan_workflow_dag, sample_agent_dag


def test_dag_plan_order_and_budget() -> None:
    plan = plan_workflow_dag(sample_agent_dag(), token_budget=20_000)
    assert plan["execution_order"] == ["retrieve", "plan", "verify"]
    assert plan["within_budget"] is True
    assert len(plan["attestation_sha256"]) == 64

    over = plan_workflow_dag(sample_agent_dag(), token_budget=5_000)
    assert over["within_budget"] is False


def test_dag_cycle_raises() -> None:
    with pytest.raises(ValueError):
        plan_workflow_dag([AgentStep("a", "t", 100, ("b",)), AgentStep("b", "t", 100, ("a",))])
