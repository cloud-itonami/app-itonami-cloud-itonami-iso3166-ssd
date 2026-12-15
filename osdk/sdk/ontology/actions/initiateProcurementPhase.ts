import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProcurementPhase {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mandatoryFlag: {
      displayName: 'MandatoryFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseDescription: {
      displayName: 'PhaseDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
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
   * Initiates a new procurement phase for a registered actor, enforcing statutory sequencing and mandatory phase requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mandatoryFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly phaseDescription: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new procurement phase for a registered actor, enforcing statutory sequencing and mandatory phase requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new procurement phase for a registered actor, enforcing statutory sequencing and mandatory phase requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [mandatoryFlag]
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"string">} phaseDescription
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProcurementPhase extends ActionDefinition<initiateProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProcurementPhase';
    description: 'Initiates a new procurement phase for a registered actor, enforcing statutory sequencing and mandatory phase requirements.';
    displayName: 'Initiate Procurement Phase';
    modifiedEntities: {
      ProcurementPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProcurementPhase.ParamsDefinition;
    rid: 'ri.action.initiate-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-procurement-phase';

    signatures: initiateProcurementPhase.Signatures;
  };
  apiName: 'initiateProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'initiate-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProcurementPhase: initiateProcurementPhase = {
  apiName: 'initiateProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'initiate-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
