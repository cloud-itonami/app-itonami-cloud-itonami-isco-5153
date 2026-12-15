import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateInspectionRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    modelCode: {
      displayName: 'ModelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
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
   * Initiates a sensor calibration sequence for the inspection robot and updates the lastCalibration timestamp upon completion.
   */
  export interface Params {
    readonly batteryLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly modelCode: ActionParam.PrimitiveType<'string'>;

    readonly practiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a sensor calibration sequence for the inspection robot and updates the lastCalibration timestamp upon completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateInspectionRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateInspectionRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a sensor calibration sequence for the inspection robot and updates the lastCalibration timestamp upon completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"string">} modelCode
 * @param {ActionParam.PrimitiveType<"string">} [practiceId]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateInspectionRobot extends ActionDefinition<calibrateInspectionRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateInspectionRobot';
    description: 'Initiates a sensor calibration sequence for the inspection robot and updates the lastCalibration timestamp upon completion.';
    displayName: 'Calibrate Inspection Robot';
    modifiedEntities: {
      InspectionRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateInspectionRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-inspection-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-inspection-robot';

    signatures: calibrateInspectionRobot.Signatures;
  };
  apiName: 'calibrateInspectionRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-inspection-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateInspectionRobot: calibrateInspectionRobot = {
  apiName: 'calibrateInspectionRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-inspection-robot',
  osdkMetadata: $osdkMetadata,
};
