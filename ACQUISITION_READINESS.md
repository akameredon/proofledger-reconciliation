# ProofLedger — Acquisition Readiness

## Product asset
A browser-only CSV reconciliation prototype for comparing two operational exports, identifying exceptions and producing review reports. It uses deterministic rules rather than an unsubstantiated AI claim.

## Verified evidence
- Local working copy: 21 unit tests pass, 0 fail.
- Synthetic benchmark: 10,000 records on each side reconciled with 10,000 matches in approximately 201 ms in one local runtime.
- GitHub branch contains the hardened reconciliation module and an additional edge-case test file.
- Vercel Git deployment status reported success for commit e670511f585628cc3e69914d1ea9ee0bb32e424a.
- README, security limitations, buyer brief and technical diligence documentation are present.

## Source synchronization caveat
The local working archive includes a fuller UI and 21-test suite. The GitHub branch currently has 13 tests and an earlier, smaller UI implementation. The local UI and full local test suite have not yet been completely synchronized to GitHub. Reconcile these source versions before presenting the repository as a single canonical buyer deliverable.

## Not yet verified
- Clean local dependency install, lockfile and reproducible production build.
- Public app rendering and complete browser acceptance tests.
- Independent security review, dependency audit and secret scan.
- Authentication, authorization, tenant isolation and secure backend persistence.
- Tamper-evident audit history, backups, monitoring and incident response.
- Customer demand, willingness to pay, revenue, contracts or valuation.
- Full intellectual-property chain of title and third-party licence review.

## Commercial position
This is an early code/product asset, not a proven operating business. No revenue or customer traction is claimed. The strongest current proposition is that a buyer may save some initial engineering effort by acquiring and extending the prototype.

Buyer outreach, submission, licensing, exclusivity and transfer of ownership require separate explicit approval from the owner.
