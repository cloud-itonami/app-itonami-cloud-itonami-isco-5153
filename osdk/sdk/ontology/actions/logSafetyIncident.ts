import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSafetyIncident {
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentSeverity: {
      displayName: 'IncidentSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logEntryId: {
      displayName: 'LogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresFollowUp: {
      displayName: 'RequiresFollowUp';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates an immutable audit-ledger entry for a safety-relevant event detected during robot operation or maintenance activity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision: ActionParam.PrimitiveType<'string'>;

    readonly incidentSeverity: ActionParam.PrimitiveType<'string'>;

    readonly logEntryId: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresFollowUp?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable audit-ledger entry for a safety-relevant event detected during robot operation or maintenance activity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSafetyIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSafetyIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable audit-ledger entry for a safety-relevant event detected during robot operation or maintenance activity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorDecision
 * @param {ActionParam.PrimitiveType<"string">} incidentSeverity
 * @param {ActionParam.PrimitiveType<"string">} logEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresFollowUp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSafetyIncident extends ActionDefinition<logSafetyIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSafetyIncident';
    description: 'Creates an immutable audit-ledger entry for a safety-relevant event detected during robot operation or maintenance activity.';
    displayName: 'Log Safety Incident';
    modifiedEntities: {
      SafetyLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logSafetyIncident.ParamsDefinition;
    rid: 'ri.action.log-safety-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-safety-incident';

    signatures: logSafetyIncident.Signatures;
  };
  apiName: 'logSafetyIncident';
  type: 'action';
  unsanitizedApiName: 'log-safety-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSafetyIncident: logSafetyIncident = {
  apiName: 'logSafetyIncident',
  type: 'action',
  unsanitizedApiName: 'log-safety-incident',
  osdkMetadata: $osdkMetadata,
};
