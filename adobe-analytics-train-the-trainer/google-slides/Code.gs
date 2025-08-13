/**
 * Google Apps Script to generate a Google Slides deck.
 * How to use:
 * 1) Apps Script > New project
 * 2) Add this file and appsscript.json
 * 3) Run createDeck()
 */
function createDeck() {
  const deck = SlidesApp.create('Adobe Analytics: Train-the-Trainer');
  const slides = [
    { title: 'Adobe Analytics: Train-the-Trainer', bullets: ['Combined Class for Analysts, Developers, and Leadership'] },
    { title: 'Objectives & Outcomes', bullets: [
      'Learn Adobe Analytics end-to-end (instrument → insight → decision)',
      'Practice teaching via embedded teach-backs',
      'Produce governance, dashboards, and implementation artifacts'
    ]},
    { title: 'Fundamentals: Key Concepts', bullets: [
      'Hits vs. Visits vs. Visitors',
      'Dimensions vs. Metrics',
      'Props, eVars, Events, and persistence'
    ]},
    { title: 'Workspace Overview', bullets: [
      'Panels, components, freeform tables',
      'Segments and calculated metrics',
      'Dashboards and sharing'
    ]},
    { title: 'Implementation Essentials', bullets: [
      'Data layer standards and schema',
      'Launch: Rules, Data Elements, Actions',
      'Beacon anatomy and validation'
    ]},
    { title: 'SPA Tracking', bullets: [
      'Route changes need explicit tracking',
      'Direct call rules',
      'Context data mapping'
    ]},
    { title: 'Segmentation Deep Dive', bullets: [
      'Hit, Visit, Visitor containers',
      'Combining conditions (AND/OR)',
      'Common segments: Mobile Paid New'
    ]},
    { title: 'Calculated Metrics', bullets: [
      'Conversion rate formula',
      'Scope consistency',
      'Attribution-ready KPIs'
    ]},
    { title: 'Governance & Data Quality', bullets: [
      'Naming standards and ownership',
      'QA checklist pre/post deployment',
      'Versioning and rollback'
    ]},
    { title: 'Advanced Analysis', bullets: [
      'Attribution: first, last, position-based, linear',
      'Cohorts and flows',
      'Anomaly detection and alerts'
    ]},
    { title: 'Capstone: Wishlist CTA', bullets: [
      'Implement → Validate → Analyze → Decide',
      'Roles: Builder, Analyst, Decision-Maker, QA, Reporter',
      'Deliver 3-slide teach-back'
    ]},
    { title: 'Teach-the-Teacher', bullets: [
      'Plan a 10-min internal lesson',
      'Use CFUs and demos',
      'Set dates and owners'
    ]}
  ];
  slides.forEach((s, idx) => {
    if (idx === 0) return; // keep title slide
    const slide = deck.appendSlide(deck.getSlides()[0]);
    slide.getPageElements().forEach(pe => pe.remove());
    slide.insertTextBox(s.title, 50, 50, 900, 60).getText().getTextStyle().setFontSize(28).setBold(true);
    slide.insertTextBox('• ' + s.bullets.join('\n• '), 70, 140, 880, 420).getText().getTextStyle().setFontSize(16);
  });
  const titleSlide = deck.getSlides()[0];
  titleSlide.getPageElements().forEach(pe => pe.remove());
  titleSlide.insertTextBox('Adobe Analytics: Train-the-Trainer', 50, 120, 900, 80).getText().getTextStyle().setFontSize(36).setBold(true);
  titleSlide.insertTextBox('Combined Class for Analysts, Developers, and Leadership', 50, 220, 900, 60).getText().getTextStyle().setFontSize(18).setForegroundColor('#666666');
  Logger.log('Deck created: ' + deck.getUrl());
}