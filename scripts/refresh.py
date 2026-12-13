"""Refresh reviewed aggregate extracts from pinned, local Git checkouts."""

import csv
import io
import json
import statistics
import subprocess
from pathlib import Path

out = Path("public/data")
out.mkdir(exist_ok=True)
pins = {
    "agent-eval-lab": "172b8db",
    "lakehouse-cost-audit": "890042b",
    "numerai-unity-eda": "579c7a3",
    "franchise-loan-stats": "452887b",
    "temporal-ml-lab": "d3f6a23",
    "pipelinebench": "2d56f8d",
    "agentic-data-engineer": "f66e70e",
    "lakehouse-reliability-lab": "6c8f1ff",
}


def read(repo, path):
    return subprocess.check_output(
        ["git", "-C", "../" + repo, "show", pins[repo] + ":" + path]
    )


def save(name, obj):
    (out / (name + ".json")).write_text(
        json.dumps(obj, indent=2, allow_nan=False) + "\n"
    )


save("sources", pins)
fls = "franchise-loan-stats"
Path("public/search.png").write_bytes(read(fls, "docs/home.png"))
stream = io.StringIO(read(fls, "data/published/brands.csv").decode())
table = list(csv.DictReader(stream))
n = "seasoned_fy2012_2021_disbursed_loans"
save(
    "brands",
    [
        {
            "name": r["brand"],
            "slug": r["slug"],
            "n": int(r[n]),
            "rate": r["seasoned_charge_off_rate_pct"],
            "low": r["rate_ci95_low_pct"],
            "high": r["rate_ci95_high_pct"],
            "asof": r["data_as_of"],
        }
        for r in sorted(table, key=lambda row: int(row[n]), reverse=True)[:15]
    ],
)
rows = json.loads(read("temporal-ml-lab", "results.json"))
save(
    "cohorts",
    [
        {
            key: r[key]
            for key in ("year", "model", "n", "predicted", "observed", "brier")
        }
        for r in rows
        if r["experiment"] in (3, 4)
    ],
)
pilot = json.loads(read("pipelinebench", "leaderboard/pilot.json"))
assert len(pilot) == 24 and all(
    r["passed"] and r["visible"] and r["retries"] == 0 for r in pilot
)
save(
    "pilot",
    [
        {
            k: r[k]
            for k in (
                "agent",
                "task",
                "category",
                "passed",
                "visible",
                "elapsed_seconds",
            )
        }
        for r in pilot
    ],
)
demo = json.loads(read("agentic-data-engineer", "reports/demo.json"))
assert demo["provider"] == "rules"
traces = [r for r in demo["trials"] if r["mode"] == "retry"]
assert len(traces) == 6 and all(
    not r["baseline_pass"]
    and r["checks"][0]["passed"]
    and r["status"] == "review required"
    for r in traces
)
save(
    "traces",
    [
        {
            "task": r["task"],
            "category": r["category"],
            "reason": r["reason"],
            "seconds": r["checks"][0]["seconds"],
        }
        for r in traces
    ],
)
lab = "lakehouse-reliability-lab"
drills = json.loads(read(lab, "reports/drills.json"))["drills"]
save(
    "drills",
    [
        {
            "scenario": d["scenario"],
            "preserved": d["previous_preserved"],
            "active": d["metrics"]["active"],
        }
        for d in drills
    ],
)
trials = json.loads(read(lab, "reports/benchmark.json"))["trials"]
save(
    "performance",
    [
        {
            "rows": count,
            "mode": mode,
            "seconds": statistics.median(
                t["seconds"] for t in trials if t["rows"] == count and t["mode"] == mode
            ),
        }
        for count, mode in sorted({(t["rows"], t["mode"]) for t in trials})
    ],
)

# Only the public synthetic aggregates are eligible for the website.
panel = json.loads(read("numerai-unity-eda", "demo/summary.json"))
if panel["source"] != "Synthetic control":
    raise ValueError("Only approved synthetic controls may be rendered")
save("unity", [
    {
        "split": split, "dates": panel[split]["dates"], "rows": panel[split]["rows"],
        **{k:panel[split]["metrics"][k]["mean"] for k in ("turnover","assets","missing","central")}
    }
    for split in ("train","validation")
])

audit = json.loads(read("lakehouse-cost-audit","reports/demo/audit.json"))
if audit["synthetic"] is not True or not audit["valid"]:
    raise ValueError("Only verified synthetic billing inputs may be rendered")
save("finops", [
    {k:row[k] for k in ("rule","run","evidence","disposition","low","high","currency","counterfactual","validation","rollback")}
    for row in audit["findings"]
])

demo=json.loads(read('lakehouse-reliability-lab','reports/observability.json'))
save('episodes',sorted(demo['episodes'],key=lambda e:e['scenario']!='balance-spike'))
research=json.loads(read('temporal-ml-lab','reports/regimes.json'))
assert research['source']=='Synthetic only'
save('regimes',[r for r in research['contrasts'] if r['contrast']=='fast_minus_slow'])
# Fixed amounts reconciled to the public performance_demo fixture.
save('workloads',dict(synthetic=True,inference=[400,440,420,800],sql=[200,210,220,230]))

# Publish only allowlisted fields from the synthetic example and its paired review.
review = read("agent-eval-lab", "examples/review.md").decode()
pairs = []
for line in review.splitlines():
    if not line.startswith("| ") or not line.endswith("pending |"):
        continue
    name, trial, before, after, change, _ = [v.strip() for v in line.strip("|").split("|")]
    assert trial == "1" and change.startswith("+")
    pairs.append(dict(name=name, before=before, after=after, delay=int(change)))
assert len({r["name"] for r in pairs}) == len(pairs) == 8
traces = [json.loads(line) for line in read("agent-eval-lab","examples/regression.jsonl").splitlines()]
for pair in pairs:
    cases = [t for t in traces if t["case"] == pair["name"]]
    assert len(cases) == 2 and len({t["context"] for t in cases}) == 1
    for t in cases:
        assert t["arm"] in ("baseline", "candidate")
        pair[t["arm"]] = [e["tool"] for e in t["events"]]
save("trajectory", sorted(pairs, key=lambda r: r["name"] != "partial-write"))
