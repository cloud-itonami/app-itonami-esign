import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace anchorCompletedEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorConfirmed: {
      displayName: 'AnchorConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    anchoredAt: {
      displayName: 'AnchoredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedEventId: {
      displayName: 'CompletedEventId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ipfsCid: {
      displayName: 'IpfsCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mstRoot: {
      displayName: 'MstRoot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Anchors a completed signing event to L2 with MST root and IPFS CID.
   */
  export interface Params {
    readonly anchorConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly anchoredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedEventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipfsCid: ActionParam.PrimitiveType<'string'>;

    readonly mstRoot: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Anchors a completed signing event to L2 with MST root and IPFS CID.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: anchorCompletedEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<anchorCompletedEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Anchors a completed signing event to L2 with MST root and IPFS CID.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anchorConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} anchoredAt
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [completedEventId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipfsCid
 * @param {ActionParam.PrimitiveType<"string">} mstRoot
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface anchorCompletedEvent extends ActionDefinition<anchorCompletedEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'anchorCompletedEvent';
    description: 'Anchors a completed signing event to L2 with MST root and IPFS CID.';
    displayName: 'Anchor Completed Event';
    modifiedEntities: {
      AnchoredEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: anchorCompletedEvent.ParamsDefinition;
    rid: 'ri.action.anchor-completed-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'anchor-completed-event';

    signatures: anchorCompletedEvent.Signatures;
  };
  apiName: 'anchorCompletedEvent';
  type: 'action';
  unsanitizedApiName: 'anchor-completed-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const anchorCompletedEvent: anchorCompletedEvent = {
  apiName: 'anchorCompletedEvent',
  type: 'action',
  unsanitizedApiName: 'anchor-completed-event',
  osdkMetadata: $osdkMetadata,
};
