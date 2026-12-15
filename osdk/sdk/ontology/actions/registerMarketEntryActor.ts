import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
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
   * Registers a new market-entry compliance actor in the South Sudan procurement system, initiating TIN verification and local-registration gate checks.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new market-entry compliance actor in the South Sudan procurement system, initiating TIN verification and local-registration gate checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new market-entry compliance actor in the South Sudan procurement system, initiating TIN verification and local-registration gate checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntryActor extends ActionDefinition<registerMarketEntryActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryActor';
    description: 'Registers a new market-entry compliance actor in the South Sudan procurement system, initiating TIN verification and local-registration gate checks.';
    displayName: 'Register Market-Entry Actor';
    modifiedEntities: {
      MarketEntryActor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryActor.ParamsDefinition;
    rid: 'ri.action.register-market-entry-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-actor';

    signatures: registerMarketEntryActor.Signatures;
  };
  apiName: 'registerMarketEntryActor';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryActor: registerMarketEntryActor = {
  apiName: 'registerMarketEntryActor',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-actor',
  osdkMetadata: $osdkMetadata,
};
