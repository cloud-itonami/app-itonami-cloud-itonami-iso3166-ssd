export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ssd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ssdpublicprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ssd" as const;
export const ONTOLOGY_DISPLAY_NAME = "South Sudan Public Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for South Sudan public-sector market-entry and procurement compliance under the Public Procurement and Disposal of Assets Act, 2018, covering TIN registration, local-registration gat" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ssd-public-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementAuthority": "entityId",
  "MarketEntryActor": "entityId",
  "TaxIdentificationRecord": "entityId",
  "ProcurementPhase": "entityId",
  "ExternalBeneficiaryRecord": "entityId",
  "StatuteProvision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-actor": {
    "objectType": "MarketEntryActor",
    "primaryKey": "entityId"
  },
  "validate-tin-registration": {
    "objectType": "TaxIdentificationRecord",
    "primaryKey": "entityId"
  },
  "initiate-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "enforce-local-registration-gate": {
    "objectType": "ExternalBeneficiaryRecord",
    "primaryKey": "entityId"
  },
  "audit-compliance-status": {
    "objectType": "MarketEntryActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
