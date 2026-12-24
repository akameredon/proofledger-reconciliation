# Security Policy and Current Security Posture

## Scope
ProofLedger is a browser-only prototype. This document records known limitations; it is not a security certification or independent penetration-test report.

## Implemented safeguards in the current source
- CSV parsing rejects malformed quotes, inconsistent row widths and duplicate normalized headers.
- The UI enforces 5 MB and 10,000-row upload limits.
- Record values are rendered through React text rendering, not intentionally injected as HTML.
- CSV exports quote fields and prefix formula-like values, including leading-whitespace variants.
- Ambiguous reconciliation candidates are flagged for review instead of being silently selected.
- CSV parsing occurs in the browser; the prototype has no file-upload backend.

## Known limitations
- No authentication, authorization, account recovery or session management.
- No server-side tenant isolation or role-based access control.
- No database, private cloud storage, backup/restore or retention/deletion service.
- Saved demo runs use browser local storage, which users can edit or delete.
- Activity history is local and mutable, not tamper-evident.
- No independent penetration test, dependency audit, SAST/DAST report, browser-header review or formal threat-model validation has been completed.
- No verified production deployment or operational monitoring is claimed.

## Safe-use guidance
Use synthetic or anonymized records only. Do not upload personal, customer, regulated or sensitive financial data to a public demo. Do not treat matching output as an accounting conclusion or evidence of financial integrity without independent controls and source-document review.

## Required before production use
1. Implement server-side authentication, authorization and tenant isolation.
2. Move sensitive processing and persistence to a controlled backend with strict resource limits.
3. Add private storage, encryption, access logging, retention and deletion controls.
4. Implement append-only, tamper-evident audit events with independently verifiable integrity proofs.
5. Add rate limits, abuse controls, monitoring, alerting and tested backup/restore.
6. Pin dependencies, commit a lockfile, and run dependency/security scans.
7. Complete browser acceptance tests and an independent security assessment.

## Reporting
Configure a private repository security reporting channel before inviting external testers. Do not publish sensitive exploit details before a fix is available.
