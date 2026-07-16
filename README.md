# RYGNeco Go-to-Market Landing Page - Positioning Prototype

> **Status:** 2025 marketing and product-positioning prototype with demonstration data. It is not a live representation of verified certifications, customer outcomes, tax benefits, carbon results or credits, blockchain capability, regulatory compliance, independent assurance, or guaranteed financial returns. Do not deploy the current page externally without reviewing and removing unsupported in-page claims.

## Business problem

RYGNeco needed to test whether an e-waste service could be positioned around more than collection. The concept explored a broader operating value proposition: asset recovery, transparent workflow, client reporting, and measurable records from intake through disposition.

The landing page was built to make that hypothesis tangible enough for internal review. It was not evidence that every proposed capability had been launched, validated, or accepted by customers.

## Sama Mushtaq's mandate

As co-founder and program lead, **Sama Mushtaq** connected operating strategy to the go-to-market concept. His mandate included:

- framing the customer problem and value proposition;
- translating field and product workflows into page requirements;
- defining the narrative hierarchy, sections, calls to action, and calculator concept;
- coordinating design and development contributors;
- reviewing whether the page communicated operational transparency and client-reporting value;
- identifying capabilities that required evidence, partner validation, or specialist review before launch.

This repository is a product-positioning artifact. It does not claim that Sama personally created every illustration or authored every line of HTML, CSS, and JavaScript.

## Contributor boundaries

| Contribution | Owner / creator | Status |
|---|---|---|
| Positioning, product requirements, content hierarchy, and review criteria | Sama Mushtaq | Program/product leadership |
| Technical implementation | RYGNeco development contributors | Static prototype; contributor details should be verified and retained |
| Brand and interface direction | RYGNeco collaboration | Prototype design |
| Illustration packs under `images/` | Third-party VectorStock assets | License and public redistribution rights require review |
| Metrics, customer names, calculator outputs, certification badges, and service claims | Demonstration content unless separately sourced | Not operating evidence |

Git commit ownership is not sufficient by itself to establish exclusive design, content, or implementation authorship.

## What the prototype explores

The static page tests a possible journey through:

1. a value-oriented hero and dashboard preview;
2. operational and reporting differentiators;
3. a value-recovery narrative;
4. an interactive scenario calculator;
5. a four-step process explanation;
6. trust and proof placeholders;
7. a call-to-action and contact footer.

These are positioning and interface hypotheses, not verified service capabilities.

## Product hypotheses and evidence boundary

| Prototype hypothesis | What the artifact shows | What it does not establish |
|---|---|---|
| Asset recovery can strengthen the service proposition | Page structure, explanatory copy, and an illustrative calculator | Guaranteed resale value, payout percentage, buyer access, or customer return |
| Operational records can improve transparency | Dashboard and process concepts | Live chain-of-custody data, blockchain implementation, or audit assurance |
| Client reporting can increase perceived value | Reporting and impact-message concepts | Verified ESG results, compliance, carbon credits, or external assurance |
| Financial and tax fields may matter to buyers | A calculator interface and content placeholders | Tax eligibility, appraisal, filing support, legal advice, or audit readiness |
| Trust content can reduce buying friction | Placeholder badges and result modules | Any certification, partner status, customer relationship, or verified result |

## Evidence taxonomy

| Evidence class | Included here | Interpretation |
|---|---|---|
| Repository artifact | Handwritten HTML, CSS, and JavaScript prototype | Evidence that the static concept exists |
| Interaction artifact | Navigation, animation, mobile menu, dashboard preview, and calculator behavior | Demonstrates target interaction only |
| Demonstration data | Counts, money, environmental values, customer names, badges, and calculator factors | Fictional/illustrative unless a source, date, scope, and owner are attached |
| Third-party assets | VectorStock files and web-ready exports | Evidence of design inputs, not original RYGNeco illustration authorship |
| Operating or assurance evidence | None established by this repository | Not claimed |

## Technical implementation

The prototype is a standalone static site:

- HTML5 in `index.html`;
- CSS Grid, Flexbox, responsive styles, and animation in `styles.css`;
- vanilla JavaScript interactions and calculator logic in `script.js`;
- Font Awesome icons;
- Google Fonts / Inter;
- no framework and no application build step.

The calculator uses hard-coded per-device demonstration coefficients for profit, tax, environmental, and total-value fields. Those coefficients are placeholders, not a valuation model or calculation methodology.

### Repository layout

```text
index.html       Page structure and prototype content
styles.css       Layout, responsive rules, and animation
script.js        Navigation, interaction, and illustrative calculator logic
hexagon/         Supporting graphic
images/          Third-party illustration packs and web exports
package.json     Repository metadata
```

## Local preview

No package installation is required for a basic review.

```bash
git clone https://github.com/Samamak1/rygneco-landing-page.git
cd rygneco-landing-page
```

Open `index.html` directly, or serve the directory locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The page was intended for current versions of Chrome, Firefox, Safari, Edge, and common mobile browsers. This README does not claim verified cross-browser, accessibility, performance, or security results.

## Brand palette used by the prototype

- primary teal: `#0d9488`
- deep teal: `#0f766e`
- light teal: `#5eead4`
- data blue: `#2563eb`
- impact gold: `#eab308`

## Pre-publication gate

The current application content must not be treated as externally approved. Before any public deployment:

1. remove or clearly label all demonstration metrics and customer names;
2. remove unsupported certification badges and absolute compliance language;
3. remove or validate tax, carbon, financial, partner-network, and blockchain claims;
4. replace the calculator with sourced assumptions, an approval workflow, and a conspicuous limitations notice - or remove it;
5. confirm every operating claim with a named owner, source, scope, and date;
6. complete legal, privacy, accessibility, security, and brand review;
7. verify rights to publish every image and remove third-party source packs if redistribution is not expressly permitted.

This proposed README does not change or sanitize the current HTML, JavaScript, screenshots, or assets.

## Potential future work

- connect approved page content to verified product capabilities;
- integrate a backend only after data ownership and privacy requirements are defined;
- replace hard-coded scenarios with governed inputs and methodology versioning;
- add analytics and A/B testing with privacy review;
- add multilingual support;
- complete responsive, accessibility, content, and performance QA;
- connect contact and scheduling actions to an approved operating workflow.

## Limitations and claim controls

- The repository establishes a static concept, not a production service.
- Displayed customer, financial, environmental, device, and impact values are demonstration content.
- No certification, audit status, regulatory conclusion, tax outcome, carbon methodology, carbon credit, chain-of-custody assurance, or blockchain capability is verified here.
- Third-party asset licensing must be reviewed; possession of delivered files does not automatically permit public redistribution.
- No repository license is currently identified. Reuse requires explicit permission and verified contributor rights.
