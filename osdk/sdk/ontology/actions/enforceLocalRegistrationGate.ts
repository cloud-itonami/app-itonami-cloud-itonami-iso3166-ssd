import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceLocalRegistrationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beneficiaryName: {
      displayName: 'BeneficiaryName';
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
    localRegistrationRequired: {
      displayName: 'LocalRegistrationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    originCountryCode: {
      displayName: 'OriginCountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDeadline: {
      displayName: 'RegistrationDeadline';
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
   * Checks whether an external beneficiary has completed required local registration and blocks procurement participation if the gate is unmet.
   */
  export interface Params {
    readonly beneficiaryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly localRegistrationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly originCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks whether an external beneficiary has completed required local registration and blocks procurement participation if the gate is unmet.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceLocalRegistrationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceLocalRegistrationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks whether an external beneficiary has completed required local registration and blocks procurement participation if the gate is unmet.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beneficiaryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} localRegistrationRequired
 * @param {ActionParam.PrimitiveType<"string">} originCountryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceLocalRegistrationGate extends ActionDefinition<enforceLocalRegistrationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceLocalRegistrationGate';
    description: 'Checks whether an external beneficiary has completed required local registration and blocks procurement participation if the gate is unmet.';
    displayName: 'Enforce Local Registration Gate';
    modifiedEntities: {
      ExternalBeneficiaryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceLocalRegistrationGate.ParamsDefinition;
    rid: 'ri.action.enforce-local-registration-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-local-registration-gate';

    signatures: enforceLocalRegistrationGate.Signatures;
  };
  apiName: 'enforceLocalRegistrationGate';
  type: 'action';
  unsanitizedApiName: 'enforce-local-registration-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceLocalRegistrationGate: enforceLocalRegistrationGate = {
  apiName: 'enforceLocalRegistrationGate',
  type: 'action',
  unsanitizedApiName: 'enforce-local-registration-gate',
  osdkMetadata: $osdkMetadata,
};
