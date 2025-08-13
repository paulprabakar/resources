# Governance & QA Checklist (Template)

1) Variable Inventory
- eVarXX: Name, Description, Persistence (visit/visitor), Expiration, Owner
- propXX: Name, Description, Scope, Owner
- events: eventX (counter/currency/numeric), Owner

2) Naming & Taxonomy
- Campaign IDs (pattern): e.g., {channel}_{country}_{date}_{initiative}
- Page naming standard: {section}:{subsection}:{page}
- Product vars: category hierarchy, SKU format

3) Documentation
- Spec link, last updated, version
- Change log (who/what/why)

4) QA Plan
- Test cases (positive/negative)
- Data validation steps (Debugger/Charles)
- Edge cases (ad-blockers, SPA route, offline)

5) Deployment Controls
- Feature toggles/flags
- Rollback plan and owner
- Post-deploy verification checklist

6) Data Quality Monitoring
- Alerts thresholds (volume drops/spikes)
- Anomaly detection recipients
- Weekly sanity checks (top pages, top channels)

7) Ownership & Access
- Data owners per variable
- Approvers for changes
- Access roles for Workspace

8) Compliance & Privacy
- PII handling guidance
- Consent/cookie banner logic
- Retention policy

Sign-off:
- Product, Analytics, Engineering, Privacy, Date