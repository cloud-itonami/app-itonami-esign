import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSigningEnvelope = defineObject({
  apiName: "SigningEnvelope",
  displayName: "Signing Envelope",
  pluralDisplayName: "Signing Envelopes",
  description: "A DID-bound document envelope submitted for multi-party signing under the etzhayyim-esign substrate.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    documentDigest: str(),
    originatorDid: str(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSigningRequest = defineObject({
  apiName: "SigningRequest",
  displayName: "Signing Request",
  pluralDisplayName: "Signing Requests",
  description: "A request for a specific party to sign a signing envelope, issued via the requestEnvelope procedure.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    targetDid: str(),
    deadline: ts(),
    status: str(),
    issuedAt: ts(),
    envelopeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignatureRecord = defineObject({
  apiName: "SignatureRecord",
  displayName: "Signature Record",
  pluralDisplayName: "Signature Records",
  description: "A cryptographic signature record bound to a signing envelope and a specific signer.",
  primaryKeyPropertyApiName: "signatureId",
  titlePropertyApiName: "signatureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signatureId: str(),
    signerDid: str(),
    signatureDigest: str(),
    signedAt: ts(),
    verified: bool(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclineRecord = defineObject({
  apiName: "DeclineRecord",
  displayName: "Decline Record",
  pluralDisplayName: "Decline Records",
  description: "A record of a declined signing request, issued via the declineEnvelope procedure.",
  primaryKeyPropertyApiName: "declineId",
  titlePropertyApiName: "declineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    declineId: str(),
    decliningDid: str(),
    reason: str(),
    declinedAt: ts(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnchoredEvent = defineObject({
  apiName: "AnchoredEvent",
  displayName: "Anchored Event",
  pluralDisplayName: "Anchored Events",
  description: "An L2-anchored event recording a completed signing lifecycle, per the anchoredEvent lexicon.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    mstRoot: str(),
    ipfsCid: str(),
    anchoredAt: ts(),
    anchorConfirmed: bool(),
    completedEventId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompletedEvent = defineObject({
  apiName: "CompletedEvent",
  displayName: "Completed Event",
  pluralDisplayName: "Completed Events",
  description: "A completed signing event recording the final state of a signing envelope lifecycle.",
  primaryKeyPropertyApiName: "completedEventId",
  titlePropertyApiName: "completedEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    completedEventId: str(),
    totalSignatures: int(),
    requiredSignatures: int(),
    completedAt: ts(),
    fullySigned: bool(),
    envelopeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnvelopeContainsRequest = defineLink({
  apiName: "envelopeContainsRequest",
  one: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigningRequest,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkRequestYieldsSignature = defineLink({
  apiName: "requestYieldsSignature",
  one: {
    object: objSigningRequest,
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
      apiName: "request",
      displayName: "request",
      pluralDisplayName: "request",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkRequestYieldsDecline = defineLink({
  apiName: "requestYieldsDecline",
  one: {
    object: objSigningRequest,
    metadata: {
      apiName: "declines",
      displayName: "declines",
      pluralDisplayName: "declines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeclineRecord,
    metadata: {
      apiName: "request",
      displayName: "request",
      pluralDisplayName: "request",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkEnvelopeCompletesToEvent = defineLink({
  apiName: "envelopeCompletesToEvent",
  one: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "completedEvents",
      displayName: "completedEvents",
      pluralDisplayName: "completedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompletedEvent,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkCompletedEventAnchoredBy = defineLink({
  apiName: "completedEventAnchoredBy",
  one: {
    object: objCompletedEvent,
    metadata: {
      apiName: "anchors",
      displayName: "anchors",
      pluralDisplayName: "anchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnchoredEvent,
    metadata: {
      apiName: "completedEvent",
      displayName: "completedEvent",
      pluralDisplayName: "completedEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "completedEventId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "etzhayyimEsignToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimEsignGovernedRecords",
      displayName: "etzhayyimEsignGovernedRecords",
      pluralDisplayName: "etzhayyimEsignGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "etzhayyimEsignToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimEsignDomainItems",
      displayName: "etzhayyimEsignDomainItems",
      pluralDisplayName: "etzhayyimEsignDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSigningEnvelope,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitSigningEnvelope = defineCreateObjectAction({
  objectType: objSigningEnvelope,
  apiName: "submit-signing-envelope",
  displayName: "Submit Signing Envelope",
  description: "Creates a new signing envelope with a document digest and initiates the signing lifecycle.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    documentDigest: reqStr(),
    originatorDid: reqStr(),
    status: reqStr(),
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
  description: "Approves a pending signing request, transitioning it to an approved state.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    targetDid: reqStr(),
    deadline: reqTs(),
    status: reqStr(),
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
  description: "Records a cryptographic signature against a signing request and its parent envelope.",
  status: "active",
  parameterConfiguration: {
    signatureId: reqStr(),
    signerDid: reqStr(),
    signatureDigest: reqStr(),
    signedAt: reqTs(),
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
  description: "Issues a decline against a signing request with a documented reason.",
  status: "active",
  parameterConfiguration: {
    declineId: reqStr(),
    decliningDid: reqStr(),
    reason: reqStr(),
    declinedAt: reqTs(),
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
  description: "Anchors a completed signing event to L2 with MST root and IPFS CID.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    mstRoot: reqStr(),
    ipfsCid: reqStr(),
    anchoredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
