import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementAuthority = defineObject({
  apiName: "ProcurementAuthority",
  displayName: "South Sudan Public Procurement and Disposal of Assets Authority",
  pluralDisplayName: "South Sudan Public Procurement and Disposal of Assets Authoritys",
  description: "The statutory authority established by the Public Procurement and Disposal of Assets Act, 2018, governing public-sector procurement and asset disposal in South Sudan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    establishmentDate: ts(),
    activeStatus: bool(),
    jurisdictionScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryActor = defineObject({
  apiName: "MarketEntryActor",
  displayName: "Market-Entry Compliance Actor",
  pluralDisplayName: "Market-Entry Compliance Actors",
  description: "A governed public-sector market-entry compliance actor registered for procurement participation in South Sudan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentificationRecord = defineObject({
  apiName: "TaxIdentificationRecord",
  displayName: "Tax Identification Record",
  pluralDisplayName: "Tax Identification Records",
  description: "Ministry of Finance TIN registration record required for public procurement participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tinNumber: str(),
    issuanceDate: ts(),
    validityPeriod: int(),
    expiredFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A defined phase in the public procurement lifecycle governed by the Act, from planning through award and disposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseDescription: str(),
    sequenceOrder: int(),
    mandatoryFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalBeneficiaryRecord = defineObject({
  apiName: "ExternalBeneficiaryRecord",
  displayName: "External Beneficiary Record",
  pluralDisplayName: "External Beneficiary Records",
  description: "Record of an external beneficiary involved in procurement, subject to local-registration gate requirements under the Act.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beneficiaryName: str(),
    originCountryCode: str(),
    localRegistrationRequired: bool(),
    registrationDeadline: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific provision within the Public Procurement and Disposal of Assets Act, 2018, or related statute, used as a governance reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionNumber: str(),
    provisionText: str(),
    amendmentCount: int(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAuthorityOverseesActor = defineLink({
  apiName: "authorityOverseesActor",
  one: {
    object: objProcurementAuthority,
    metadata: {
      apiName: "overseenActors",
      displayName: "overseenActors",
      pluralDisplayName: "overseenActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "overseeingAuthority",
      displayName: "overseeingAuthority",
      pluralDisplayName: "overseeingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHoldsTinRecord = defineLink({
  apiName: "actorHoldsTinRecord",
  one: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "tinRecords",
      displayName: "tinRecords",
      pluralDisplayName: "tinRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentificationRecord,
    metadata: {
      apiName: "holdingActor",
      displayName: "holdingActor",
      pluralDisplayName: "holdingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorParticipatesInPhase = defineLink({
  apiName: "actorParticipatesInPhase",
  one: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "participatedPhases",
      displayName: "participatedPhases",
      pluralDisplayName: "participatedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "participatingActor",
      displayName: "participatingActor",
      pluralDisplayName: "participatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseInvolvesBeneficiary = defineLink({
  apiName: "phaseInvolvesBeneficiary",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "involvedBeneficiaries",
      displayName: "involvedBeneficiaries",
      pluralDisplayName: "involvedBeneficiaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalBeneficiaryRecord,
    metadata: {
      apiName: "involvingPhase",
      displayName: "involvingPhase",
      pluralDisplayName: "involvingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisionGovernsPhase = defineLink({
  apiName: "provisionGovernsPhase",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governingProvision",
      displayName: "governingProvision",
      pluralDisplayName: "governingProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryActor = defineCreateObjectAction({
  objectType: objMarketEntryActor,
  apiName: "register-market-entry-actor",
  displayName: "Register Market-Entry Actor",
  description: "Registers a new market-entry compliance actor in the South Sudan procurement system, initiating TIN verification and local-registration gate checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    registrationDate: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTinRegistration = defineCreateObjectAction({
  objectType: objTaxIdentificationRecord,
  apiName: "validate-tin-registration",
  displayName: "Validate TIN Registration",
  description: "Validates the Ministry of Finance TIN registration against current records and flags expired or invalid registrations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tinNumber: reqStr(),
    issuanceDate: reqTs(),
    validityPeriod: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "initiate-procurement-phase",
  displayName: "Initiate Procurement Phase",
  description: "Initiates a new procurement phase for a registered actor, enforcing statutory sequencing and mandatory phase requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseDescription: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceLocalRegistrationGate = defineCreateObjectAction({
  objectType: objExternalBeneficiaryRecord,
  apiName: "enforce-local-registration-gate",
  displayName: "Enforce Local Registration Gate",
  description: "Checks whether an external beneficiary has completed required local registration and blocks procurement participation if the gate is unmet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beneficiaryName: reqStr(),
    originCountryCode: reqStr(),
    localRegistrationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditComplianceStatus = defineCreateObjectAction({
  objectType: objMarketEntryActor,
  apiName: "audit-compliance-status",
  displayName: "Audit Compliance Status",
  description: "Performs a compliance audit of a market-entry actor against applicable statute provisions and updates the audit timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    registrationDate: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
