# Technical Due-Diligence Checklist

A checked item must be backed by retained evidence such as command output, test reports, deployment IDs, scan reports or a signed review.

## Source and reproducibility
- [x] GitHub repository contains application, reconciliation and test files.
- [x] Current committed reconciliation test suite contains 23 cases; all passed in a local Node.js run against the current committed module snapshot.
- [ ] Pin direct and transitive dependencies.
- [ ] Generate and commit a lockfile from a clean install.
- [ ] Verify clean production build in CI.
- [x] CI workflow configured for tests and production build.
- [ ] Verify successful CI run for latest commit.
- [ ] Verify repository history and contributor provenance.

## Functional verification
- [x] CSV quoting, embedded newlines and malformed input have unit coverage.
- [x] Exact match, mismatch, duplicate and ambiguous fallback behavior have unit coverage.
- [x] Formula-like CSV export values have unit coverage.
- [ ] Complete browser acceptance tests for upload, drag/drop, review, resolution and export.
- [ ] Test large CSVs at and near configured limits on desktop and mobile.
- [ ] Validate locale-specific number formats and date formats against documented product rules.
- [ ] Validate expected results with representative anonymized files and a bookkeeping professional.

## Security and privacy
- [x] Current local-only architecture and limitations documented.
- [ ] Independent threat-model review.
- [ ] Dependency and secret scans.
- [ ] Browser security headers and content security policy review.
- [ ] Backend authentication, authorization and tenant isolation before multi-user use.
- [ ] Retention, deletion, backup and incident-response procedures before sensitive-data use.
- [ ] Independent penetration test before production financial-data use.

## Deployment and operations
- [ ] Vercel build status independently verified for the latest commit.
- [ ] Public URL and core workflow verified in a real browser.
- [ ] Production domain and deployment ownership confirmed.
- [ ] Error monitoring, uptime monitoring and alerting configured.
- [ ] Backup/restore drill completed if server persistence is introduced.

## Commercial and legal
- [ ] Author and contributor chain of title documented.
- [ ] Dependency and asset licence inventory completed.
- [ ] Trademark and domain review completed.
- [ ] Customer discovery and willingness-to-pay evidence collected.
- [ ] Commercial terms and asset inventory prepared for buyer review.

## Current evidence
The latest local test run reported 23 passing tests and 0 failures against a copy of the current committed reconciliation module. The earlier synthetic 10,000-row-per-side run matched all 10,000 rows in approximately 201 ms in one local runtime. These are local results, not a production build, browser acceptance test, independent security assessment or market validation.
