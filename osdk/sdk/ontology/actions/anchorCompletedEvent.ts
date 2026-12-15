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
    anchoredAt: {
      displayName: 'AnchoredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    anchorStatus: {
      displayName: 'AnchorStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    anchorTxHash: {
      displayName: 'AnchorTxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chainId: {
      displayName: 'ChainId';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gasUsed: {
      displayName: 'GasUsed';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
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
   * Delegates an L2 anchoring request to anchor-cron for a completed signing event.
   */
  export interface Params {
    readonly anchoredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly anchorStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly anchorTxHash: ActionParam.PrimitiveType<'string'>;

    readonly chainId: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gasUsed?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Delegates an L2 anchoring request to anchor-cron for a completed signing event.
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
 * Delegates an L2 anchoring request to anchor-cron for a completed signing event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} anchoredAt
 * @param {ActionParam.PrimitiveType<"string">} [anchorStatus]
 * @param {ActionParam.PrimitiveType<"string">} anchorTxHash
 * @param {ActionParam.PrimitiveType<"integer">} chainId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [gasUsed]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface anchorCompletedEvent extends ActionDefinition<anchorCompletedEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'anchorCompletedEvent';
    description: 'Delegates an L2 anchoring request to anchor-cron for a completed signing event.';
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
