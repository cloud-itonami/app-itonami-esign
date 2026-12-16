<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-esign — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-esign-v1`
- **Display Name**: Etzhayyim E-Sign Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `etzhayyimEsignToRepositoryAnchor` -> `gov.RepositoryAnchor`, `etzhayyimEsignToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SigningEnvelope` (PK: `envelopeId`) — A DID-bound document envelope submitted for multi-party signing under the etzhayyim-esign substrate.
- `SigningRequest` (PK: `requestId`) — A request for a specific party to sign a signing envelope, issued via the requestEnvelope procedure.
- `SignatureRecord` (PK: `signatureId`) — A cryptographic signature record bound to a signing envelope and a specific signer.
- `DeclineRecord` (PK: `declineId`) — A record of a declined signing request, issued via the declineEnvelope procedure.
- `AnchoredEvent` (PK: `anchorId`) — An L2-anchored event recording a completed signing lifecycle, per the anchoredEvent lexicon.
- `CompletedEvent` (PK: `completedEventId`) — A completed signing event recording the final state of a signing envelope lifecycle.
