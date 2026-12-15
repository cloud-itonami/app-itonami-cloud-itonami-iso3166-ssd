import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateTinRegistration {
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
    expiredFlag: {
      displayName: 'ExpiredFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuanceDate: {
      displayName: 'IssuanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tinNumber: {
      displayName: 'TinNumber';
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
    validityPeriod: {
      displayName: 'ValidityPeriod';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Validates the Ministry of Finance TIN registration against current records and flags expired or invalid registrations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiredFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityPeriod: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates the Ministry of Finance TIN registration against current records and flags expired or invalid registrations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateTinRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateTinRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates the Ministry of Finance TIN registration against current records and flags expired or invalid registrations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [expiredFlag]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceDate
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} validityPeriod
 */
export interface validateTinRegistration extends ActionDefinition<validateTinRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateTinRegistration';
    description: 'Validates the Ministry of Finance TIN registration against current records and flags expired or invalid registrations.';
    displayName: 'Validate TIN Registration';
    modifiedEntities: {
      TaxIdentificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: validateTinRegistration.ParamsDefinition;
    rid: 'ri.action.validate-tin-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-tin-registration';

    signatures: validateTinRegistration.Signatures;
  };
  apiName: 'validateTinRegistration';
  type: 'action';
  unsanitizedApiName: 'validate-tin-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateTinRegistration: validateTinRegistration = {
  apiName: 'validateTinRegistration',
  type: 'action',
  unsanitizedApiName: 'validate-tin-registration',
  osdkMetadata: $osdkMetadata,
};
