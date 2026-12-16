import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVehicleModel = defineObject({
  apiName: "VehicleModel",
  displayName: "Vehicle Model",
  pluralDisplayName: "Vehicle Models",
  description: "A registered automotive model tracked in the Itonami Kuruma catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    modelName: str(),
    generation: int(),
    displacementCc: dbl(),
    isDiscontinued: bool(),
    seededAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeywordMapEntry = defineObject({
  apiName: "KeywordMapEntry",
  displayName: "Keyword Map Entry",
  pluralDisplayName: "Keyword Map Entrys",
  description: "A single keyword-to-cluster mapping entry used for SEO and content generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyword: str(),
    clusterId: str(),
    searchVolume: int(),
    difficultyScore: dbl(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentArticle = defineObject({
  apiName: "ContentArticle",
  displayName: "Content Article",
  pluralDisplayName: "Content Articles",
  description: "A published or draft content article generated for the Itonami Kuruma platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    slug: str(),
    bodyWordCount: int(),
    publishStatus: str(),
    publishedAt: ts(),
    isAiGenerated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceFeed = defineObject({
  apiName: "SourceFeed",
  displayName: "Source Feed",
  pluralDisplayName: "Source Feeds",
  description: "An external data source feed registered for content verification and ingestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedUrl: str(),
    feedType: str(),
    lastVerifiedAt: ts(),
    verificationDigest: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKpiWeeklyRecord = defineObject({
  apiName: "KpiWeeklyRecord",
  displayName: "KPI Weekly Record",
  pluralDisplayName: "KPI Weekly Records",
  description: "A weekly key performance indicator snapshot captured for the Itonami Kuruma platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    weekLabel: str(),
    organicTraffic: int(),
    conversionRate: dbl(),
    articlesPublished: int(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionTask = defineObject({
  apiName: "ExecutionTask",
  displayName: "Execution Task",
  pluralDisplayName: "Execution Tasks",
  description: "A governed execution task tracking operational workflows such as seeding, verification, and publishing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkKeywordMapEntryDrivesArticle = defineLink({
  apiName: "keywordMapEntryDrivesArticle",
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
      apiName: "sourceKeywordEntry",
      displayName: "sourceKeywordEntry",
      pluralDisplayName: "sourceKeywordEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedValidatesArticle = defineLink({
  apiName: "sourceFeedValidatesArticle",
  one: {
    object: objSourceFeed,
    metadata: {
      apiName: "validatedArticles",
      displayName: "validatedArticles",
      pluralDisplayName: "validatedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentArticle,
    metadata: {
      apiName: "validatingSourceFeed",
      displayName: "validatingSourceFeed",
      pluralDisplayName: "validatingSourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionTaskTracksKpiCapture = defineLink({
  apiName: "executionTaskTracksKpiCapture",
  one: {
    object: objExecutionTask,
    metadata: {
      apiName: "trackedKpiRecords",
      displayName: "trackedKpiRecords",
      pluralDisplayName: "trackedKpiRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKpiWeeklyRecord,
    metadata: {
      apiName: "trackingExecutionTask",
      displayName: "trackingExecutionTask",
      pluralDisplayName: "trackingExecutionTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionTaskSeedsVehicleModel = defineLink({
  apiName: "executionTaskSeedsVehicleModel",
  one: {
    object: objExecutionTask,
    metadata: {
      apiName: "seededVehicleModels",
      displayName: "seededVehicleModels",
      pluralDisplayName: "seededVehicleModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleModel,
    metadata: {
      apiName: "seedingExecutionTask",
      displayName: "seedingExecutionTask",
      pluralDisplayName: "seedingExecutionTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiKurumaOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiKurumaOntologyGovernedRecords",
      displayName: "itonamiKurumaOntologyGovernedRecords",
      pluralDisplayName: "itonamiKurumaOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiKurumaOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiKurumaOntologyDomainItems",
      displayName: "itonamiKurumaOntologyDomainItems",
      pluralDisplayName: "itonamiKurumaOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSeedVehicleModel = defineCreateObjectAction({
  objectType: objVehicleModel,
  apiName: "seed-vehicle-model",
  displayName: "Seed Vehicle Model",
  description: "Creates or upserts a vehicle model record from the seed data file, setting seededAt timestamp and marking as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    modelName: reqStr(),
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
  description: "Generates new keyword map entries from the seed CSV, assigning cluster IDs and difficulty scores.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyword: reqStr(),
    clusterId: reqStr(),
    searchVolume: reqInt(),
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
  description: "Transitions a content article from draft or review status to published, recording the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    slug: reqStr(),
    bodyWordCount: reqInt(),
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
  description: "Runs verification against the source feed URL, updating lastVerifiedAt and verificationDigest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedUrl: reqStr(),
    feedType: reqStr(),
    lastVerifiedAt: reqTs(),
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
  description: "Creates a new weekly KPI record from the template data, populating traffic, conversion, and article count metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    weekLabel: reqStr(),
    organicTraffic: reqInt(),
    conversionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateExecutionTask = defineCreateObjectAction({
  objectType: objExecutionTask,
  apiName: "initiate-execution-task",
  displayName: "Initiate Execution Task",
  description: "Creates a new execution task with validate-only or validate-and-execute mode, recording start time and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
