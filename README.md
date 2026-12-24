# ProofLedger — CSV Reconciliation Workspace

ProofLedger is a browser-based prototype for comparing two CSV exports. It uses deterministic matching rules to identify likely matches, unmatched records, duplicate records and amount mismatches, then produces a reviewable CSV report.

## Prototype capabilities
- Import two CSV files (5 MB and 10,000 data rows per file maximum in the UI).
- Parse quoted commas, escaped quotes and embedded newlines; reject malformed quoting, inconsistent row widths and duplicate normalized headers.
- Match by exact reference and amount; use amount/date fallback only when there is exactly one candidate within the selected date tolerance.
- Flag ambiguous matches, duplicate records, unmatched records and amount mismatches.
- Review exceptions and export CSV reports with spreadsheet formula-injection neutralization.
- Use synthetic sample data; saved demo runs are kept in this browser's local storage.
- Process uploaded files in the browser; there is no file-upload backend.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
npm test
npm run build
```

## Current verification status
- The committed reconciliation test suite contains 23 test cases; all 23 passed in a local Node.js test run against the current committed reconciliation module snapshot.
- Synthetic 10,000-row-per-side benchmark previously matched 10,000/10,000 records in approximately 201 ms in one local runtime. This is a single synthetic benchmark, not a performance guarantee.
- GitHub Actions CI workflow is configured to run tests and a production build on pushes and pull requests. A completed CI run for the latest commit has not yet been verified.
- Vercel Git deployment status was previously reported successful for commit e670511f585628cc3e69914d1ea9ee0bb32e424a; the current public page has not been independently verified in a browser.
- A clean production build, full browser acceptance tests and independent security assessment have not been completed.

## Important limitations
This is an early, local-first MVP prototype, not a production financial system. It has no authentication, authorization, server database, multi-user workspaces, tenant isolation, private cloud file storage, server-side audit trail, cloud backup, bank integrations or payment processing. Browser local storage is not an access-control boundary and can be edited or deleted by the user. Activity history is not tamper-proof.

Do not use real customer, personal, regulated or sensitive financial data in a public demo. Do not rely on its output as the sole basis for lending, tax, accounting, regulatory or other high-stakes decisions. Review all exceptions against original source documents.

## Commercial / acquisition diligence
No revenue, customer contracts, active users, production deployments, security certification or independent code audit are claimed. Before a commercial sale or licence, verify authorship and chain of title, contractor contributions, dependency and asset licences, trademark clearance, domain rights and third-party code or generated assets. No sale, licence, exclusivity or ownership transfer is granted by this repository.

See SECURITY.md, ACQUISITION_READINESS.md and TECHNICAL_DUE_DILIGENCE.md.
