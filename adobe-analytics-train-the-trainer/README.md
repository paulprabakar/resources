# Adobe Analytics: Train-the-Trainer (Combined Class)

This package delivers a single, role-integrated workshop for Analysts, Developers, and Leadership to learn Adobe Analytics and practice teaching it.

What’s inside
- Combined-Class-Agenda.md — 1-day agenda with outcomes and role rotation.
- Lesson-Scripts-TrainTheTrainer.md — detailed facilitator scripts.
- Hands-On-Labs.md — labs for beacons, segments, attribution, SPA, governance.
- Quizzes-And-Keys.md — pre/post quizzes with answer keys and evaluation rubric.
- facilitator-guide.md — delivery tips, timing, contingencies.
- governance-checklist.md — template for variable inventory, QA, and ownership.
- role-cards.md — quick role descriptions for pods.
- create-pptx-deck.js — Node generator for the PowerPoint deck (PptxGenJS).
- google-slides — Apps Script to generate a Google Slides deck.
- assets — sample data layer, beacon, and SPA route-change examples.

Quick start: PowerPoint deck
1) Install Node 16+ and npm.
2) From repo root:
   - cd adobe-analytics-train-the-trainer
   - npm install
   - node create-pptx-deck.js
3) Output: Adobe_Analytics_TrainTheTrainer.pptx in the same folder.

Quick start: Google Slides deck
1) In Google Drive: New > Apps Script.
2) Paste google-slides/Code.gs and google-slides/appsscript.json.
3) Run createDeck() and grant permissions.
4) The script logs the Slides URL.

Running the workshop
- Form mixed pods (3–5 people): at least 1 dev, 1 analyst, 1 leader.
- Rotate roles (Builder, Analyst, Decision-Maker, QA, Reporter) each module.
- End every module with a 5-minute teach-back using a 2-slide mini-deck.
- Use the Capstone in Module 6 to go from Instrument → Insight → Decision.

Customization
- Update assets/* to match your data layer and variable plan.
- Edit governance-checklist.md for your taxonomy and owners.
- Tailor quizzes and labs to your KPIs.

Support
- If you want these files published to this repo via PR, initialize the main branch (e.g., add a README in GitHub), then comment “Proceed” and I’ll open a branch and PR.