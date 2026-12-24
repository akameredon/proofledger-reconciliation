# ProofLedger

ProofLedger is a CSV reconciliation workspace for small businesses. It compares two exported datasets, identifies matched and unmatched records, highlights duplicates and amount mismatches, and produces traceable exception reports.

## Prototype capabilities

- Import two CSV files and validate their structure.
- Match records by exact reference and amount, with a configurable date-tolerance fallback for unambiguous amount/date matches.
- Flag duplicates, unmatched entries, and amount mismatches for review.
- Review exceptions and export CSV reports.
- Work with synthetic sample data.
- Save demo runs in the current browser using local storage.

## Run locally

```bash
npm install
npm run dev
```

Run the reconciliation tests:

```bash
node --test
```

Build for production:

```bash
npm run build
```

## Current status and limitations

This repository is a prototype, not a production financial system. The current implementation is browser-only. It does not provide authentication, multi-user workspaces, server-side storage, tamper-resistant audit logs, bank integrations, cloud backups, or payment processing. Browser local storage is not an access-control boundary. Do not use it as the sole record system for regulated, lending, or other high-stakes financial decisions.

See [SECURITY.md](SECURITY.md) for security limitations and the hardening roadmap.

## License

No open-source or commercial license is granted by this repository unless the owner adds one explicitly. All rights reserved by the repository owner.
