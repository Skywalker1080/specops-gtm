# Field Atlas changelog

## Baseline · 2026-12-09

Private Next.js directory with hub manager and HQ sign-in, assigned lead maps and visit briefs. The SQL in `db/` records the app's hub schema, allocation query and access functions. The existing city and national lead datasets are managed in Supabase. Local workbook exports, optional coordinate overrides and credentials are excluded from Git.

Keep subsequent app changes and their SQL in the same commit. Record user-visible changes here. Apply schema additions before deploying app code that depends on them.

## Lead progress · 2026-12-09

Managers can update assigned leads from a visit brief or the Lead progress page. HQ can filter assignments by hub and stage and inspect timestamped changes. Apply `db/lead-progress.sql` before deploying this version.

The source schema reference in `db/source-schema-reference.sql` captures columns, constraints and view definitions for the ten upstream city and national relations. Use it to review schema changes alongside the application migrations.

## Inline stage updates · 2026-12-09

Worksite map and Lead progress now share tab navigation. Managers can save a stage by selecting it in the list, stay in the current filtered view, and open History for the full change record.

## Chhatarpur, Tonk and nationwide map coverage · 2026-12-09

The national map labels Chhatarpur and Tonk as hubs. The two expanded city workbooks supplied 185 businesses and 74 contacts. Eight matching hospitals use their existing national IDs. Visit briefs include published workbook email addresses.

City maps group leads that share a location. Dashed markers represent approximate postal areas, localities, cities or states. Field staff can search the published address from an approximate marker. Worksite pins retain coordinate-based directions. The December backfill matched Overture Maps listings and used GeoNames for approximate areas. Geography references are bound to the original lead name and address so edited leads do not silently retain a stale match.

Apply `db/lead-map.sql` before deploying this version. Production verification covered hub marker counts, named contact email display and the signed-out directory response.

## Nearby leads · 2026-12-09

Managers can view worksites in other registered hub cities within 60 km of their hub centre, sorted by straight-line distance. The nearby brief displays ownership and directions. Approximate area markers are excluded. HQ can preview each hub. Apply `db/nearby-leads.sql` before deploying.
