# GTM v3.1 routing decisions

Apply the first matching rule in order. Keep the raw observation, site ID, date, reason and evidence for every disposition. Assign bands using the [fixed rubric](online-scoring.md).

| Condition | Route and action |
|---|---|
| Confirmed duplicate or clear scripted scope exclusion in cleaning | Merge duplicate provenance into the surviving worksite or log the exclusion and matched rule. Preserve distinct branches. |
| Exact Maps listing has temporarily closed or permanently closed status | Immediately remove from active research before scoring. Save the specific status, link and date. “Closed now” describes opening hours and does not qualify. |
| No verified phone after lookup, even if pin is missing too | Degraded. Discard from the active run and record all missing fields for future runs. |
| Phone present, exact pin missing or unresolved | Research backlog. Retry the branch match on a later run. Optional website or email gaps do not affect this route. |
| Phone and pin verified, but the agent cannot complete Maps listing or photo verification | Manual verification by Pranav. This includes browser failure, unavailable photos and inconclusive visual evidence. Record exactly what remains unknown. |
| Browser review of listing and photos suggests a false positive | Manual verification by Pranav before exclusion. Show the specific mismatch at this address. |
| Phone, pin, site fit and photos all verified | Pass at Green. Enrich only Green factories. |

Send only the two manual-verification routes to Pranav. A Yellow or Red score alone does not trigger referral. Keep pending cases out of release. Follow the [human review procedure](human-review.md) for decisions.

## Reruns and promotions

Save each site's component scores, qualification band, route and reason under its run. Preserve prior snapshots. At the next run, match prior records by physical branch and prioritize Yellow cases using their unresolved check. Revisit missing-pin backlog separately. Only documented manual verification by Pranav or fresh evidence on a rerun can promote Yellow. Record reviewer or rerun ID, old and new score and band, and the evidence that resolved the check. If Pranav resolves an inaccessible or ambiguous check, attribute the finding to him separately from the online observation. Use the same weights and thresholds when rescoring.
