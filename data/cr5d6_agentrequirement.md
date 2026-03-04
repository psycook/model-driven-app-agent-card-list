# cr5d6_agentrequirement Table Definition

Source: Live Dataverse schema (custom/business fields)

## Table Metadata

- **Logical Name:** `cr5d6_agentrequirement`
- **Collection Name:** `cr5d6_agentrequirements`
- **Primary Key:** `cr5d6_agentrequirementid` (GUID)
- **Primary Name Column:** `cr5d6_name` (NVARCHAR(100), required)

## Fields

| Display Label | Logical Name | Type | Description |
|---|---|---|---|
| Agent Requirement ID | `cr5d6_agentrequirementid` | GUID | Primary identifier for the requirement record. |
| Name | `cr5d6_name` | NVARCHAR(100) NOT NULL | Requirement title. |
| Description | `cr5d6_description` | MULTILINE TEXT NOT NULL | Detailed requirement narrative/use case. |
| Line Of Business | `cr5d6_line_of_business` | NVARCHAR(1000) | Business area owning the requirement. |
| Interaction Type | `cr5d6_interaction_type` | CHOICE | Interaction mode: Conversational, Autonomous, or Both. |
| User Count | `cr5d6_user_count` | INT | Estimated number of users impacted. |
| Estimated Time Saving | `cr5d6_estimated_time_saving` | INT | Estimated time saved per event/action. |
| Estimated Time Saving Frequency | `cr5d6_estimatedtimesavingfrequency` | CHOICE | Frequency basis for time-saving estimate (Hourly → Annually). |
| Estimated Cost Saving | `cr5d6_estimated_cost_saving` | MONEY | Estimated cost saving per event/action. |
| Estimated Cost Saving (Base) | `cr5d6_estimated_cost_saving_base` | MONEY | Base-currency value of estimated cost saving. |
| Estimated Cost Saving Frequency | `cr5d6_estimatedcostsavingfrequency` | CHOICE | Frequency basis for cost-saving estimate (Hourly → Annually). |
| Estimated Annual Minutes Saved | `cr5d6_estimatedannualminutessaved` | DECIMAL | Calculated annual minutes saved. |
| Estimated Annual Hours Saved | `cr5d6_estimatedannualhourssaved` | DECIMAL | Calculated annual hours saved. |
| Estimated Annual Days Saved | `cr5d6_estimatedannualdayssaved` | DECIMAL | Calculated annual days saved. |
| Estimated Annual Cost Saving | `cr5d6_estimatedannualcostsaving` | DECIMAL | Calculated annual cost saving. |
| Task Complexity | `cr5d6_task_complexity` | CHOICE | Complexity category (FAQ → Advanced Task / Unknown). |
| Agent Status | `cr5d6_agent_status` | CHOICE | Requirement status (New, In Review, Declined, Accepted). |
| Agent Status Reason | `cr5d6_agent_status_reason` | MULTILINE TEXT | Reason/explanation for current status. |
| Submitted By | `cr5d6_submitted_by` | NVARCHAR(1000) | Submitted-by display value. |
| Submitted By User | `cr5d6_submitted_by_user` | NVARCHAR(1000) | Submitted-by user reference/value. |
| Submitted By Contact | `cr5d6_submitted_by_contact` | NVARCHAR(1000) | Submitted-by contact reference/value. |
| Image | `cr5d6_image` | IMAGE | Optional image for card/profile display. |
| Image ID | `cr5d6_imageid` | GUID | Image asset identifier. |
| Recommend Technology | `cr5d6_recommend_technology` | CHOICE | Recommended platform (Agent Builder / Copilot Studio / AI Foundry). |
| Recommend Technology Reasons | `cr5d6_recommend_technology_reasons` | MULTILINE TEXT | Justification for technology recommendation. |
| Request Count | `cr5d6_request_count` | INT | Number of requests received for this requirement. |
| Primary Surface | `cr5d6_primary_surface` | CHOICE | Primary interaction channel. |
| Secondary Surfaces | `cr5d6_secondarysurfaces` | NVARCHAR(1000) | Additional channels/surfaces. |
| Knowledge Sources | `cr5d6_knowledgesources` | NVARCHAR(1000) | Knowledge/data sources used by the agent. |
| Task Systems | `cr5d6_tasksystems` | NVARCHAR(1000) | Systems the agent calls to execute tasks. |
| Build Skills | `cr5d6_build_skills` | CHOICE | Skill profile expected to build the agent. |
| Maintainer Skills | `cr5d6_maintainer_skills` | CHOICE | Skill profile expected to maintain the agent. |
| Time To Value | `cr5d6_time_to_value` | CHOICE | Delivery urgency (Unknown/Fast/Medium/Slow). |
| Value Hypothesis | `cr5d6_value_hypothesis` | CHOICE | Primary business value target. |
| Is Categorised | `lara_iscategorised` | BIT | Flag indicating whether the requirement has been categorised. |

## Choice Options

### cr5d6_agent_status
- `1` New
- `2` In Review
- `3` Declined
- `4` Accepted

### cr5d6_interaction_type
- `1` Conversational
- `2` Autonomous
- `3` Both

### cr5d6_task_complexity
- `1` FAQ
- `2` Knowledge
- `3` Simple Task
- `4` Advanced Task
- `5` Unknown

### cr5d6_estimatedtimesavingfrequency
- `1` Hourly
- `2` Daily
- `3` Weekly
- `4` Monthly
- `5` Quarterly
- `6` Annually

### cr5d6_estimatedcostsavingfrequency
- `1` Hourly
- `2` Daily
- `3` Weekly
- `4` Monthly
- `5` Quarterly
- `6` Annually

### cr5d6_build_skills
- `1` Unknown
- `2` Business User
- `3` Low-code Maker
- `4` Pro-code Developer

### cr5d6_maintainer_skills
- `1` Unknown
- `2` Business User
- `3` Low-code Maker
- `4` Pro-code Developer

### cr5d6_primary_surface
- `1` None
- `2` Teams
- `3` M365 Copilot
- `4` Internal Web Portal
- `5` Mobile App
- `6` Call Centre
- `7` External Web App
- `8` API-only

### cr5d6_recommend_technology
- `1` Agent Builder
- `2` Copilot Studio
- `3` AI Foundry

### cr5d6_time_to_value
- `1` Unknown
- `2` Fast
- `3` Medium
- `4` Slow

### cr5d6_value_hypothesis
- `1` Unknown
- `2` Cost Savings
- `3` Time Savings
- `4` Quality Uplift
- `5` Increased Revenue
- `6` Improved Customer Experience
