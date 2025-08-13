# Hands-On Labs

General Setup:
- Install Adobe Experience Platform Debugger or equivalent.
- If no live env: use provided assets (sample beacon, data layer JSON, SPA example).

Lab 1: Beacon Forensics (30 min)
Goal:
- Read and interpret an Adobe Analytics beacon payload.

Steps:
1) Open assets/sample-beacon.txt.
2) Identify: reportSuiteID, pageName (prop/eVar), events list.
3) Map keys to variable plan: which eVars/props carry what?
4) Validate campaign parameter parsing (cid, utm_*).
Deliverable:
- A mapping table (variable → meaning → sample value → owner).
Solutions:
- See comments in sample-beacon.txt and Governance Checklist.

Lab 2: Segments & Calculated Metrics (35 min)
Goal:
- Build 2 segments and 1 calculated metric tied to business question.

Steps:
1) Create “New Mobile Visitors from Paid” (Visitor container; device=mobile; marketing channel=paid; visit number = 1).
2) Create “Repeat High-Value Buyers” (Visitor container; orders ≥ 2; revenue per visitor > org median).
3) Calculated metric: Wishlist Conversion = Wishlist Adds / Product Views.
Deliverable:
- Screenshot or saved components; brief rationale of each.

Lab 3: Attribution Comparison (30 min)
Goal:
- Explain variance across attribution models.

Steps:
1) Pick KPI “Revenue by Channel.”
2) Compare First Touch vs. Last Touch vs. Position-Based.
3) Quantify variance and propose decision implications.
Deliverable:
- Slide with model comparison and recommendation.

Lab 4: SPA Route Change Tracking (40 min)
Goal:
- Plan and simulate SPA tracking via direct call.

Steps:
1) Review assets/spa-route-change-example.js.
2) Define direct call rule name and data mapping.
3) Validate via Debugger; ensure route change triggers new view event.
Deliverable:
- Screenshot of call with correct context data; mapping notes.

Lab 5: Governance & QA (25 min)
Goal:
- Apply governance checklist to the “Wishlist” event.

Steps:
1) Complete Governance Checklist for variables used.
2) Define QA test cases (positive/negative).
3) Draft a rollback plan.
Deliverable:
- Completed checklist with owners and dates.

Capstone Lab (Module 6):
- Combines Lab 4 + 2 + 3 into an end-to-end flow with a decision slide.

Timeboxing Tips:
- If short on time, perform Labs 1, 2, and Capstone; assign 3–5 as homework.