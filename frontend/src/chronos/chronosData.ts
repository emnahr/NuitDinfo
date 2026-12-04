export interface EvidenceRecord {
  id: string;
  ref: string;
  title: string;
  source: string;
  detail: string;
}

export const CHRONOS_EVIDENCE: EvidenceRecord[] = [
  { id: 'anomaly-01', ref: 'CHR-014', title: 'Access ledger / 14:32', source: 'Visitor activity log', detail: '14:32 — Archive opened.\n14:36 — Restricted document accessed.\nLedger view: 14:29.' },
  { id: 'anomaly-02', ref: 'CHR-022', title: 'Unindexed date / 18 May', source: '2042 official timeline + sealed report', detail: 'The public timeline moves from 17 May to 19 May. A sealed field report records a foundation inspection on 18 May.' },
  { id: 'anomaly-03', ref: 'CHR-031', title: 'Verified copies / event 17B', source: 'Archive documents 17B-1 and 17B-2', detail: 'Both records carry verification seal V-04. One places the event at the east quay on Monday; the other places it at the west station on Wednesday.' },
  { id: 'anomaly-04', ref: 'CHR-044', title: 'Route confirmation / east wing', source: 'Future-era visitor notice', detail: 'A route choice was acknowledged before the visitor selected an entrance. The later selection links this notice to the archive access ledger.' },
  { id: 'anomaly-05', ref: 'CHR-051', title: 'Prior session / document 17B-2', source: 'Document access metadata', detail: 'Last opened 2042-05-17 08:14. Session: VISITOR-UNKNOWN. The current investigation session began at 14:29.' },
  { id: 'anomaly-06', ref: 'CHR-063', title: 'Revision comparison / incident summary', source: '2046 horizon epilogue', detail: 'Earlier revision: “The incident was successfully prevented.” Current revision: “The incident was never prevented.” Revision time: 14:36.' },
];

export const OFFICIAL_EVENTS = [
  { date: '2042-05-16', title: 'Coastal survey filed', record: 'ARC-16A' },
  { date: '2042-05-17', title: 'Foundation approval recorded', record: 'ARC-17B' },
  { date: '2042-05-18', title: 'No public entry', record: '—' },
  { date: '2042-05-19', title: 'Construction phase announced', record: 'ARC-19C' },
  { date: '2042-05-20', title: 'District access changed', record: 'ARC-20D' },
];

export const ARCHIVE_DOCUMENTS = [
  { id: 'doc-a', ref: '17B-1', title: 'East Quay / Monday copy', detail: 'Event 17B took place at the east quay on Monday, 17 May. Verification: V-04 · VERIFIED.' },
  { id: 'doc-b', ref: '17B-2', title: 'West Station / Wednesday copy', detail: 'Event 17B took place at the west station on Wednesday, 19 May. Verification: V-04 · VERIFIED. Last opened 2042-05-17 08:14 by VISITOR-UNKNOWN.' },
  { id: 'doc-c', ref: 'FIELD-18', title: 'Field report / 18 May', detail: 'Foundation inspection completed 2042-05-18 06:40. Initials and location line are missing from the public copy.' },
];

export const STORAGE_KEY = 'chronos-investigation-v1';
