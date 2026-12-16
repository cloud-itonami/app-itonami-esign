export const REPO_FULL_NAME = "cloud-itonami/app-itonami-esign" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-esign-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.etzhayyimesign" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEsign" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim E-Sign Ontology" as const;
export const ONTOLOGY_SUMMARY = "DID-bound, MST-recorded, L2-anchored document signing ontology for the religious-corp substrate, governing signing envelopes, signatures, and anchored events." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "etzhayyimEsignToRepositoryAnchor",
    "fromObject": "SigningEnvelope",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "etzhayyimEsignToCanonicalParent",
    "fromObject": "SigningEnvelope",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/etzhayyim-esign-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SigningEnvelope": "envelopeId",
  "SigningRequest": "requestId",
  "SignatureRecord": "signatureId",
  "DeclineRecord": "declineId",
  "AnchoredEvent": "anchorId",
  "CompletedEvent": "completedEventId"
} as const;
export const ACTION_BINDINGS = {
  "submit-signing-envelope": {
    "objectType": "SigningEnvelope",
    "primaryKey": "envelopeId"
  },
  "approve-signing-request": {
    "objectType": "SigningRequest",
    "primaryKey": "requestId"
  },
  "record-signature": {
    "objectType": "SignatureRecord",
    "primaryKey": "signatureId"
  },
  "issue-decline": {
    "objectType": "DeclineRecord",
    "primaryKey": "declineId"
  },
  "anchor-completed-event": {
    "objectType": "AnchoredEvent",
    "primaryKey": "anchorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
