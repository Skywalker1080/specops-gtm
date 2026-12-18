# GTM workflow decisions

The original workflow design dates to 11 December 2026. The following branch checks apply to GTM v2 runs in every Indian hub from 12 December 2026, including supplied lists and refreshes.

## Hospital and automobile branch checks

**Step 0, source discovery.** For hospitals, pair the locality with biomedical engineering, equipment repair or facilities maintenance. Use facility directories to identify the hospital and its administration. For vehicles, open the manufacturer's service or workshop locator and search for the locality plus a task such as brake repair or electrical diagnosis. Record whether a locator result identifies sales, service or both. A general dealer list can help locate the service branch.

**Steps 1–2, route each physical address before enrichment.** Look at the establishment name, street address, source text and any existing field report together. Words such as “Apollo”, “medical”, “dealer” and “outlet” can also occur in a parent company name or an address landmark. Use the following decisions for the named premises.

| What the evidence establishes | Next action |
| --- | --- |
| Medicine shop, chemist or hospital pharmacy counter | Exclude the retail premises from Hospitals. If it identifies a hospital, resolve the hospital's own ID and administration contact separately. |
| Hospital facility identified at the address | Apply ordinary hospital qualification. Keep workshop status open until administration or branch evidence establishes what the biomedical or facilities team does there. Written approval is still required before recording. |
| Vehicle sales, spares or intake only, confirmed for this address | Exclude the outlet from automobile repair. Follow a referral to the actual workshop and qualify that address separately. |
| Vehicle dealer or showroom with possible service, or a listing that could be either a hospital or a pharmacy | Hold in research staging. Record the missing fact and where to check it. A map category, chain-wide offer or a nearby workshop pin is insufficient to publish this branch. |
| Dealer with branch-specific repair evidence | Advance to normal scoring. Examples include an official workshop listing at the same address or a dated field account of a repair in its bay. Record the source and address match. An identified workshop still needs task evidence for difficulty and scoring. |

Under the stable worksite ID (or staging key before ID resolution), record the disposition, reason, dated source or field report, and the question that would release a hold. For example, “Which address does your mechanic work at, and what was the last fault they repaired there?” Preserve the referral and both premises when the addresses differ.

**Steps 6–8, check the proposed publication.** For each affected category and hub, reconcile every proposed new or refreshed site against the dispositions and active Atlas reports, including aliases at the same premises. Keep excluded sites and unresolved retail candidates out of enrichment, workbook handoff and publication. If evidence conflicts with an active report, route it to HQ for review before republication. If report access is unavailable, stage the affected rows and record the outstanding check. Verify released IDs in the live hub directory after publication.

**Step 9, measure the next run.** By hub and category, count distinct candidates reviewed, confirmed retail exclusions, retail holds and eligible branches published. Once field outcomes arrive, report confirmed retail misclassifications divided by distinct published sites field-checked in that batch. Show the numerator and denominator, and mark hubs with zero checks as unassessed. Trace misses back to the source and sample held sites for evidence of genuine workshops.

## Seven agreed categories

Use the requested subset for each run. The examples below guide searches and scoring. They are not mandatory filters.

| Category | Scope and promising search signals |
| --- | --- |
| **Factories (flagship)** | Small and medium manufacturing units only. Look for machinery, multiple processes, fabrication, testing or maintenance. Keep unknown sizes for verification. |
| **Repair shops and garages** | Automotive, two-wheeler, electronics, appliance, AC and machinery repair. Look for authorised service branches such as Royal Enfield, Honda or KTM, specialist independents, diagnostic equipment, machining and overhaul work. Distinguish full workshops from puncture-only outlets. |
| **Restaurants and cafés** | Include bakeries, commercial kitchens and cloud kitchens. Large restaurants and cafés are promising. Look for on-site baking, preparation from scratch or several cooking stations. |
| **CNC machining** | CNC, VMC, HMC, turning and milling. Look for custom jobs, programming, setup and first-piece checks. |
| **Precision tool rooms** | Die, mould, fixture and tooling work. Look for custom development, precision fitting and rework. |
| **Wet labs** | Private materials, quality control, testing and calibration labs. Check the testing address and relevant NABL scope. Flag clinical diagnostics for scope review. |
| **Hospitals** | Hospitals and multispecialty facilities. Check NABH accreditation and seek evidence of a separate biomedical or facilities workshop. Prior written approval is required for recording. |

Field teams report strong results from garages and restaurants and limited success with CNC so far. Use this feedback to guide research effort while retaining all requested categories in discovery.

## Step 0 — Source discovery

Given a location and the requested categories, use web search to find public directories, registries, association lists and other publicly available business lists. Check existing entries in the GTM Source Atlas for local coverage and add missing sources.

**Output:** A deduplicated list of source URLs or documents for Step 1. Record the geography and categories each covers, what was accessible and any gaps to revisit.

## Step 1 — TAM discovery

**Maximize recall.** Capture as close to 100% of the local total addressable market (TAM) as possible. Public sources cannot prove complete coverage.

1. Search every available Step 0 source for the requested location and categories. Use synonyms, local names and task terms to widen the search. Log unavailable sources for another pass.
2. Apply light filters. Set aside only confirmed mismatches in geography, category, physical premises, operating status, activity at that branch or factory size. For the current factory search, include small and medium factories and retain unknown sizes for verification. Exclude confirmed large factories.
3. Merge proven duplicates. Keep distinct branches separate and tag overlapping categories on the same worksite. Retain uncertain candidates with their open questions. Keep source references and reasons for exclusions.
4. Update the cumulative master list each day. Add new sites, revisit coverage gaps and reopen earlier decisions when evidence changes.

