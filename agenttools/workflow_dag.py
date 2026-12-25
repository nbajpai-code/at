"""Zero-dependency Agent Workflow DAG Planner & Token-Budget Guardrail Engine."""

from __future__ import annotations

import hashlib
import json
from dataclasses import asdict, dataclass
from typing import Any, Dict, List, Sequence, Tuple


@dataclass(frozen=True)
class AgentStep:
    step_id: str
    tool: str
    estimated_tokens: int
    deps: Tuple[str, ...] = ()


def plan_workflow_dag(
    steps: Sequence[AgentStep],
    token_budget: int = 32_000,
) -> Dict[str, Any]:
    """Topologically order an agent DAG, check cycles, and enforce token budgets."""
    if not steps or token_budget < 1:
        raise ValueError("steps must be non-empty and token_budget >= 1")
    by_id = {s.step_id: s for s in steps}
    in_deg = {s.step_id: 0 for s in steps}
    adj: Dict[str, List[str]] = {s.step_id: [] for s in steps}
    for s in steps:
        for d in s.deps:
            if d not in by_id:
                raise ValueError(f"Step {s.step_id!r} references unknown dependency {d!r}")
            adj[d].append(s.step_id)
            in_deg[s.step_id] += 1

    queue = [sid for sid, deg in in_deg.items() if deg == 0]
    order: List[str] = []
    while queue:
        u = queue.pop(0)
        order.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)
    if len(order) != len(steps):
        raise ValueError("Cycle detected in agent workflow DAG")

    total_tokens = sum(s.estimated_tokens for s in steps)
    within_budget = total_tokens <= token_budget
    core = {
        "execution_order": order,
        "step_count": len(order),
        "total_estimated_tokens": total_tokens,
        "token_budget": token_budget,
        "within_budget": within_budget,
        "steps": [asdict(by_id[sid]) for sid in order],
    }
    canonical = json.dumps(core, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return {**core, "attestation_sha256": hashlib.sha256(canonical).hexdigest()}


def sample_agent_dag() -> List[AgentStep]:
    return [
        AgentStep("retrieve", "search_knowledge_base", 3500),
        AgentStep("plan", "synthesize_plan", 4200, ("retrieve",)),
        AgentStep("verify", "policy_check", 1800, ("plan",)),
    ]
