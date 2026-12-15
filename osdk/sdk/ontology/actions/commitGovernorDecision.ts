import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    graphState: {
      displayName: 'GraphState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanInterrupt: {
      displayName: 'HumanInterrupt';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    invariantViolations: {
      displayName: 'InvariantViolations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Commit a governor decision after all hard invariants pass and human-approval interrupts are resolved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphState: ActionParam.PrimitiveType<'string'>;

    readonly humanInterrupt?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly invariantViolations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit a governor decision after all hard invariants pass and human-approval interrupts are resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit a governor decision after all hard invariants pass and human-approval interrupts are resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphState
 * @param {ActionParam.PrimitiveType<"boolean">} [humanInterrupt]
 * @param {ActionParam.PrimitiveType<"integer">} invariantViolations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitGovernorDecision extends ActionDefinition<commitGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitGovernorDecision';
    description: 'Commit a governor decision after all hard invariants pass and human-approval interrupts are resolved.';
    displayName: 'Commit Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: commitGovernorDecision.ParamsDefinition;
    rid: 'ri.action.commit-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-governor-decision';

    signatures: commitGovernorDecision.Signatures;
  };
  apiName: 'commitGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'commit-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitGovernorDecision: commitGovernorDecision = {
  apiName: 'commitGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'commit-governor-decision',
  osdkMetadata: $osdkMetadata,
};
