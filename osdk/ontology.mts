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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9211 under ADR-2608130100 and ADR-0093.",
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

export const objCropFarmLabourer = defineObject({
  apiName: "CropFarmLabourer",
  displayName: "Crop Farm Labourer",
  pluralDisplayName: "Crop Farm Labourers",
  description: "A registered worker performing crop farm labour duties under ISCO-08 code 9211.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    iscoCode: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldWorkSession = defineObject({
  apiName: "FieldWorkSession",
  displayName: "Field Work Session",
  pluralDisplayName: "Field Work Sessions",
  description: "A single work session on a crop field, tracking carry-weight, continuous hours, and approval state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carryWeightKg: dbl(),
    continuousHours: dbl(),
    sessionStart: ts(),
    sessionEnd: ts(),
    approvalState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropField = defineObject({
  apiName: "CropField",
  displayName: "Crop Field",
  pluralDisplayName: "Crop Fields",
  description: "A physical crop field with registered safety ceilings for carry-weight and rest intervals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    safeLiftCeilingKg: dbl(),
    mandatedRestThresholdHours: dbl(),
    soilType: str(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentApproval = defineObject({
  apiName: "EquipmentApproval",
  displayName: "Equipment Approval",
  pluralDisplayName: "Equipment Approvals",
  description: "An approval record for heavy equipment proximity or water-source treatment, always requiring human sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalType: str(),
    confidenceScore: dbl(),
    humanSignOff: bool(),
    signOffTimestamp: ts(),
    escalationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the CropFarmLabourGovernor state machine (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    graphState: str(),
    invariantViolations: int(),
    decisionTimestamp: ts(),
    humanInterrupt: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record of governance actions, approvals, and invariant checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    entryTimestamp: ts(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLabourerAssignedToField = defineLink({
  apiName: "labourerAssignedToField",
  one: {
    object: objCropFarmLabourer,
    metadata: {
      apiName: "assignedFields",
      displayName: "assignedFields",
      pluralDisplayName: "assignedFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropField,
    metadata: {
      apiName: "assignedLabourers",
      displayName: "assignedLabourers",
      pluralDisplayName: "assignedLabourers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkSessionOnField = defineLink({
  apiName: "workSessionOnField",
  one: {
    object: objFieldWorkSession,
    metadata: {
      apiName: "fieldSessions",
      displayName: "fieldSessions",
      pluralDisplayName: "fieldSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropField,
    metadata: {
      apiName: "sessionField",
      displayName: "sessionField",
      pluralDisplayName: "sessionField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionGovernedByDecision = defineLink({
  apiName: "sessionGovernedByDecision",
  one: {
    object: objFieldWorkSession,
    metadata: {
      apiName: "governedSessions",
      displayName: "governedSessions",
      pluralDisplayName: "governedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionRequiresApproval = defineLink({
  apiName: "decisionRequiresApproval",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "requiredApprovals",
      displayName: "requiredApprovals",
      pluralDisplayName: "requiredApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentApproval,
    metadata: {
      apiName: "approvingDecision",
      displayName: "approvingDecision",
      pluralDisplayName: "approvingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLoggedInLedger = defineLink({
  apiName: "decisionLoggedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedDecision",
      displayName: "loggedDecision",
      pluralDisplayName: "loggedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterLabourer = defineCreateObjectAction({
  objectType: objCropFarmLabourer,
  apiName: "register-labourer",
  displayName: "Register Labourer",
  description: "Register a new crop farm labourer under ISCO-08 9211 with identity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    iscoCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateWorkSession = defineCreateObjectAction({
  objectType: objFieldWorkSession,
  apiName: "initiate-work-session",
  displayName: "Initiate Work Session",
  description: "Open a new field work session and begin carry-weight and rest-interval monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carryWeightKg: reqDbl(),
    continuousHours: reqDbl(),
    sessionStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHeavyEquipmentProximity = defineCreateObjectAction({
  objectType: objEquipmentApproval,
  apiName: "approve-heavy-equipment-proximity",
  displayName: "Approve Heavy Equipment Proximity",
  description: "Request human sign-off for heavy equipment proximity; always escalates regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalType: reqStr(),
    confidenceScore: reqDbl(),
    humanSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveWaterSourceTreatment = defineCreateObjectAction({
  objectType: objEquipmentApproval,
  apiName: "approve-water-source-treatment",
  displayName: "Approve Water Source Treatment",
  description: "Request human sign-off for water-source treatment; always escalates regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalType: reqStr(),
    confidenceScore: reqDbl(),
    humanSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "commit-governor-decision",
  displayName: "Commit Governor Decision",
  description: "Commit a governor decision after all hard invariants pass and human-approval interrupts are resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    graphState: reqStr(),
    invariantViolations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "hold-governor-decision",
  displayName: "Hold Governor Decision",
  description: "Place a governor decision on hold when carry-weight or rest-interval invariants are violated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    graphState: reqStr(),
    invariantViolations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
