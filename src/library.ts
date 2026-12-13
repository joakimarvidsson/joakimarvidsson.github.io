export const gh = "https://github.com/joakimarvidsson";
export const kaggle = "https://www.kaggle.com/joebeachcapital";
export const linkedin = "https://www.linkedin.com/in/joakim-arvidsson-7a2ab8";
export const projects: [string, string, string, string, string][] = [
  [
    "pipelinebench",
    "PipelineBench",
    "Agent evaluation",
    "Can a coding agent repair a pipeline when the next batch looks different?",
    "/research/#benchmark",
  ],
  [
    "lakehouse-cost-audit",
    "Lakehouse Cost Audit",
    "FinOps",
    "Reconcile Databricks usage and test how overlapping recommendations affect modeled savings.",
    "/research/#finops",
  ],
  [
    "franchise-loan-stats",
    "Franchise Loan Stats",
    "Data product",
    "Trace historical SBA outcomes across changing franchise identifiers and approval years.",
    "/products/#franchise",
  ],
  [
    "temporal-ml-lab",
    "Temporal ML Lab",
    "Applied ML",
    "Measure the effect of training windows, calibration and shared exposures in six reproducible studies.",
    "/research/#cohorts",
  ],
  [
    "lakehouse-reliability-lab",
    "Lakehouse Reliability Lab",
    "Data engineering",
    "Replay twelve failure scenarios on a local ledger and inspect the evidence behind each publication.",
    "/research/#recovery",
  ],
  [
    "agentic-data-engineer",
    "Agentic Data Engineer",
    "Repair tooling",
    "Inspect a proposed change and its validation trace before deciding whether to apply the patch.",
    "/research/#trace",
  ],
  [
    "numerai-unity-eda",
    "Numerai Unity EDA",
    "Quantitative research",
    "Use a synthetic panel to see why unchanged bins can hide shifts in coverage and missing data.",
    "/research/#unity",
  ],
  [
    "agent-eval-lab",
    "Agent Eval Lab",
    "Release engineering",
    "Inspect matched tool sequences and catch individual regressions hidden by a flat pass rate.",
    "/lab/#trajectory",
  ],
  [
    "repo-radar",
    "repo-radar",
    "Developer tools",
    "Find duplicate repositories and prepare a ranked handoff for a coding agent.",
    gh + "/repo-radar/blob/main/examples/agent_handoff.md",
  ],
];
export const articles: [string, string, string, string][] = [
  [
    "Engineering",
    "Two repairs got better. Two broke. The pass rate stayed flat.",
    "Trace a synthetic release that passed six checks out of eight and still failed its deployment gate.",
    "/writing/agent-review/",
  ],
  [
    "FinOps",
    "When does a lower bill count as savings?",
    "A synthetic ledger shows why a cost comparison needs workload and service-level evidence.",
    gh + "/lakehouse-cost-audit/blob/main/docs/architecture.md",
  ],
  [
    "AI evaluation",
    "One overwritten label in 36 repair sessions",
    "What a single revision fixed and why a tie leaves the average effect of retries uncertain.",
    gh + "/pipelinebench/blob/39f5958/docs/incident-pilot.md",
  ],
  [
    "Evaluation",
    "Can AI coding agents reliably repair data pipelines?",
    "Two coding tools solved the same twelve tasks. Why the result leaves a question about generalization.",
    gh + "/pipelinebench/blob/main/docs/pilot.md",
  ],
  [
    "Research",
    "When better models make worse decisions",
    "How a tree beat an average in five years and still forecast more than twice the observed rate in 2018.",
    gh + "/temporal-ml-lab/blob/main/research.md",
  ],
  [
    "Engineering",
    "Designing data pipelines that survive failure",
    "A one-cent discrepancy, an interrupted write and the boundary between a file and a publication.",
    gh + "/lakehouse-reliability-lab/blob/main/docs/reliability.md",
  ],
  [
    "Research",
    "Can stable bins mask a changing panel?",
    "Turnover, missing values and calendar boundaries in an explicitly simulated example.",
    gh + "/numerai-unity-eda/blob/main/demo/report.md",
  ],
  [
    "Case study",
    "How one brand can have several loan histories",
    "The practical cost of joining decades of loan records across changing franchise codes.",
    gh + "/franchise-loan-stats/blob/main/docs/engineering.md",
  ],
  [
    "Methods",
    "What happens after an agent submits a fix?",
    "How to keep evaluation examples out of an agent’s starter workspace and interpret public results.",
    gh + "/pipelinebench/blob/main/docs/architecture.md",
  ],
];
