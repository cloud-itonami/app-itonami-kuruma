<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kuruma — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kuruma-v1`
- **Display Name**: Itonami Kuruma Content & KPI Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiKurumaOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiKurumaOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VehicleModel` (PK: `entityId`) — A registered automotive model tracked in the Itonami Kuruma catalog.
- `KeywordMapEntry` (PK: `entityId`) — A single keyword-to-cluster mapping entry used for SEO and content generation.
- `ContentArticle` (PK: `entityId`) — A published or draft content article generated for the Itonami Kuruma platform.
- `SourceFeed` (PK: `entityId`) — An external data source feed registered for content verification and ingestion.
- `KpiWeeklyRecord` (PK: `entityId`) — A weekly key performance indicator snapshot captured for the Itonami Kuruma platform.
- `ExecutionTask` (PK: `entityId`) — A governed execution task tracking operational workflows such as seeding, verification, and publishing.
