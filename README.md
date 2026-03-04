# CardTable — Power Apps PCF Control

A Power Apps Component Framework (PCF) virtual control that renders Dataverse records as a responsive card grid. Built for the **Agent Requirements** entity, it provides a richer view than the standard model-driven app grid.

## What it does

Displays agent requirement records as visual cards with:

- **Technology icon** — shows the recommended technology (Copilot Studio, Azure AI Foundry, M365 Agent Builder, or No Recommendation) as a branded icon in the card header
- **Agent name and line of business** — prominent header, clickable to open the record
- **Status and classification badges** — colour-coded pills for agent status, interaction type, task complexity, and user count
- **Description** — scrollable summary text
- **Annual savings** — estimated cost and time savings side by side
- **Multi-select toggle** — Switch in the footer to enable MDA view-level bulk delete

## Tech stack

| Layer | Technology |
|---|---|
| Language | TypeScript |
| UI Framework | React 16.14.0 (platform library) |
| Design System | Fluent UI v9.46.2 (platform library) |
| Build | pcf-scripts / Webpack |
| Packaging | MSBuild / pac CLI |

Platform libraries are provided by the Power Apps runtime rather than bundled, keeping the package small.

## Project structure

```
card-table/
├── CardTable/
│   ├── AgentCardGrid.tsx       # Main React component
│   ├── index.ts                # PCF lifecycle (init, updateView)
│   ├── ControlManifest.Input.xml
│   └── images/
│       ├── NoRecommendation.svg
│       ├── Copilot.svg         # M365 Agent Builder
│       ├── copilotstudio.svg   # Copilot Studio
│       └── Azure.svg           # Azure AI Foundry
├── card-table.pcfproj
├── package.json
└── tsconfig.json
```

## Dataverse columns

The control reads from the `cr5d6_agentrequirement` entity using these logical names:

| Column | Logical name |
|---|---|
| Name | `cr5d6_name` |
| Description | `cr5d6_description` |
| Line of Business | `cr5d6_line_of_business` |
| Interaction Type | `cr5d6_interaction_type` |
| User Count | `cr5d6_user_count` |
| Est. Annual Cost Saving | `cr5d6_estimatedannualcostsaving` |
| Est. Annual Minutes Saved | `cr5d6_estimatedannualminutessaved` |
| Task Complexity | `cr5d6_task_complexity` |
| Agent Status | `cr5d6_agent_status` |
| Submitted By | `cr5d6_submitted_by` |
| Recommend Technology | `cr5d6_recommend_technology` |

### Technology choice values

| Value | Label | Icon |
|---|---|---|
| 0 | No Recommendation | NoRecommendation.svg |
| 1 | Agent Builder | Copilot.svg |
| 2 | Copilot Studio | copilotstudio.svg |
| 3 | AI Foundry | Azure.svg |

## Build and deploy

```bash
# Install dependencies (first time)
npm install

# Build
npm run build

# Build and watch
npm start:watch

# Deploy to connected Power Apps environment
pac pcf push --publisher-prefix smc
```

> Publisher prefix for this project is `smc`. The control is registered as `smc_simoncook.CardTable`.

## Notes

- The `ControlManifest.Input.xml` declares platform library versions — these **must** match what the Power Apps platform ships. Fluent UI must be `9.46.2`, not the `9.68.0` that `pac pcf init` generates.
- SVG filenames in the manifest **cannot contain spaces** — the solution zip format (OPC spec) does not allow spaces in part URIs.
- `getResource()` returns SVG content as a **base64-encoded string**. Construct the data URI as `data:image/svg+xml;base64,${data}`.
