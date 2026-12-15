export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kuruma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kuruma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurumavehiclecontentops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuruma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kuruma Vehicle Content Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Japanese automotive vehicle models, keyword-driven content generation pipelines, and KPI tracking for the Itonami Kuruma platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kuruma-vehicle-content-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleModel": "entityId",
  "KeywordMapEntry": "entityId",
  "ContentArticle": "entityId",
  "KpiWeeklyRecord": "entityId",
  "SourceFeed": "entityId",
  "ExecutionTask": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seed-vehicle-model": {
    "objectType": "VehicleModel",
    "primaryKey": "entityId"
  },
  "generate-keyword-cluster": {
    "objectType": "KeywordMapEntry",
    "primaryKey": "entityId"
  },
  "publish-content-article": {
    "objectType": "ContentArticle",
    "primaryKey": "entityId"
  },
  "capture-weekly-kpi": {
    "objectType": "KpiWeeklyRecord",
    "primaryKey": "entityId"
  },
  "verify-source-feed": {
    "objectType": "SourceFeed",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
