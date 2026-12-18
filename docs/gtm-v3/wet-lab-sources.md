# Wet labs in India · proposed sources for GTM v3 beta

15 December 2026 · Source planning only · [Machine-readable source register](wet-lab-sources.json)

**Start with private sites that actually perform quality control or materials testing.** Search independent providers and in-house plant labs in parallel. Check calibration as a separate adjacent category. Count a site once even if it has multiple scopes. The objective is to find as much of the eligible market as possible. An all-India denominator for private, unlisted benches is unknown.

## What the field team needs

The target is first-person footage of ordinary skilled work. Look for a technician making a hands-on choice and checking its result. Examples include preparing an industrial sample, setting up a measurement, diagnosing an instrument problem or investigating an unexpected reading. A routine intake desk, automated printout or repeated labelling alone offers little evidence of that work.

| Group | Treatment |
|---|---|
| Private materials and industrial QC | Prioritise independent labs and in-house departments. Include physical and chemical testing. Label wet preparation, dry materials work and unknown bench type separately. |
| Calibration, instrument and mechanical labs | Keep a separate count. Check the actual bench and technical judgement. Do not report the entire segment as wet chemistry. |
| Water, environmental, food and agricultural labs | Look for private physical or chemical QC. Verify the performing location. Keep public institutions and inspectors as sources of referrals only. |
| Clinical diagnostics, pathology and sample collection | Exclude patient-only testing. Follow an industrial sample counter to its performing lab. A separately evidenced eligible branch can be reviewed on its own. |
| Pharma and biotech | Hold outside routine discovery and release pending prior written approval. |
| Offices, resellers, government facilities and teaching labs | Keep outside the private-site total. Confirm claims of a separately operated private lab before including it. |

**First field question** — “At this address, what did your technician most recently have to adjust or investigate, and how did they know the result was right?” Follow up on normal frequency, next shift, who can approve access and whether hands and instruments can be seen without records, sample identifiers or bystanders. Recording requires signed site permission and individual consent. A directory entry establishes neither consent nor difficulty.

Read the [field guide](../specops-gtm-guide.html), [workplace guide](../specops-what-to-record-by-workplace.md), [branch rules](../gtm-workflow-decisions.md) and [existing score examples](../../LEAD_SCORING.md). These are proposed discovery signals. The v3 qualification criteria and scoring rubric remain open.

## How to use the register

The 36 entries below include different passes over the same registry, status checks, examples and search channels. They are not 36 independent lists. Source IDs are stable within this proposal. Create separate evidence IDs for each actual page used in a run. Save filters, page, accessed date and failures.

- **Open** means the live page, list or search interface was retrieved. Completeness of results was not tested.
- **Dated** means a document was inspected. Check the issuing body for a newer version.
- **Indexed** means web search showed the content. Direct access or extraction remains unverified.
- **Prior run** identifies an input used in the Sikar work. **Proposed** denotes an untested channel or a failed fetch.

### 1. Enumerate independent labs and check current status

