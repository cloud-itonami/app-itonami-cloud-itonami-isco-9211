export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cropfarmlabourgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crop Farm Labour Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governance ontology for ISCO-08 9211 crop farm labourers, modelling field work sessions, safety invariants, equipment approvals, and the langgraph state-machine pipeline from intake through human-appr" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crop-farm-labour-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CropFarmLabourer": "entityId",
  "FieldWorkSession": "entityId",
  "CropField": "entityId",
  "EquipmentApproval": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-labourer": {
    "objectType": "CropFarmLabourer",
    "primaryKey": "entityId"
  },
  "initiate-work-session": {
    "objectType": "FieldWorkSession",
    "primaryKey": "entityId"
  },
  "approve-heavy-equipment-proximity": {
    "objectType": "EquipmentApproval",
    "primaryKey": "entityId"
  },
  "approve-water-source-treatment": {
    "objectType": "EquipmentApproval",
    "primaryKey": "entityId"
  },
  "commit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "hold-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
