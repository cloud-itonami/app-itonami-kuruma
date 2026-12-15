import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishContentArticle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftStatus: {
      displayName: 'DraftStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    seoChecklistPassed: {
      displayName: 'SeoChecklistPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    slug: {
      displayName: 'Slug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Transitions an article from draft to published status after passing the technical SEO checklist.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly seoChecklistPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly slug: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an article from draft to published status after passing the technical SEO checklist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishContentArticle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishContentArticle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an article from draft to published status after passing the technical SEO checklist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [draftStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [seoChecklistPassed]
 * @param {ActionParam.PrimitiveType<"string">} slug
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface publishContentArticle extends ActionDefinition<publishContentArticle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishContentArticle';
    description: 'Transitions an article from draft to published status after passing the technical SEO checklist.';
    displayName: 'Publish Content Article';
    modifiedEntities: {
      ContentArticle: {
        created: true;
        modified: false;
      };
    };
    parameters: publishContentArticle.ParamsDefinition;
    rid: 'ri.action.publish-content-article';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-content-article';

    signatures: publishContentArticle.Signatures;
  };
  apiName: 'publishContentArticle';
  type: 'action';
  unsanitizedApiName: 'publish-content-article';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishContentArticle: publishContentArticle = {
  apiName: 'publishContentArticle',
  type: 'action',
  unsanitizedApiName: 'publish-content-article',
  osdkMetadata: $osdkMetadata,
};
