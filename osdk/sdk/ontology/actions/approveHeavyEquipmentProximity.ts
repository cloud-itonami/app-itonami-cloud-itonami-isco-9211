import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveHeavyEquipmentProximity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalType: {
      displayName: 'ApprovalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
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
    humanSignOff: {
      displayName: 'HumanSignOff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    signOffTimestamp: {
      displayName: 'SignOffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Request human sign-off for heavy equipment proximity; always escalates regardless of confidence.
   */
  export interface Params {
    readonly approvalType: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanSignOff: ActionParam.PrimitiveType<'boolean'>;

    readonly signOffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Request human sign-off for heavy equipment proximity; always escalates regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveHeavyEquipmentProximity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveHeavyEquipmentProximity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Request human sign-off for heavy equipment proximity; always escalates regardless of confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalType
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignOff
 * @param {ActionParam.PrimitiveType<"timestamp">} [signOffTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHeavyEquipmentProximity extends ActionDefinition<approveHeavyEquipmentProximity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHeavyEquipmentProximity';
    description: 'Request human sign-off for heavy equipment proximity; always escalates regardless of confidence.';
    displayName: 'Approve Heavy Equipment Proximity';
    modifiedEntities: {
      EquipmentApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveHeavyEquipmentProximity.ParamsDefinition;
    rid: 'ri.action.approve-heavy-equipment-proximity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-heavy-equipment-proximity';

    signatures: approveHeavyEquipmentProximity.Signatures;
  };
  apiName: 'approveHeavyEquipmentProximity';
  type: 'action';
  unsanitizedApiName: 'approve-heavy-equipment-proximity';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveHeavyEquipmentProximity: approveHeavyEquipmentProximity = {
  apiName: 'approveHeavyEquipmentProximity',
  type: 'action',
  unsanitizedApiName: 'approve-heavy-equipment-proximity',
  osdkMetadata: $osdkMetadata,
};
