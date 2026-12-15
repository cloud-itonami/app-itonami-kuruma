import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureWeeklyKpi {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articlesPublished: {
      displayName: 'ArticlesPublished';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    avgRanking: {
      displayName: 'AvgRanking';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    conversionRate: {
      displayName: 'ConversionRate';
      multiplicity: false;
      nullable: true;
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
    organicSessions: {
      displayName: 'OrganicSessions';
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
    weekLabel: {
      displayName: 'WeekLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Imports a new weekly KPI snapshot from the kpi_weekly_template.csv into the ontology.
   */
  export interface Params {
    readonly articlesPublished?: ActionParam.PrimitiveType<'integer'> | null;

    readonly avgRanking: ActionParam.PrimitiveType<'double'>;

    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly conversionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly organicSessions: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weekLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Imports a new weekly KPI snapshot from the kpi_weekly_template.csv into the ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureWeeklyKpi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureWeeklyKpi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Imports a new weekly KPI snapshot from the kpi_weekly_template.csv into the ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [articlesPublished]
 * @param {ActionParam.PrimitiveType<"double">} avgRanking
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"double">} [conversionRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} organicSessions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weekLabel
 */
export interface captureWeeklyKpi extends ActionDefinition<captureWeeklyKpi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureWeeklyKpi';
    description: 'Imports a new weekly KPI snapshot from the kpi_weekly_template.csv into the ontology.';
    displayName: 'Capture Weekly KPI';
    modifiedEntities: {
      KpiWeeklyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: captureWeeklyKpi.ParamsDefinition;
    rid: 'ri.action.capture-weekly-kpi';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-weekly-kpi';

    signatures: captureWeeklyKpi.Signatures;
  };
  apiName: 'captureWeeklyKpi';
  type: 'action';
  unsanitizedApiName: 'capture-weekly-kpi';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureWeeklyKpi: captureWeeklyKpi = {
  apiName: 'captureWeeklyKpi',
  type: 'action',
  unsanitizedApiName: 'capture-weekly-kpi',
  osdkMetadata: $osdkMetadata,
};
