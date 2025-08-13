/* Generate a PowerPoint deck using PptxGenJS
   How to use:
   1) npm i
   2) node create-pptx-deck.js
   3) Produces Adobe_Analytics_TrainTheTrainer.pptx
*/
const PptxGenJS = require('pptxgenjs');
const pptx = new PptxGenJS();
pptx.author = 'Adobe Analytics Train-the-Trainer';
pptx.company = 'Your Org';
pptx.title = 'Adobe Analytics: Combined Class';
pptx.layout = 'LAYOUT_16x9';

function addTitleSlide(title, subtitle) {
  const slide = pptx.addSlide();
  slide.addText(title, { x: 0.5, y: 1, w: 9, h: 1, fontSize: 36, bold: true });
  slide.addText(subtitle, { x: 0.5, y: 2, w: 9, h: 0.6, fontSize: 20, color: '666666' });
}

function addBullets(title, bullets, notes = '') {
  const slide = pptx.addSlide();
  slide.addText(title, { x: 0.5, y: 0.5, w: 9, h: 0.6, fontSize: 28, bold: true });
  slide.addText(bullets.map(b => `• ${b}`).join('\n'), { x: 0.7, y: 1.2, w: 8.5, h: 4, fontSize: 18, lineSpacing: 18 });
  if (notes) slide.addNotes(notes);
}

addTitleSlide('Adobe Analytics: Train-the-Trainer', 'Combined Class for Analysts, Developers, and Leadership');

addBullets('Objectives & Outcomes', [
  'Learn Adobe Analytics end-to-end (instrument → insight → decision)',
  'Practice teaching via embedded teach-backs',
  'Produce governance, dashboards, and implementation artifacts'
], 'Introduce roles, pods, and rotation.');

addBullets('Fundamentals: Key Concepts', [
  'Hits vs. Visits vs. Visitors',
  'Dimensions vs. Metrics',
  'Props, eVars, Events, and persistence'
], 'Tip: check for understanding every 10–12 minutes.');

addBullets('Workspace Overview', [
  'Panels, components, freeform tables',
  'Segments and calculated metrics',
  'Dashboards and sharing'
], 'Demo a simple table, segment, and calculated metric.');

addBullets('Implementation Essentials', [
  'Data layer standards and schema',
  'Launch: Rules, Data Elements, Actions',
  'Beacon anatomy and validation'
], 'Walk through sample beacon in assets/sample-beacon.txt.');

addBullets('SPA Tracking', [
  'Route changes need explicit tracking',
  'Direct call rules',
  'Context data mapping'
], 'Show assets/spa-route-change-example.js.');

addBullets('Segmentation Deep Dive', [
  'Hit, Visit, Visitor containers',
  'Combining conditions (AND/OR)',
  'Common segments: Mobile Paid New'
], 'Build the segment live.');

addBullets('Calculated Metrics', [
  'Conversion rate formula',
  'Scope consistency',
  'Attribution-ready KPIs'
], 'Avoid mixing visit-scoped numerator with visitor-scoped denominator.');

addBullets('Governance & Data Quality', [
  'Naming standards and ownership',
  'QA checklist pre/post deployment',
  'Versioning and rollback'
], 'Use Governance Checklist.');

addBullets('Advanced Analysis', [
  'Attribution: first, last, position-based, linear',
  'Cohorts and flows',
  'Anomaly detection and alerts'
], 'Discuss implications of model choice.');

addBullets('Capstone: Wishlist CTA', [
  'Implement → Validate → Analyze → Decide',
  'Roles: Builder, Analyst, Decision-Maker, QA, Reporter',
  'Deliver 3-slide teach-back'
], 'Timebox and enforce clear acceptance criteria.');

addBullets('Teach-the-Teacher', [
  'Plan a 10-min internal lesson',
  'Use CFUs and demos',
  'Set dates and owners'
], 'Gather commitments and next steps.');

pptx.writeFile({ fileName: 'Adobe_Analytics_TrainTheTrainer.pptx' })
  .then(fn => console.log('Created:', fn))
  .catch(err => {
    console.error('Error creating PPTX:', err);
    process.exit(1);
  });