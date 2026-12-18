# GTM v3 · Supabase publication checks

Checked against production on 16 December 2026 for the Trichy DDS release.

## Before ingestion

Check the live schema, triggers, manager and current hub update number. Reconcile the approved worksite IDs against both source directories, hidden reports, timing history and existing assignments. Keep a dated snapshot and the exact approved ID list.

### Google Maps destination check

1. Open the individual branch listing. Match its name and plot or street address, using signage, phone or a first-party link where needed. Save the Google Place ID when available, listing URL, coordinates, status text and check date. A search results page can contain several businesses. Apply temporary or permanent closure notices only to the matched listing. “Closed · Opens Friday” describes business hours.
2. Check for shared coordinates and repeated IDs across the batch and Atlas. Two businesses may share a pin. Verify each listing separately. A repeated Place ID across different branches needs review. Preserve the original coordinates and flag an uncertain entrance.
3. Use the [Atlas link builder](../../field-atlas/lib/map-links.js) for the release preview. Pair the business name and branch address with `query_place_id` for search and `destination_place_id` for directions. If no Place ID is available, verify the exact coordinate route separately. Run `node --test field-atlas/tests/map-links.test.mjs` from the project root to check link construction.
4. Open **Get directions** for each proposed site and compare the destination name and branch address with the listing. Record the tested URL, resolved destination and outcome. Hold a different business, unresolved branch or inaccessible destination outside release. For v3.1 apply the [routing rules](routing.md) to the underlying issue. For other workflows use [human review](human-review.md). After release, compare the deployed links with those tested and recheck differences. Report any skipped checks.

Pune example • Aakar Foundry and Ampco metals share a marker. Aakar’s Place ID paired with coordinates opened Ampco. The same ID paired with Aakar’s name and address opened Aakar. A correct destination alone does not confirm the factory gate.

### Timing records

The live timing table is `field_hubs.lead_timing`, keyed by `(city,id)`. The column name is `updated_at`. The live schema had no `updated_ai` column. Set a distinct transaction-local `specops.batch_id` before inserting the source records. Reuse the same batch ID for transactions belonging to one run. Do not directly populate the timing table.

| Field | How it is populated |
| --- | --- |
| `ingested_at`, `batch_id` | The first fresh source insert records statement time and the supplied batch ID. Without a supplied ID the default is transaction based. |
| `updated_at` | A write to `city_field_leads.businesses` or `national_field_leads.directory` records the source write time. A scoring-only change does not advance it. Preserve unknown legacy ingestion times. |
| `first_published_at`, `publication_batch_id` | A new assignment logged as new in the hub update records the first publication time and the transaction identifier with a `tx-` prefix. |

## Field Atlas visibility

For the deployed action queue, use the exact outreach decisions `Priority outreach`, `Qualification call` or `Targeted verification`, as appropriate. For Trichy DDS, research labels Priority and Verify mapped to Priority outreach and Targeted verification. A research hold stays outside this release. These labels describe next steps only.

Check the source records, scoring, locations, hub assignments, update items and timing rows in the transaction. After commit, compare the live hub's full directory and action queue with the manifest. Check marker coordinates, contact details, detail links and descending scores. A site can appear in the directory and update history while absent from the queue. Recheck deployed behavior when the app changes.
