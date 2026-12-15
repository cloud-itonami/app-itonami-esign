import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-esign under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSigningEnvelope = defineObject({
  apiName: "SigningEnvelope",
  displayName: "Signing Envelope",
  pluralDisplayName: "Signing Envelopes",
  description: "A document envelope submitted for DID-bound signing, carrying the canonical envelope record from the com.etzhayyim.esign.envelope lexicon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeCid: str(),
    documentHash: str(),
    submittedAt: ts(),
    status: str(),
    actorDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignatureRecord = defineObject({
  apiName: "SignatureRecord",
  displayName: "Signature Record",
  pluralDisplayName: "Signature Records",
  description: "A cryptographic signature bound to a DID, produced via the com.etzhayyim.esign.signEnvelope procedure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signatureValue: str(),
    signerDid: str(),
    signedAt: ts(),
    mstRootHash: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnchoredEvent = defineObject({
  apiName: "AnchoredEvent",
  displayName: "Anchored Event",
  pluralDisplayName: "Anchored Events",
  description: "An L2 on-chain anchoring event recorded via the com.etzhayyim.esign.anchoredEvent lexicon, delegating to anchor-cron.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anchorTxHash: str(),
    anchoredAt: ts(),
    chainId: int(),
    anchorStatus: str(),
    gasUsed: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSigningRequest = defineObject({
  apiName: "SigningRequest",
  displayName: "Signing Request",
  pluralDisplayName: "Signing Requests",
  description: "A procedure invocation record for the com.etzhayyim.esign.requestEnvelope lexicon, representing a request to initiate signing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterDid: str(),
    requestedAt: ts(),
    targetEnvelopeId: str(),
    urgencyLevel: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclineRecord = defineObject({
  apiName: "DeclineRecord",
  displayName: "Decline Record",
  pluralDisplayName: "Decline Records",
  description: "A record of a declined signing envelope via the com.etzhayyim.esign.declineEnvelope procedure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declinerDid: str(),
    declinedAt: ts(),
    declineReason: str(),
    targetEnvelopeId: str(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompletedEvent = defineObject({
  apiName: "CompletedEvent",
  displayName: "Completed Event",
  pluralDisplayName: "Completed Events",
  description: "A record of a fully completed signing lifecycle via the com.etzhayyim.esign.completedEvent lexicon, signaling readiness for anchoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    completedAt: ts(),
    finalEnvelopeId: str(),
    totalSignatures: int(),
    anchorReady: bool(),
    completionHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnvelopeHasSignature = defineLink({
  apiName: "envelopeHasSignature",
  one: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "signatures",
      displayName: "signatures",
      pluralDisplayName: "signatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSignatureRecord,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignatureAnchoredBy = defineLink({
  apiName: "signatureAnchoredBy",
  one: {
    object: objSignatureRecord,
    metadata: {
      apiName: "anchoredEvents",
      displayName: "anchoredEvents",
      pluralDisplayName: "anchoredEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnchoredEvent,
    metadata: {
      apiName: "signature",
      displayName: "signature",
      pluralDisplayName: "signature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequestTargetsEnvelope = defineLink({
  apiName: "requestTargetsEnvelope",
  one: {
    object: objSigningRequest,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclineTargetsEnvelope = defineLink({
  apiName: "declineTargetsEnvelope",
  one: {
    object: objDeclineRecord,
    metadata: {
      apiName: "declines",
      displayName: "declines",
      pluralDisplayName: "declines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "envelopeRef4",
      displayName: "envelopeRef4",
      pluralDisplayName: "envelopeRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompletionAnchorsEvent = defineLink({
  apiName: "completionAnchorsEvent",
  one: {
    object: objCompletedEvent,
    metadata: {
      apiName: "anchoredEvents",
      displayName: "anchoredEvents",
      pluralDisplayName: "anchoredEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnchoredEvent,
    metadata: {
      apiName: "completion",
      displayName: "completion",
      pluralDisplayName: "completion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitSigningEnvelope = defineCreateObjectAction({
  objectType: objSigningEnvelope,
  apiName: "submit-signing-envelope",
  displayName: "Submit Signing Envelope",
  description: "Creates a new signing envelope record and initiates the DID-bound signing workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeCid: reqStr(),
    documentHash: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSignature = defineCreateObjectAction({
  objectType: objSignatureRecord,
  apiName: "record-signature",
  displayName: "Record Signature",
  description: "Records a cryptographic signature against a signing envelope, validating the DID binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signatureValue: reqStr(),
    signerDid: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnchorCompletedEvent = defineCreateObjectAction({
  objectType: objAnchoredEvent,
  apiName: "anchor-completed-event",
  displayName: "Anchor Completed Event",
  description: "Delegates an L2 anchoring request to anchor-cron for a completed signing event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anchorTxHash: reqStr(),
    anchoredAt: reqTs(),
    chainId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDecline = defineCreateObjectAction({
  objectType: objDeclineRecord,
  apiName: "issue-decline",
  displayName: "Issue Decline",
  description: "Records a formal decline of a signing envelope via the declineEnvelope procedure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declinerDid: reqStr(),
    declinedAt: reqTs(),
    declineReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSigningRequest = defineCreateObjectAction({
  objectType: objSigningRequest,
  apiName: "approve-signing-request",
  displayName: "Approve Signing Request",
  description: "Approves a pending signing request, transitioning it to the processing state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterDid: reqStr(),
    requestedAt: reqTs(),
    targetEnvelopeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