Start with W01 and W04. Run W02 separately and cross-check W03. Use W05, W35 and W36 to check status. Follow the [NABL homepage](https://nabl-india.org/) for the newest notices. A relevant current scope tied to the branch justifies verification. Unaccredited sites can still qualify with independent evidence.

| ID | Source | Access | What to check | Main limitation |
|---|---|---|---|---|
| W01 | [NABL testing](https://nabl-india.org/lab-accreditation/) | Open | Search India by state, city, postal code and material. Run an unfiltered district pass via its towns and postal codes before keyword searches. Read the facility type, active status, address, certificate and exact scope. | Start with private chemical and industrial materials testing. One certificate can span activities. Site and mobile testing need a confirmed local base. |
| W02 | [NABL calibration](https://nabl-india.org/lab-accreditation/) | Open | Run the Calibration field separately. Look for work at a permanent instrument bench and match it to the actual operating address. | Count as adjacent until the work is confirmed. Keep mobile-only service and instrument dealers separate. |
| W03 | [QAI Centre for International Accreditation](https://qai.org.in/service/cia/) | Open | Search the testing laboratory list for India and inspect the city, validity, certificate and scope. Cross-match NABL. | Foreign and other accreditation categories appear. Use only relevant industrial scopes. |
| W04 | [BIS LIMS recognised labs](https://lims.bis.gov.in/home/labs/) | Open | Search by lab, product, Indian Standard and address. Capture lab code and capability. Check the withdrawal list before assigning current status. | Separate private testing sites from BIS, university and government facilities. |
| W05 | [BIS derecognised labs](https://lims.bis.gov.in/home/derecognized_labs/) | Open | Check each BIS hit for withdrawal or a changed identity. Find any newer scope. | Status check only. Derecognition alone does not prove closure. |
| W35 | [NABL suspensions](https://nabl-india.org/wp-content/uploads/2026/12/List-of-Suspended-Labs-as-on-02-12-2026.pdf) | Dated | Compare certificates against the 2 December 2026 snapshot and use the latest list from the NABL homepage on each run. | Review any reinstatement and current scope. Status check only. |
| W36 | [NABL withdrawals](https://nabl-india.org/wp-content/uploads/2026/12/Withdrawal-of-Accreditation-as-on-02-12-2026.pdf) | Dated | Check the 2 December 2026 snapshot and its successor. Search for a replacement certificate at the same premises. | Status check only. Preserve historical aliases without counting the site twice. |

### 2. Add specialist directories by local industry

Use the applicable sector sources for each industrial cluster. Check superseding notices, including the [ZDHC laboratory finder](https://knowledge-base.roadmaptozero.com/hc/en-gb/articles/26538651886621-Where-can-I-find-a-ZDHC-Approved-Wastewater-Laboratory-to-test-my-wastewater).

| ID | Source | Access | What to check | Main limitation |
|---|---|---|---|---|
| W06 | [BIS assaying and hallmarking centres](https://huid.manakonline.in/MANAK/AHCListForWebsite) | Open | Filter state and district. Match the centre at its own address and seek evidence of actual assay work. | Jewellery shops, intake points and routine marking alone do not qualify. |
| W07 | [BIS suspended or cancelled centres](https://huid.manakonline.in/MANAK/AHCSuspendCancelledAppsForWebsite) | Open | Compare centre IDs and current recognition before counting an assay branch. | Status check only. Treat contradictions as unresolved. |
| W08 | [MoEFCC environmental labs](https://moef.gov.in/environmental-labs) | Open | Search recognition notices for company names, towns and testing addresses. Check dates and corroborate the current branch and industrial scope. | A notice may be historical. Exclude public facilities and field collectors from private bench totals. |
| W09 | [Jal Jeevan Mission WQMIS](https://ejalshakti.gov.in/WQMIS/Main/location_lab) | Open | Map water testing by state and district. Look for private operators and local testing partners with their own facilities. | Public facilities are useful for mapping supply. Require direct private-site evidence before advancing. |
| W10 | [FSSAI food testing labs](https://fssai.gov.in/docs/food-law/advisory/Validity%20order%20dated%2004.12.2026%20%28with%20list%20of%20laboratories%29.pdf) | Dated | Use the 4 December 2026 list as a baseline. Replace with the latest validity order. Filter to physical and chemical food QC at private premises. | Check chemical validity independently. Exclude clinical and biological-only scopes. |
| W11 | [APEDA iTrack recognised labs](https://itrack.apeda.gov.in/MasterReport/ModuleVsProductForWeb.aspx) | Open | Check product-specific and general laboratory lists for private analytical testing. Retain address, scope and expiry. | A sampling authorisation alone is insufficient. Reconcile overlaps with FSSAI and NABL. |
| W12 | [ZDHC wastewater lab list](https://downloads.roadmaptozero.com/output/WW-labs) | Dated | Use India rows to find textile and leather supply-chain testing branches and company aliases. Seek the latest list before using approval status. | Retrieved edition stated validity through 30 November 2026. Treat it as historical. |
| W13 | [NABL temporary site laboratory scheme](https://nabl-india.org/temporary-site-laboratories/) | Open | Use the construction scheme terminology to search contractors, public project documents and active job sites for private material QC benches. | This describes a programme. It is not a site roster. Confirm that the laboratory is still at that project. |
| W14 | [Ready Mixed Concrete Manufacturers’ Association](https://rmcmaindia.org/members.php) | Indexed | Find producers and follow each corporate listing to local batching plants and proof of in-house materials testing. | An association address can be a head office. A batching plant may outsource all QC. |
| W15 | [BIS refinery licence page](https://www.bis.gov.in/refineries/?lang=en) | Open | Follow the licence list for refineries, then check the refinery location and private assay activity. | Do not infer an on-site laboratory from a licence. Cross-check W06. |

### 3. Find labs that trade under the factory name

Run alongside the lab registries. Start with the [factory list](factory-sources.md), including state and industrial-estate sources. Require plant-specific evidence of in-house work before counting a lab.

| ID | Source | Access | What to check | Main limitation |
|---|---|---|---|---|
| W16 | [DSIR industrial R&D directory](https://www.dsir.gov.in/static/uploads/2025/11/52f958662514cd533f9daab221e5572b.pdf) | Dated | Use the 2025 directory to identify private industrial units. Check each unit’s plant address and current quality or materials work. | Industrial R&D includes design offices. Recognised units are only a subset of in-house labs. |
| W17 | [BIS Manakonline licence search](https://huid.manakonline.in/MANAK/ApplicationLicenceRelatedrpt) | Open | Use product standards, district, firm address, validity and brand to locate manufacturers. Look for a quality page or technical vacancy tied to that plant. | A licensed product does not establish an in-house testing team. |
| W18 | [FoSCoS FBO search](https://foscos.fssai.gov.in/) | Open | Check food manufacturing premises found in industrial lists. Follow manufacturers to plant-specific physical or chemical QC evidence. | Retailers, warehouses and third-party testing arrangements are common. |
| W19 | [MSME district industrial profiles](https://dcmsme.gov.in/Districts_Industrial_Profiles.aspx) | Open | Map industrial estates, specialisations and smaller towns before searching. Update place names and boundaries. | Older district profiles guide geography only. |
| W20 | [Operational special economic zones](https://sezindia.gov.in/operational-sez) | Open | Identify zones and their sector focus. Find the operator or development commissioner’s unit directory and screen tenant plants. | Zone addresses and service offices are not testing branches. |
| W21 | [OCMMS industrial consent dashboard](https://ocmms.nic.in/OCMMS_NEW/deshboardIndTypeMOF.jsp) | Indexed | Check industrial sectors and states. Use the relevant state board’s consent listings to identify units and search for environmental or product QC evidence. | Sector totals cannot be converted into lab counts. Confirm who operates each bench. |
| W22 | [Rajasthan SPCB unit lookup](https://rspcbmis.environment.rajasthan.gov.in/ONLINECONSENT/OnlineStatus_FindID.aspx?HeaderId=2&MenuId=70) | Indexed | Resolve Rajasthan industrial unit names and IDs. Repeat using the local state board outside Rajasthan. | A lookup requires a starting name or ID. Verify active testing separately. |
| W23 | [State factory registers and industrial estates](https://rajfab.rajasthan.gov.in/RajFabPublic/RunningFactoryDetail.aspx) | Prior run | Use the local equivalents of RajFAB and RIICO. Search each plant for materials testing, quality laboratory, instrumentation or calibration staff. | The current direct fetch of RajFAB failed. Track allocated plots separately. Reuse existing factory IDs where the lab shares the same premises. |

### 4. Reach smaller providers and unlisted branches

Use original pages and real branch addresses. A profile, search result and map card for one worksite yield a single potential site.

| ID | Source | Access | What to check | Main limitation |
|---|---|---|---|---|
| W24 | [Association of Indian Laboratories](https://aoil.in/) | Open | Use association, event and chapter information to find member names or referrals where published. Check ownership and discipline. | Mixed membership. No complete public member list assumed. |
| W25 | [SGS India directory](https://www.sgs.com/en-in/office-directory?Location=India) | Open | Use as a model for branch searches across testing chains. Check individual labs independently of sales offices. | One chain is only an example. Confirm the services performed in each city. |
| W26 | [IndiaMART material testing services](https://dir.indiamart.com/jaipur/material-testing-services.html) | Indexed | Search material-specific testing services and calibration by town. The example is Jaipur. Check manufacturer and service-provider pages. | Equipment sellers, paid placement and nationwide service areas can distort location. |
| W27 | [Justdial soil testing](https://www.justdial.com/Sikar/Soil-Testing-Services/nct-10579805) | Indexed | Run local-language searches for soil, building materials, metals, water and calibration. The example is Sikar. | Nearby cities appear in results. Confirm the physical branch and separate agricultural from civil work. |
| W28 | [TradeIndia metallurgical testing](https://www.tradeindia.com/business-services/metallurgical-testing-services.html) | Indexed | Search for independent metals, materials and calibration services by city. Follow each company to the performing address. | Separate inspection brokers and equipment suppliers from operators. |
| W29 | [ExportersIndia testing listings](https://www.exportersindia.com/spectro-testing-4000208/) | Indexed | Use the linked Jaipur service-provider profile as a pattern. Search by material, lab service and local language. | Company profiles may describe work delivered by a different branch. |
| W30 | [Google Maps](https://www.google.com/maps) | Prior run | Search every estate, industrial corridor, market and town with multiple work terms. Check branch address, signage, photos and phone against other evidence. | Partial matches and service areas can suggest a different city. Save only a matched premises pin. |
| W31 | [Google Search](https://www.google.com/) | Proposed | Run local and regional-language searches on plant pages, quality manuals, test reports, recruitment, professional associations and public contracts. | Cite the actual page. Look for recent evidence and check the issuing address. |
| W32 | [Firecrawl Search](https://www.firecrawl.dev/) | Prior run | Repeat targeted queries for missed estates, alternate company names, technical vacancies and hard-to-find PDF lists. Log retrieval status. | A search result replicated by two engines is one observation from the same publisher. |
| W33 | [Central Public Procurement Portal](https://eprocure.gov.in/eprocure/app) | Proposed | Look for awarded work naming third-party material testing firms. Repeat on state procurement sites and PWD panel lists. | Direct portal fetch failed. Check award and current site. A tender invitation alone is not proof a bidder operates a lab. |
| W34 | Plant and instrument service referrals | Proposed | Use existing field notes and authorised introductions from local industry bodies, calibration providers and QA managers to surface private benches with no web presence. | Ask where the work is performed. Obtain permission before contacting anyone. |

## Coverage plan for a hub

1. **Map the search area.** Record the city boundary, industrial estates, adjoining towns in scope, postal codes and spelling variants. Search by state for misfiled branches and filter by the actual address. Keep outlying results separate.
2. **Build a grid.** Use one row per locality × work type × approved source family. Record the search, filter, pages available and pages reviewed, date, raw hits, additional distinct sites, unresolved results and access issues. Mark no matches, inaccessible and unsearched separately.
3. **Run complementary searches.** For each row combine local names with the terms below. Repeat in regional languages. Search by product as well as service. Investigate named testing subcontractors in public reports and quality manuals.
4. **Match the premises.** Compare company names, former names, address, unit number, phone, domain, map ID, certificate and scope. Multiple accreditations can belong to one bench. Distinct premises of a chain stay separate. Reuse a factory ID and add a lab category if both are at the same site.
5. **Audit gaps.** Recheck a sample of known eligible sites without seeding names. Look for blind spots by comparing independent directories, manufacturer lists and local search. Revisit each empty industrial cluster with a different method. Track missing web presence and offline referrals separately.
6. **Report honestly.** End after the planned passes and a gap pass with no material additions, or state the limit reached. Record confirmed eligible, adjacent, unresolved, rejected and field-ready separately. Exact map pins are required for field release. Missing pins remain in the research pool.

| Work type | Example terms to combine with the locality or plant |
|---|---|
| Construction and civil | material testing laboratory, concrete QC, soil investigation, bitumen testing, cement lab, aggregate testing, RMC quality engineer |
| Metals, minerals and jewellery | metallurgical laboratory, alloy analysis, foundry quality lab, mineral testing, assay centre, hallmarking laboratory |
| Consumer and industrial materials | textile testing, dye house colour matching, polymer testing, rubber lab, coatings QC, ceramic testing, lubricant analysis, paper quality lab |
| Water and food | industrial water analysis, effluent testing, private water laboratory, dairy quality control, edible oil testing, food chemical analysis |
| Hidden plant benches | company name + in-house laboratory, plant quality control, laboratory technician, instrument troubleshooting, test certificate, lab manager |
| Adjacent calibration | metrology lab, calibration laboratory, instrument calibration, dimensional inspection lab |
| Example Hindi terms | सामग्री परीक्षण प्रयोगशाला, मृदा परीक्षण, जल परीक्षण, धातु परीक्षण, गुणवत्ता नियंत्रण प्रयोगशाला, अंशांकन |

## What to measure

| Measure | Calculation or interpretation |
|---|---|
| Search completion | Completed applicable grid cells divided by planned applicable cells. Include blocked cells in the denominator. |
| Registry coverage | Reviewed in-scope rows divided by the stated total for that exact registry, date and filter. Report unknown if the total is unavailable. |
| Known-site recall | Independently rediscovered eligible benchmark sites divided by all eligible benchmark sites. Record how benchmarks were selected. |
| Source contribution | Unique new branches per source in a recorded search order, plus sites seen only in that source. Deduplicate mirrored records. |
| Remaining uncertainty | Count unresolved premises, missing addresses, inaccessible lists, hidden in-house teams and unverified on-site activities. |

Even 100% completion of the approved search grid cannot establish 100% TAM coverage. Report the observed eligible count as a lower bound alongside the unresolved pool. Neither an estimate of all Indian labs nor a lead scrape was part of this planning exercise.
