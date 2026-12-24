# ProofLedger — Acquisition Readiness

## Current asset
A browser-only CSV reconciliation prototype with deterministic matching, exception review, CSV export, synthetic sample data and automated unit tests.

## Verified in the current local source workspace
- 15 unit tests pass.
- A synthetic 10,000-row-per-side test matched 10,000 records in approximately 201 ms in one local runtime.
- Parser validation covers quoted fields, embedded newlines, malformed quoting and duplicate normalized headers.
- Reconciliation tests cover invalid amounts, duplicates, ambiguous candidates, amount/date fallback and mismatch handling.
- CSV export tests cover formula-like values and field escaping.

These are local test results. They do not establish that the current GitHub deployment contains the latest local source, that Vercel is serving the app, or that a production build succeeds.

## Not yet verified
- Production build and clean dependency installation.
- Public deployment and browser acceptance tests.
- Dependency pinning, lockfile and security scans.
- Authentication, authorization, tenant isolation and secure backend persistence.
- Tamper-evident audit history, backups, monitoring and independent penetration testing.
- Customer demand, willingness to pay, revenue, contracts or valuation.
- Full intellectual-property chain of title and third-party licence review.

## Sale boundary
This is an early code/product asset, not a proven operating business. No revenue or customer traction is claimed. Buyer outreach, submission, licensing, exclusivity and transfer of ownership require separate explicit approval from the owner.
