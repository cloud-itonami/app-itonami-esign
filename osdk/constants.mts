export const REPO_FULL_NAME = "cloud-itonami/app-itonami-esign" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-esign-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.etzhayyimesign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEsign" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim E-Sign Ontology" as const;
export const ONTOLOGY_SUMMARY = "DID-bound, MST-recorded, L2-anchored document signing ontology for the religious-corp substrate, modeling signing envelopes, signatures, and on-chain anchoring events." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/etzhayyim-esign-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SigningEnvelope": "entityId",
  "SignatureRecord": "entityId",
  "AnchoredEvent": "entityId",
  "SigningRequest": "entityId",
  "DeclineRecord": "entityId",
  "CompletedEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-signing-envelope": {
    "objectType": "SigningEnvelope",
    "primaryKey": "entityId"
  },
  "record-signature": {
    "objectType": "SignatureRecord",
    "primaryKey": "entityId"
  },
  "anchor-completed-event": {
    "objectType": "AnchoredEvent",
    "primaryKey": "entityId"
  },
  "issue-decline": {
    "objectType": "DeclineRecord",
    "primaryKey": "entityId"
  },
  "approve-signing-request": {
    "objectType": "SigningRequest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
