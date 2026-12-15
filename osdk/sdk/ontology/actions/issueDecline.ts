import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDecline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declinedAt: {
      displayName: 'DeclinedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declinerDid: {
      displayName: 'DeclinerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    declineReason: {
      displayName: 'DeclineReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetEnvelopeId: {
      displayName: 'TargetEnvelopeId';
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
   * Records a formal decline of a signing envelope via the declineEnvelope procedure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declinerDid: ActionParam.PrimitiveType<'string'>;

    readonly declineReason: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetEnvelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a formal decline of a signing envelope via the declineEnvelope procedure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDecline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDecline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a formal decline of a signing envelope via the declineEnvelope procedure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} declinedAt
 * @param {ActionParam.PrimitiveType<"string">} declinerDid
 * @param {ActionParam.PrimitiveType<"string">} declineReason
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"string">} [targetEnvelopeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDecline extends ActionDefinition<issueDecline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDecline';
    description: 'Records a formal decline of a signing envelope via the declineEnvelope procedure.';
    displayName: 'Issue Decline';
    modifiedEntities: {
      DeclineRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDecline.ParamsDefinition;
    rid: 'ri.action.issue-decline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-decline';

    signatures: issueDecline.Signatures;
  };
  apiName: 'issueDecline';
  type: 'action';
  unsanitizedApiName: 'issue-decline';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDecline: issueDecline = {
  apiName: 'issueDecline',
  type: 'action',
  unsanitizedApiName: 'issue-decline',
  osdkMetadata: $osdkMetadata,
};
