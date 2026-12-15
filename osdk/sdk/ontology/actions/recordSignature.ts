import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSignature {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mstRootHash: {
      displayName: 'MstRootHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureValue: {
      displayName: 'SignatureValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signerDid: {
      displayName: 'SignerDid';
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
   * Records a cryptographic signature against a signing envelope, validating the DID binding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mstRootHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureValue: ActionParam.PrimitiveType<'string'>;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly signerDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a cryptographic signature against a signing envelope, validating the DID binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSignature.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSignature.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a cryptographic signature against a signing envelope, validating the DID binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} [mstRootHash]
 * @param {ActionParam.PrimitiveType<"string">} signatureValue
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"string">} signerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSignature extends ActionDefinition<recordSignature.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSignature';
    description: 'Records a cryptographic signature against a signing envelope, validating the DID binding.';
    displayName: 'Record Signature';
    modifiedEntities: {
      SignatureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSignature.ParamsDefinition;
    rid: 'ri.action.record-signature';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-signature';

    signatures: recordSignature.Signatures;
  };
  apiName: 'recordSignature';
  type: 'action';
  unsanitizedApiName: 'record-signature';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSignature: recordSignature = {
  apiName: 'recordSignature',
  type: 'action',
  unsanitizedApiName: 'record-signature',
  osdkMetadata: $osdkMetadata,
};
