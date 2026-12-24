# ProofLedger — Acquisition Readiness

## Product asset
A browser-only CSV reconciliation prototype for comparing two operational exports, identifying exceptions and producing review reports. It uses deterministic rules rather than an unsubstantiated AI claim.

## Verified evidence
- The current GitHub reconciliation module is covered by 23 test cases; all 23 passed in a local Node.js test run against the current committed module snapshot.
- Synthetic benchmark previously reconciled 10,000 records on each side with 10,000 matches in approximately 201 ms in one local runtime. This is a single synthetic benchmark, not a performance guarantee.
- GitHub contains the application source, reconciliation module, test suite, CI workflow, README and security/diligence documentation.
- Vercel Git deployment status was previously reported successful for commit e670511f585628cc3e69914d1ea9ee0bb32e424a. The current public app has not been independently verified in a browser.

## Remaining source and release work
The earlier local working archive contained a fuller UI than the smaller interface currently committed to GitHub. That fuller UI is not available in the current working runtime for a verified source-to-source synchronization. The GitHub repository should therefore be treated as the canonical committed source until the fuller UI is recovered, reviewed and committed deliberately. Do not assume the archive and repository are identical.

## Not yet verified
- Clean dependency installation, a committed lockfile and reproducible production build.
- Successful GitHub Actions run for the latest commit.
- Public app rendering and complete browser acceptance tests.
- Independent security review, dependency audit and secret scan.
- Authentication, authorization, tenant isolation and secure backend persistence.
- Tamper-evident audit history, backups, monitoring and incident response.
- Customer demand, willingness to pay, revenue, contracts or valuation.
- Full intellectual-property chain of title and third-party licence review.

## Commercial position
This is an early code/product asset, not a proven operating business. No revenue or customer traction is claimed. The strongest current proposition is that a buyer may save some initial engineering effort by acquiring and extending the prototype.

Buyer outreach, submission, licensing, exclusivity and transfer of ownership require separate explicit approval from the owner.
