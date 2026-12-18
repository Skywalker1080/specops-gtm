# SPEC OPS GTM

SPEC OPS collects egocentric data, or first-person recordings of ordinary skilled work, for major tech companies that train physical AI models.

We work on the SPEC OPS GTM team. We find and qualify leads across India and manage relationships with well-connected people who can introduce us to more leads.

## Lead-finding skills

Use `gtm-v2` for standard lead runs and `specops-leads-playbook` for legacy workbook runs. Follow the selected skill for the workflow and required reading.

For v3 or v3.1 requests use the [gtm-v3 skill](.agents/skills/gtm-v3/SKILL.md). Follow its [fixed scoring bands](docs/gtm-v3/online-scoring.md) and [routing rules](docs/gtm-v3/routing.md), including its narrower manual review queue.

Include a Green, Yellow and Red count table in GTM run reports. For Jaipur DDS second passes, recheck Yellow sites for promotion using the fixed rubric. Keep unresolved Yellows in research follow-up. Send Pranav only Red cases that meet the manual-verification gates.

For other workflows, finish lead research with a human review before publication. Send Pranav a deduplicated list in the current conversation of every unverified, yellow or red prospect. Include the score, address, Google Maps link or missing pin, sources, available contacts, open question and proposed action. Use the run’s bands. For Trichy DDS, yellow is 45–69 and red is below 45. Record his findings separately from online evidence, revise scores and check duplicates before releasing approved sites. Count feedback already provided as review and keep unanswered cases pending. See [the review procedure](docs/gtm-v3/human-review.md).

## Factory outreach

For pipeline setup, sending and tracking, follow the [HubSpot workflow](docs/outreach/hubspot.md). Supabase remains the lead source. HubSpot tracks contacted factories only.

For egoMOM outreach, use the [specops-outreach instructions](.codex/agents/specops-outreach.toml) and [message template](docs/outreach/factory-first-contact.md). When the user asks to run specops-outreach, invoke that project agent if available. Otherwise apply the same instructions directly. Research and drafting do not authorise sending.

Before drafting egoMOM cold emails or LinkedIn messages to factory owners, read and follow the [factory outreach framework](docs/egomom-factory-outreach.md). Research all five context layers, then use the four steps in order and keep each message under 100 words.

## Current lead categories

- **Repair shops** — Skilled bench or vehicle repair.
- **Wet labs** — Private QC and materials labs. Pharma and biotech require prior written approval.
- **Hospitals** — Research biomedical equipment or facilities workshops. Recording requires prior written approval.

## Project docs index

Open the docs relevant to the task or required by the selected skill.

- [SpecOps GTM field guide](docs/specops-gtm-guide.html) — Read before lead runs for sourcing, task qualification, site approvals, and recording rules.
- [Factory referrals and hard tasks](docs/factory-hard-task-guide.md) — Identify suitable factories, understand what qualifies as a hard task, and ask for a site introduction.
- [What to record by workplace](docs/specops-what-to-record-by-workplace.md) — Check skilled tasks to record and routine work to exclude by workplace.
- [SpecOps GTM workflow](docs/specops-gtm-workflow.html) — See the lead pipeline from source discovery through publication and review.
- [GTM workflow decisions](docs/gtm-workflow-decisions.md) — Look up agreed categories, branch checks, research decisions, and publishing steps.
- [Hub Operation Workflow](docs/specops-hub-operation-workflow.txt) — Look up hub roles, onboarding, daily operations, data flow, payments, and escalation.
- [How to set up a new SPEC OPS city](docs/city-setup/how-to-set-up-a-new-spec-ops-city.md) — Get the short checklist from choosing a City Lead to launching the hub.
- [SPEC OPS rate cards](docs/specops-rate-cards.md) — Check DDS and factory pay by role and see which referral rates are pending.
- [SPEC-OPS visual design guide](docs/spec-ops-visual-design.md) — Read when creating or revising a project visualization.
