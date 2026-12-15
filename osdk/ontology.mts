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
  description: "Common governed interface for cloud-itonami/app-itonami-kuruma under ADR-2608130100 and ADR-0093.",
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

export const objVehicleModel = defineObject({
  apiName: "VehicleModel",
  displayName: "Vehicle Model",
  pluralDisplayName: "Vehicle Models",
  description: "A Japanese-market vehicle model tracked in the Kuruma catalog, sourced from seed scripts and external data feeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    manufacturerName: str(),
    generation: int(),
    releaseYear: int(),
    isActive: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeywordMapEntry = defineObject({
  apiName: "KeywordMapEntry",
  displayName: "Keyword Map Entry",
  pluralDisplayName: "Keyword Map Entrys",
  description: "A single keyword-to-article mapping row from the keyword_map_seed.csv, used to drive automated article generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyword: str(),
    searchVolume: int(),
    difficultyScore: dbl(),
    clusterId: str(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentArticle = defineObject({
  apiName: "ContentArticle",
  displayName: "Content Article",
  pluralDisplayName: "Content Articles",
  description: "An auto-generated or manually curated article produced by the generate_articles.mjs pipeline for a specific keyword cluster.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    slug: str(),
    wordCount: int(),
    seoChecklistPassed: bool(),
    publishedAt: ts(),
    draftStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKpiWeeklyRecord = defineObject({
  apiName: "KpiWeeklyRecord",
  displayName: "KPI Weekly Record",
  pluralDisplayName: "KPI Weekly Records",
  description: "A weekly KPI snapshot row from kpi_weekly_template.csv, tracking organic traffic, rankings, and content velocity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    weekLabel: str(),
    organicSessions: int(),
    avgRanking: dbl(),
    articlesPublished: int(),
    conversionRate: dbl(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceFeed = defineObject({
  apiName: "SourceFeed",
  displayName: "Source Feed",
  pluralDisplayName: "Source Feeds",
  description: "An external data source registered in sources.edn, used to ingest vehicle specs, keyword data, or market intelligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedUrl: str(),
    feedType: str(),
    refreshIntervalHours: int(),
    isVerified: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionTask = defineObject({
  apiName: "ExecutionTask",
  displayName: "Execution Task",
  pluralDisplayName: "Execution Tasks",
  description: "A tracked operational task from the 90-day execution tracker, covering SEO, content, and data pipeline milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    phase: str(),
    dueDate: ts(),
    isCompleted: bool(),
    ownerName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleModelHasKeywordEntries = defineLink({
  apiName: "vehicleModelHasKeywordEntries",
  one: {
    object: objVehicleModel,
    metadata: {
      apiName: "keywordEntries",
      displayName: "keywordEntries",
      pluralDisplayName: "keywordEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeywordMapEntry,
    metadata: {
      apiName: "vehicleModel",
      displayName: "vehicleModel",
      pluralDisplayName: "vehicleModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKeywordEntryDrivesArticle = defineLink({
  apiName: "keywordEntryDrivesArticle",
  one: {
    object: objKeywordMapEntry,
    metadata: {
      apiName: "drivenArticles",
      displayName: "drivenArticles",
      pluralDisplayName: "drivenArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentArticle,
    metadata: {
      apiName: "drivingKeywordEntry",
      displayName: "drivingKeywordEntry",
      pluralDisplayName: "drivingKeywordEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedSuppliesKeywordEntries = defineLink({
  apiName: "sourceFeedSuppliesKeywordEntries",
  one: {
    object: objSourceFeed,
    metadata: {
      apiName: "suppliedEntries",
      displayName: "suppliedEntries",
      pluralDisplayName: "suppliedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeywordMapEntry,
    metadata: {
      apiName: "supplyingSourceFeed",
      displayName: "supplyingSourceFeed",
      pluralDisplayName: "supplyingSourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedSuppliesVehicleModels = defineLink({
  apiName: "sourceFeedSuppliesVehicleModels",
  one: {
    object: objSourceFeed,
    metadata: {
      apiName: "suppliedModels",
      displayName: "suppliedModels",
      pluralDisplayName: "suppliedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleModel,
    metadata: {
      apiName: "supplyingSourceFeed",
      displayName: "supplyingSourceFeed",
      pluralDisplayName: "supplyingSourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionTaskTracksArticle = defineLink({
  apiName: "executionTaskTracksArticle",
  one: {
    object: objExecutionTask,
    metadata: {
      apiName: "trackedArticles",
      displayName: "trackedArticles",
      pluralDisplayName: "trackedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentArticle,
    metadata: {
      apiName: "trackingTask",
      displayName: "trackingTask",
      pluralDisplayName: "trackingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeedVehicleModel = defineCreateObjectAction({
  objectType: objVehicleModel,
  apiName: "seed-vehicle-model",
  displayName: "Seed Vehicle Model",
  description: "Creates or upserts a vehicle model record from the seed_vehicles.mjs script output, validating model code uniqueness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    manufacturerName: reqStr(),
    generation: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateKeywordCluster = defineCreateObjectAction({
  objectType: objKeywordMapEntry,
  apiName: "generate-keyword-cluster",
  displayName: "Generate Keyword Cluster",
  description: "Triggers the generate_keyword_map_seed.mjs pipeline to produce new keyword map entries from a source feed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyword: reqStr(),
    searchVolume: reqInt(),
    difficultyScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishContentArticle = defineCreateObjectAction({
  objectType: objContentArticle,
  apiName: "publish-content-article",
  displayName: "Publish Content Article",
  description: "Transitions an article from draft to published status after passing the technical SEO checklist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    slug: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureWeeklyKpi = defineCreateObjectAction({
  objectType: objKpiWeeklyRecord,
  apiName: "capture-weekly-kpi",
  displayName: "Capture Weekly KPI",
  description: "Imports a new weekly KPI snapshot from the kpi_weekly_template.csv into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    weekLabel: reqStr(),
    organicSessions: reqInt(),
    avgRanking: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceFeed = defineCreateObjectAction({
  objectType: objSourceFeed,
  apiName: "verify-source-feed",
  displayName: "Verify Source Feed",
  description: "Runs the verify_sources.cljk validation against a source feed and updates the isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedUrl: reqStr(),
    feedType: reqStr(),
    refreshIntervalHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
