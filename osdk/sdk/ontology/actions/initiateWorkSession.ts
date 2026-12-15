import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateWorkSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalState: {
      displayName: 'ApprovalState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carryWeightKg: {
      displayName: 'CarryWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    continuousHours: {
      displayName: 'ContinuousHours';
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
    sessionEnd: {
      displayName: 'SessionEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStart: {
      displayName: 'SessionStart';
      multiplicity: false;
      nullable: false;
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
   * Open a new field work session and begin carry-weight and rest-interval monitoring.
   */
  export interface Params {
    readonly approvalState?: ActionParam.PrimitiveType<'string'> | null;

    readonly carryWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly continuousHours: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sessionEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new field work session and begin carry-weight and rest-interval monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateWorkSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateWorkSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new field work session and begin carry-weight and rest-interval monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalState]
 * @param {ActionParam.PrimitiveType<"double">} carryWeightKg
 * @param {ActionParam.PrimitiveType<"double">} continuousHours
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateWorkSession extends ActionDefinition<initiateWorkSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateWorkSession';
    description: 'Open a new field work session and begin carry-weight and rest-interval monitoring.';
    displayName: 'Initiate Work Session';
    modifiedEntities: {
      FieldWorkSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateWorkSession.ParamsDefinition;
    rid: 'ri.action.initiate-work-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-work-session';

    signatures: initiateWorkSession.Signatures;
  };
  apiName: 'initiateWorkSession';
  type: 'action';
  unsanitizedApiName: 'initiate-work-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateWorkSession: initiateWorkSession = {
  apiName: 'initiateWorkSession',
  type: 'action',
  unsanitizedApiName: 'initiate-work-session',
  osdkMetadata: $osdkMetadata,
};
