import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seedVehicleModel {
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
    generation: {
      displayName: 'Generation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manufacturerName: {
      displayName: 'ManufacturerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelCode: {
      displayName: 'ModelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseYear: {
      displayName: 'ReleaseYear';
      multiplicity: false;
      nullable: true;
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
   * Creates or upserts a vehicle model record from the seed_vehicles.mjs script output, validating model code uniqueness.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generation: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manufacturerName: ActionParam.PrimitiveType<'string'>;

    readonly modelCode: ActionParam.PrimitiveType<'string'>;

    readonly releaseYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or upserts a vehicle model record from the seed_vehicles.mjs script output, validating model code uniqueness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seedVehicleModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seedVehicleModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or upserts a vehicle model record from the seed_vehicles.mjs script output, validating model code uniqueness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} generation
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} manufacturerName
 * @param {ActionParam.PrimitiveType<"string">} modelCode
 * @param {ActionParam.PrimitiveType<"integer">} [releaseYear]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedVehicleModel extends ActionDefinition<seedVehicleModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedVehicleModel';
    description: 'Creates or upserts a vehicle model record from the seed_vehicles.mjs script output, validating model code uniqueness.';
    displayName: 'Seed Vehicle Model';
    modifiedEntities: {
      VehicleModel: {
        created: true;
        modified: false;
      };
    };
    parameters: seedVehicleModel.ParamsDefinition;
    rid: 'ri.action.seed-vehicle-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seed-vehicle-model';

    signatures: seedVehicleModel.Signatures;
  };
  apiName: 'seedVehicleModel';
  type: 'action';
  unsanitizedApiName: 'seed-vehicle-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const seedVehicleModel: seedVehicleModel = {
  apiName: 'seedVehicleModel',
  type: 'action',
  unsanitizedApiName: 'seed-vehicle-model',
  osdkMetadata: $osdkMetadata,
};
