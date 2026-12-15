import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5153 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCaretakerPractice = defineObject({
  apiName: "CaretakerPractice",
  displayName: "Caretaker Practice",
  pluralDisplayName: "Caretaker Practices",
  description: "An independent building caretaker business entity that owns maintenance records, safety logs, and tenant-facing service agreements.",
  primaryKeyPropertyApiName: "practiceId",
  titlePropertyApiName: "practiceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    practiceId: str(),
    practiceName: str(),
    licenseExpiry: ts(),
    activeServiceAgreements: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRobot = defineObject({
  apiName: "InspectionRobot",
  displayName: "Inspection Robot",
  pluralDisplayName: "Inspection Robots",
  description: "A building-inspection robot that performs common-area monitoring, minor maintenance-support, and utility-reading tasks under governor gating.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    modelCode: str(),
    batteryLevel: dbl(),
    lastCalibration: ts(),
    isOperational: bool(),
    practiceId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaretakerGovernor = defineObject({
  apiName: "CaretakerGovernor",
  displayName: "Caretaker Governor",
  pluralDisplayName: "Caretaker Governors",
  description: "An independent governance actor that gates robot-proposed actions; never dispatches hardware itself but requires human sign-off for high-risk or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governanceLevel: str(),
    signOffThreshold: int(),
    lastPolicyUpdate: ts(),
    autoApproveLowRisk: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "A caretaker-owned record of maintenance activity performed by the inspection robot, including findings, actions taken, and tenant notifications.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    activityType: str(),
    riskScore: dbl(),
    completedAt: ts(),
    tenantNotified: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyLog = defineObject({
  apiName: "SafetyLog",
  displayName: "Safety Log",
  pluralDisplayName: "Safety Logs",
  description: "An immutable audit-ledger entry recording safety-relevant events, incidents, and governor decisions for a building.",
  primaryKeyPropertyApiName: "logEntryId",
  titlePropertyApiName: "logEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logEntryId: str(),
    incidentSeverity: str(),
    governorDecision: str(),
    loggedAt: ts(),
    requiresFollowUp: bool(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenantServiceAgreement = defineObject({
  apiName: "TenantServiceAgreement",
  displayName: "Tenant Service Agreement",
  pluralDisplayName: "Tenant Service Agreements",
  description: "A contract between the caretaker practice and a tenant or property owner governing the scope of building caretaking services.",
  primaryKeyPropertyApiName: "agreementId",
  titlePropertyApiName: "agreementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agreementId: str(),
    serviceScope: str(),
    monthlyFee: dbl(),
    effectiveFrom: ts(),
    isActive: bool(),
    practiceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeOperatesRobot = defineLink({
  apiName: "practiceOperatesRobot",
  one: {
    object: objCaretakerPractice,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRobot,
    metadata: {
      apiName: "operatingPractice",
      displayName: "operatingPractice",
      pluralDisplayName: "operatingPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "practiceId",
});

export const linkGovernorGatesRobotActions = defineLink({
  apiName: "governorGatesRobotActions",
  one: {
    object: objCaretakerGovernor,
    metadata: {
      apiName: "governedRobots",
      displayName: "governedRobots",
      pluralDisplayName: "governedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRobot,
    metadata: {
      apiName: "governingAuthority",
      displayName: "governingAuthority",
      pluralDisplayName: "governingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRobotProducesRecord = defineLink({
  apiName: "robotProducesRecord",
  one: {
    object: objInspectionRobot,
    metadata: {
      apiName: "generatedRecords",
      displayName: "generatedRecords",
      pluralDisplayName: "generatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "sourceRobot",
      displayName: "sourceRobot",
      pluralDisplayName: "sourceRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkRecordTriggersSafetyEntry = defineLink({
  apiName: "recordTriggersSafetyEntry",
  one: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "safetyEntries",
      displayName: "safetyEntries",
      pluralDisplayName: "safetyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyLog,
    metadata: {
      apiName: "originatingRecord",
      displayName: "originatingRecord",
      pluralDisplayName: "originatingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkPracticeHoldsAgreement = defineLink({
  apiName: "practiceHoldsAgreement",
  one: {
    object: objCaretakerPractice,
    metadata: {
      apiName: "heldAgreements",
      displayName: "heldAgreements",
      pluralDisplayName: "heldAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenantServiceAgreement,
    metadata: {
      apiName: "holdingPractice",
      displayName: "holdingPractice",
      pluralDisplayName: "holdingPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "practiceId",
});

export const actionProposeRobotMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceRecord,
  apiName: "propose-robot-maintenance",
  displayName: "Propose Robot Maintenance",
  description: "Allows the inspection robot to propose a maintenance activity, which is then routed to the Caretaker Governor for gating review before execution.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    activityType: reqStr(),
    riskScore: reqDbl(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorReviewAction = defineCreateObjectAction({
  objectType: objCaretakerGovernor,
  apiName: "governor-review-action",
  displayName: "Governor Review Action",
  description: "Triggers a governor evaluation of a proposed robot action against current policy thresholds; high-risk or safety-critical actions require human sign-off.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governanceLevel: reqStr(),
    signOffThreshold: reqInt(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyLog,
  apiName: "log-safety-incident",
  displayName: "Log Safety Incident",
  description: "Creates an immutable audit-ledger entry for a safety-relevant event detected during robot operation or maintenance activity.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    incidentSeverity: reqStr(),
    governorDecision: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateServiceAgreement = defineCreateObjectAction({
  objectType: objTenantServiceAgreement,
  apiName: "activate-service-agreement",
  displayName: "Activate Service Agreement",
  description: "Transitions a tenant service agreement from draft to active status, enabling the caretaker practice to begin delivering covered services.",
  status: "active",
  parameterConfiguration: {
    agreementId: reqStr(),
    serviceScope: reqStr(),
    monthlyFee: reqDbl(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateInspectionRobot = defineCreateObjectAction({
  objectType: objInspectionRobot,
  apiName: "calibrate-inspection-robot",
  displayName: "Calibrate Inspection Robot",
  description: "Initiates a sensor calibration sequence for the inspection robot and updates the lastCalibration timestamp upon completion.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    modelCode: reqStr(),
    batteryLevel: reqDbl(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
