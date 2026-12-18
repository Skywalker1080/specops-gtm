# GTM v3.1 scoring rubric and bands

Use these fixed weights for every v3.1 run. Award the full value once when verified, otherwise zero. Save the value, evidence URL, check date, branch match and short observation for each check. Distinguish missing, inaccessible, ambiguous and confirmed mismatch. Follow the [routing rules](routing.md) before passing or enriching a site.

| Check | DDS | Factory | Required evidence |
|---|---:|---:|---|
| Google pin | 20 | 15 | Place ID, business name and full address match the specific Maps listing. A search URL or coordinates alone earn zero. |
| Website | 3 | 3 | Working official business website with verified ownership or affiliation. |
| Phone | 20 | 15 | Publicly listed business number attributable to this site. Record number and source. A directory relay earns zero. |
| Email | 2 | 2 | Published business email attributable to the business. Record address and source. |
| Site fit | 35 | 35 | Open the exact Google Maps listing in a browser. Record the category or listing details that establish the requested work here. For a factory, verify manufacturing at this address. Corporate offices and suppliers do not qualify. |
| Site photos | 20 | 20 | Personally inspect the site's photos in the Maps browser page. Record a visible detail supporting the activity, such as a repair bench or production equipment, and the photo link if available. A photo count, scraped caption or ambiguous storefront earns zero. |
| **Qualification maximum** | **100** | **90** | Score online evidence only. Follow the documented manual review path for unresolved checks. |

| Qualification band | DDS /100 | Factory /90 |
|---|---:|---:|
| Green | 95–100 | 85–90 |
| Yellow | 75–94 | 65–84 |
| Red | 0–74 | 0–64 |

Green starts at pin + phone + site fit + photos. Yellow starts at pin + phone + site fit. Website and email are optional. Band describes a score. Route describes what happens next. Keep pre-scoring exclusions unscored.

## Factory enrichment after Green qualification

Reserve 8 points for a verified named contact with current factory affiliation and role, and 2 for verified hiring at this specific plant. Use Firecrawl, then Clay, then other available public sources for remaining gaps. Verify identities, roles and plant matches against attributable evidence. Save the source, date and result of each lookup. Record published work contact details when available and never guess a person's email or number.

Keep qualification score /90 and band alongside enrichment points /10 and the updated total /100. For example, 85/90 Green plus a verified contact gives 93/100, still Green. Enrichment cannot promote Yellow. DDS ends at qualification.
