export const gh = "https://github.com/joakimarvidsson";
export const kaggle = "https://www.kaggle.com/joebeachcapital";
export const linkedin = "https://www.linkedin.com/in/joakim-arvidsson-7a2ab8";
export const projects = [
  [
    "pipelinebench",
    "PipelineBench",
    "Agent evaluation",
    "Can a coding agent repair a pipeline when the next batch looks different?",
    "/research/#benchmark",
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
    "repo-radar",
    "repo-radar",
    "Developer tools",
    "Find duplicate repositories and prepare a ranked handoff for a coding agent.",
    gh + "/repo-radar/blob/main/examples/agent_handoff.md",
  ],
  [
    "aws-ndis-data-pipeline",
    "AWS NDIS Pipeline",
    "Reference implementation",
    "Validate public aggregates locally and inspect Terraform and Spark examples.",
    gh + "/aws-ndis-data-pipeline#readme",
  ],
];
export const articles = [
  [
    "Research",
    "When better models make worse decisions",
    "How a tree beat an average in five years and still forecast more than twice the observed rate.",
    gh + "/temporal-ml-lab/blob/main/research.md",
  ],
  [
    "Engineering",
    "Designing data pipelines that survive failure",
    "A one-cent discrepancy, an interrupted write and the boundary between a file and a publication.",
    gh + "/lakehouse-reliability-lab/blob/main/docs/reliability.md",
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
