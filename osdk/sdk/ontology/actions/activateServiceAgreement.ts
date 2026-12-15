import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateServiceAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyFee: {
      displayName: 'MonthlyFee';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serviceScope: {
      displayName: 'ServiceScope';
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
   * Transitions a tenant service agreement from draft to active status, enabling the caretaker practice to begin delivering covered services.
   */
  export interface Params {
    readonly agreementId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyFee: ActionParam.PrimitiveType<'double'>;

    readonly practiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a tenant service agreement from draft to active status, enabling the caretaker practice to begin delivering covered services.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateServiceAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateServiceAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a tenant service agreement from draft to active status, enabling the caretaker practice to begin delivering covered services.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveFrom
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} monthlyFee
 * @param {ActionParam.PrimitiveType<"string">} [practiceId]
 * @param {ActionParam.PrimitiveType<"string">} serviceScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateServiceAgreement extends ActionDefinition<activateServiceAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateServiceAgreement';
    description: 'Transitions a tenant service agreement from draft to active status, enabling the caretaker practice to begin delivering covered services.';
    displayName: 'Activate Service Agreement';
    modifiedEntities: {
      TenantServiceAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: activateServiceAgreement.ParamsDefinition;
    rid: 'ri.action.activate-service-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-service-agreement';

    signatures: activateServiceAgreement.Signatures;
  };
  apiName: 'activateServiceAgreement';
  type: 'action';
  unsanitizedApiName: 'activate-service-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateServiceAgreement: activateServiceAgreement = {
  apiName: 'activateServiceAgreement',
  type: 'action',
  unsanitizedApiName: 'activate-service-agreement',
  osdkMetadata: $osdkMetadata,
};
