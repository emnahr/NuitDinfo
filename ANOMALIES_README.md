# THE TIME FRACTURE — Jury Notes

## Project presentation

The existing site is a React/Vite digital museum. The mystery is integrated into its historical timeline and future-era chapters, with an optional CHRONOS Archive opened from the existing fixed year navigator. The museum remains explorable without collecting clues or submitting a theory.

## Central mystery

The records imply that the museum is carrying traces from multiple versions of its timeline. The investigation never labels those versions for visitors. It asks them to compare dates, copies, access records, and revisions.

## Anomalies and discovery

| # | Anomaly | Website location | Discovery and narrative role |
|---|---|---|---|
| 1 | The Premature Record | CHRONOS Archive → Timeline → Access Ledger | The ledger is viewed at fictional 14:29 but lists an archive opening at 14:32 and restricted-document access at 14:36. Following the restricted-document entry opens its record and confirms the note. It suggests the system is receiving a later event. |
| 2 | The Missing Day | CHRONOS Archive → Timeline → 2042 sequence and sealed Field-18 report | The public sequence has no 18 May entry; the separate report describes an inspection at 06:40. Either comparing the empty date or filing the report collects the evidence. Consequences remain after an omitted event. |
| 3 | Two Histories, One Event | CHRONOS Archive → Evidence → 17B-1 and 17B-2 | Inspect both V-04 verified copies to collect the comparison. They place event 17B at different locations and on different days. The archive permits both incompatible records to remain valid. |
| 4 | The Memory of Tomorrow | Museum → 2025–2030 entry desk; receipt in CHRONOS Archive → Timeline | Before either entrance is selected, the entry desk says the eastern route is already on file. Selecting East or West files the route; the archive can later retain the receipt. The prediction and subsequent choice connect to the future-dated ledger. |
| 5 | The Document That Was Already Opened | CHRONOS Archive → Evidence → 17B-2 metadata | The restricted copy shows an access from VISITOR-UNKNOWN at 08:14, before the current 14:29 investigation. Opening the entry records this alongside anomaly 1. It suggests a prior version of the visitor has already investigated. |
| 6 | The Changing Record | Museum → 2046 horizon epilogue; revision note in CHRONOS Archive → Evidence | Once three distinct clues are collected, the epilogue changes from “The incident was successfully prevented” to “The incident was never prevented.” A nearby field-note control keeps both revisions available for comparison. The fictional revision time matches the activity ledger’s 14:36 entry. |

## Clue connections

- Anomalies 1 and 4 pair the future-dated activity with a route that is acknowledged before it is chosen.
- Anomalies 2 and 3 show an omitted date and two verified but incompatible accounts.
- Anomalies 4 and 5 link the visitor’s predicted route with an earlier unknown visitor session.
- Anomalies 1 and 6 connect the 14:36 activity entry to a record revision at the same fictional time.

Visitors can collect clues in any order. The connections board accepts any two or more collected records and a visitor-written note; it does not reveal or grade a theory.

## CHRONOS Archive

- **Timeline:** official dates, the separately filed Field-18 report, and the deterministic access ledger.
- **Evidence:** two event copies, the field report, collected clue references, and prior-session metadata.
- **Connections:** select multiple collected records and write a private interpretation.
- **Conclusion:** file a free-form theory without automatic evaluation.

Discovered clues, selected route, connection note, and conclusion are stored in local storage under `chronos-investigation-v1`. Timestamps are fictional and fixed; the system does not use the visitor’s device clock. Reopening the archive, refreshing, or returning to the museum preserves progress. Duplicate clue IDs are ignored.

## Intended final interpretation

The website contains records from overlapping versions of its history: an original official sequence, an altered account, and information that appears to arrive from a later point in time. The visitor should infer this by comparing the six anomalies rather than being told the explanation in the interface.
