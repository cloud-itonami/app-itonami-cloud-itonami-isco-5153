import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governorReviewAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoApproveLowRisk: {
      displayName: 'AutoApproveLowRisk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signOffThreshold: {
      displayName: 'SignOffThreshold';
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
   * Triggers a governor evaluation of a proposed robot action against current policy thresholds; high-risk or safety-critical actions require human sign-off.
   */
  export interface Params {
    readonly autoApproveLowRisk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly lastPolicyUpdate: ActionParam.PrimitiveType<'timestamp'>;

    readonly signOffThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a governor evaluation of a proposed robot action against current policy thresholds; high-risk or safety-critical actions require human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governorReviewAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governorReviewAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a governor evaluation of a proposed robot action against current policy thresholds; high-risk or safety-critical actions require human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [autoApproveLowRisk]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPolicyUpdate
 * @param {ActionParam.PrimitiveType<"integer">} signOffThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governorReviewAction extends ActionDefinition<governorReviewAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governorReviewAction';
    description: 'Triggers a governor evaluation of a proposed robot action against current policy thresholds; high-risk or safety-critical actions require human sign-off.';
    displayName: 'Governor Review Action';
    modifiedEntities: {
      CaretakerGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: governorReviewAction.ParamsDefinition;
    rid: 'ri.action.governor-review-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'governor-review-action';

    signatures: governorReviewAction.Signatures;
  };
  apiName: 'governorReviewAction';
  type: 'action';
  unsanitizedApiName: 'governor-review-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const governorReviewAction: governorReviewAction = {
  apiName: 'governorReviewAction',
  type: 'action',
  unsanitizedApiName: 'governor-review-action',
  osdkMetadata: $osdkMetadata,
};
