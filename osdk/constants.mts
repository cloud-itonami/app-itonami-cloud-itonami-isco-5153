export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5153" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-515-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.buildingcaretakingisco5153" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5153" as const;
export const ONTOLOGY_DISPLAY_NAME = "Building Caretaker Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent building caretaker practice where a building-inspection robot performs common-area monitoring and maintenance-support tasks under a governor-gated actor, with the" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/building-caretaking-isco-5153-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaretakerPractice": "practiceId",
  "InspectionRobot": "robotId",
  "CaretakerGovernor": "governorId",
  "MaintenanceRecord": "recordId",
  "SafetyLog": "logEntryId",
  "TenantServiceAgreement": "agreementId"
} as const;
export const ACTION_BINDINGS = {
  "propose-robot-maintenance": {
    "objectType": "MaintenanceRecord",
    "primaryKey": "recordId"
  },
  "governor-review-action": {
    "objectType": "CaretakerGovernor",
    "primaryKey": "governorId"
  },
  "log-safety-incident": {
    "objectType": "SafetyLog",
    "primaryKey": "logEntryId"
  },
  "activate-service-agreement": {
    "objectType": "TenantServiceAgreement",
    "primaryKey": "agreementId"
  },
  "calibrate-inspection-robot": {
    "objectType": "InspectionRobot",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