**Output:** One master list of potential worksites, including unresolved candidates, for Step 2. Missing contacts, limited online presence, unknown task difficulty or unconfirmed permissions do not disqualify a site here.

## Step 2 — Deduplicate, research and score

Run one qualification pass per worksite.

1. **Deduplicate across all categories.** Compare the current batch with existing leads using names, aliases, addresses and branch evidence. Preserve existing IDs and history. Keep separate premises distinct and investigate ambiguous matches before merging.
2. **Research the branch.** Use Google Maps descriptions, reviews, photos, public directories, official sites and accreditation records. A website is optional. Look for evidence of the work people do and decisions they make using the [universal guide](specops-gtm-guide.html). Size, equipment and brand affiliation are clues. Record what remains unverified.
3. **Score once and route.** Save the category, supporting sources, score breakdown, classification and next field question under the worksite ID. A field worker can confirm or correct uncertain claims in Field Atlas. Reassess when evidence changes.

### Online scoring design

| Signal | Maximum points |
| --- | ---: |
| Business type and category fit | 30 |
| Scale and infrastructure appropriate to the category | 25 |
| Evidence of skilled services or processes | 30 |
| Brand affiliation, specialisation or accreditation | 15 |
| **Total** | **100** |

Use **High** for 75–100, **Medium** for 40–74 and **Low** for 0–39 when evidence is sufficient. Use **Unverified** when the available information cannot support a fair classification. Keep low and unverified leads for review. Discard only confirmed mismatches or exclusively excluded work.

For online qualification, a current, relevant, branch-matched NABL lab accreditation or NABH hospital accreditation is sufficient to advance for verification. It does not establish task difficulty, grant recording permission or automatically earn a High score.

This design is for the future skill revision. The [current A–F rubric](../LEAD_SCORING.md) remains in force until updated. Do not combine the two scores. Category-specific point awards and field checkboxes remain to be defined.

## Step 3 — Business enrichment

For advancing sites, verify the branch name, address, business phone and email, website or social profiles, hours, services and GST number where available. Cite each field. Match the premises to a map pin, record coordinates and flag unresolved locations. Keep shared contact channels on the business record.

## Step 4 — Decision-maker discovery

Identify who can sign, who can make an introduction and who performs the work. Check each person's affiliation with the branch. Keep signing authority unconfirmed until verified.

## Step 5 — People enrichment

Verify names, roles, public professional profiles, work phones and emails. Cite each channel, label routed contacts and leave unsupported fields blank. Link each person to the correct worksite.

## Step 6 — Gap closure and quality assurance

Revisit missing contacts and pins. Register new sources, reconcile IDs, rescore affected sites and enrich newly advancing sites. Validate the Sources, Businesses and People tables, links and evidence. Preserve existing operator history.

## Step 7 — Database publication

Reconcile city and national IDs. Publish the batch and hub assignments in one transaction under the project publication rules. Preserve operator progress and stronger evidence. Record refreshes and reconcile committed counts.

## Step 8 — Field Atlas verification

Check the production Lead updates page for new and refreshed counts, IST timestamp and assigned worksite links. Check hub visibility, queues, contacts and map pins against the staged records.

## Step 9 — Reporting and learning

Deliver the validated workbook and run report. Reconcile discovery, duplicates, qualification, contact coverage, pins and publication by city and category. Distinguish staged, committed and app-verified counts. Feed field findings back to Steps 0–2.

## Field feedback for Steps 0–2

The feedback loop is agreed. The questions below are proposed for Field Atlas. Show follow-ups only when relevant. Allow unknown and distinguish direct observation from a staff account or a missed visit.

| Step | Ask the operator | How to use the answer |
| --- | --- | --- |
| 0 · Sources | For a site found outside the list, how did you find it? Which local name, directory, referral or cluster helped? | Check for a missing source or search term. Keep referrals distinct from public listings. |
| 1 · Coverage | Was the listing correct, missing, duplicated, moved, permanently closed or the wrong type of business? For a missed site, capture name, locality or pin and category. | Match against discovery and exclusion history. Fix source gaps, search coverage, mistaken merges or over-strict filters. A business missing from the field queue may already be in the master list. |
| 2 · Task quality | What job happened here? What did the worker notice, decide and check? Mark Hard, Medium, Easy or Unknown. Does it recur? | Compare the actual task with the original online prediction. Record which clue was accurate or misleading. Keep routine excluded tasks separate. |
| 2 · Visit outcome | Could the team record? If not, was the issue task fit, timing, access, consent, camera view or something else? | Separate a weak task from a strong site that declined or needs another visit. Never treat a refusal as evidence of easy work. |

Automatically retain worksite ID, hub, date, original source IDs, online signals and pre-visit score when available. Link later recording and accepted-hour outcomes from operations. Preserve the original prediction when rescoring.

Review distinct sites by hub, category and source. Compare confirmed hard-task sites against sites where difficulty was assessed. Report unknowns separately. Track recording conversion and accepted hours separately from task quality. Check a small rotating sample of Low and Unverified leads alongside priority leads to find missed opportunities. Use field examples to test changes before adjusting source priorities, filters or scoring weights.

## Deferred decision — Sources by category

Decide which sources to check first and which to use for gaps for each category. This can be the final workflow design task. Once agreed, those choices will guide Step 0 at the start of every run.

Use the seven categories above. No category-specific source list or ranking has been approved yet.
