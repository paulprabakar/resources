# Lesson Scripts (Detailed) — Train-the-Trainer Combined Class

Facilitation Conventions:
- CFU = Check for Understanding
- TT = Teach-back segment
- Pod = Mixed group of participants
- Time guidance includes buffers

---

Module 0 (09:00–09:30) Orientation & Roles
Objectives:
- Set expectations, roles, and the learn-and-teach approach.
- Map goals to business outcomes.

Script:
1) Welcome and objectives (5 min)
   - “We will learn Adobe Analytics together and teach it back in short intervals.”
   - Display the day agenda and outcomes.
2) Role assignment (7 min)
   - In pods, assign: Builder (dev), Analyst, Decision-Maker (leader), Reporter, QA.
   - Rotate every module.
3) Business context alignment (10 min)
   - Prompt: “What decision do you want to be able to make faster next month?”
   - Reporter shares 1 example per pod; facilitator notes themes on board.
4) TT (Teach-back) Expectations (5 min)
   - “At the end of each module, pods present a 2-slide mini teach-back.”

CFU:
- Ask 2 pods to summarize how roles will rotate and what success looks like.

---

Module 1 (09:30–10:20) Adobe Analytics Fundamentals
Objectives:
- Define visitors, visits, hits; metrics vs. dimensions.
- Understand how data moves from site → data layer → beacon → reports.

Script:
1) Warm-up quiz (5 min)
   - Quick 3-question poll: hit vs. visit vs. visitor; dimension vs. metric; persistent variables.
2) Fundamentals mini-lecture (10 min)
   - Explain visitors/visits/hits; props vs. eVars vs. events; persistence; attribution overview.
3) Demonstration (10 min)
   - Show Analysis Workspace: panels, freeform tables, segments, metrics.
4) Pod Activity (15 min)
   - Each pod drafts 3 KPIs aligned to their earlier business decision.
   - Analysts: map KPIs to metrics/dimensions; Developers: think required variables; Leaders: vet usefulness.
5) TT (5 min)
   - Reporter shares 1 KPI mapping and why it matters.

CFU:
- Ask a leader to define a leading indicator KPI; ask a dev to describe data path for that KPI.

---

Module 2 (10:30–11:20) Implementation Essentials
Objectives:
- Explain data layers, Launch rules, and beacon anatomy.
- Validate an example beacon and map values to variables.

Script:
1) Data flow deep dive (8 min)
   - Diagram: digitalData → Launch rule → AA call → report.
2) Data layer standards (7 min)
   - Show sample JSON, naming conventions, event schemas; emphasize governance.
3) Launch overview (10 min)
   - Rules, data elements, events, actions; direct call rules for SPA.
4) Live validation demo (10 min)
   - Using Experience Platform Debugger; inspect request; identify props/eVars/events.
5) Pod Micro-lab (12 min)
   - Use provided sample beacon; map to analytics spec table.
   - QA role checks consistency with KPI needs.
6) TT (3 min)
   - Reporter explains one variable mapping and edge-case handling.

CFU:
- Cold-call a dev: “When do we prefer eVar over prop and why?”

---

Module 3 (11:20–12:15) Workspace Analysis & Segmentation
Objectives:
- Build segments using hit/visit/visitor containers.
- Create calculated metrics and simple dashboards.

Script:
1) Segmentation demo (8 min)
   - Build a “Mobile Paid New Visitor” segment; explain containers and AND/OR logic.
2) Calculated metrics (7 min)
   - Create Conversion Rate, Avg Order Value; caution about numerator/denominator consistency.
3) Guided build (15 min)
   - Pods build: 2 segments + 1 calculated metric + a 1-page dashboard.
4) Peer Share (10 min)
   - Pods swap dashboards; provide 2 suggestions each.
5) TT (10 min)
   - Reporter presents 2-minute walkthrough of their dashboard.

CFU:
- Ask: “What changes if we apply segment at panel vs. table level?”

---

Module 4 (13:15–14:10) Governance & Data Quality
Objectives:
- Define taxonomy and documentation standards.
- Apply a QA checklist before/after deployment.

Script:
1) Why governance? (5 min)
   - Cost of poor data: wrong decisions, rework, distrust.
2) Taxonomy & naming (10 min)
   - Variable inventory; naming conventions; versioning; owners.
3) QA workflow (12 min)
   - Pre-merge checks, tagging test cases, negative tests, rollback plan.
4) Pod exercise (20 min)
   - Fill Governance Checklist for their KPI set; define owners; list known risks.
5) TT (8 min)
   - Reporter highlights top 2 governance decisions.

CFU:
- “What’s one preventive step to avoid misattribution caused by inconsistent campaign IDs?”

---

Module 5 (14:10–15:05) Advanced Analysis
Objectives:
- Compare attribution models; perform cohort and flow analysis; set anomaly alerts.

Script:
1) Attribution (12 min)
   - First/last touch, linear, participation, position-based; when to use each.
2) Cohorts & flows (15 min)
   - Demonstrate retention analysis and path flows; caution about site navigation quirks.
3) Anomaly detection & alerts (8 min)
   - Configure thresholds; avoid alert fatigue; escalation paths.
4) Pod lab (15 min)
   - Rebuild one KPI with 2 attribution models and explain differences.
5) TT (5 min)
   - Decision-Maker explains which model they’d use and why.

CFU:
- “If model choice changes allocation but not total revenue, what decision changes?”

---

Module 6 (15:20–16:35) Capstone: Instrument → Insight → Decision
Objectives:
- Implement a new event using Launch (simulated).
- Validate beacon, see data in report (use provided sample if live not possible).
- Build an exec dashboard slide; make a decision.

Script:
1) Scenario setup (5 min)
   - New CTA “Save to Wishlist” on product page; measure usage and impact on conversion.
2) Implementation task (20 min)
   - Devs: plan data layer key and Launch rule (direct call for SPA).
   - QA: write acceptance criteria; Analysts: define segment + metric; Leaders: define threshold for action.
3) Validation (10 min)
   - Debugger/Charles; confirm eVar/prop/event mapping.
4) Insight build (15 min)
   - Create a mini-dashboard with trend, segment breakdown, and funnel.
5) Decision (10 min)
   - Decision-Maker states action (e.g., keep CTA, AB test placement).
6) TT (15 min)
   - Pod presents 3 slides: Implementation, Insight, Decision.

CFU:
- Ask: “What would you monitor post-launch to confirm the decision?”

---

Module 7 (16:35–17:00) Teach-the-Teacher
Objectives:
- Practice structuring mini-lessons and using the provided decks.
- Plan post-workshop enablement.

Script:
1) Facilitation tips (8 min)
   - Start with why; CFUs every 10–12 minutes; demos > slides; safe-to-fail practice.
2) Mini-lesson planning (10 min)
   - Each pod drafts a 10-min lesson to train their team next week.
3) Commitments (7 min)
   - Set dates for internal training and owners.

CFU:
- Each pod shares one improvement they’ll make to the lesson when they deliver it.