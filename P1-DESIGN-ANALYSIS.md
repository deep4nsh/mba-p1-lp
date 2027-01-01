# P1 strategy, research and design analysis

Prepared for PW MBA Wallah’s CAT 2027 evaluation and consideration page. Research and implementation: 1 January 2027.

## The central decision

P1 should help a student decide whether MBA Wallah deserves serious consideration. P0 already handles detailed course comparison and enrolment intent. P2 introduces the exam and free resources. P1’s job is to make the teaching and evidence understandable, credible and relevant enough that a student wants a conversation or a closer course comparison.

The page therefore follows this order:

**Recognise the offer → inspect outcomes → hear student experiences → evaluate teachers → preview the teaching → understand the study system → explore personal fit → request guidance.**

This is a design hypothesis informed by research, not a proven conversion formula for Indian CAT aspirants. No student interviews, campaign experiment or conversion data were available in this task. The implementation should be measured against actual qualified enquiries and subsequent enrolments.

## What the research supports—and its limits

### 1. Earn trust before asking for personal information

Nielsen Norman Group’s *Hierarchy of Trust* describes how a visitor’s willingness to provide information depends on earlier confidence in the site and its value. I applied this by leaving results, faculty, videos and the fit guide open. The main form appears after those sections; a discreet header link remains available for students who are already ready. This does not establish that a lower form always beats a hero form. It supports testing a less demanding first interaction for consideration traffic. [Research source](https://www.nngroup.com/articles/commitment-levels/)

### 2. Make expertise and evidence inspectable

Stanford’s Web Credibility Project recommends verifiable information, visible expertise, real people and clear contact information. The site uses names, portraits, subjects, credentials and original result profiles rather than anonymous success claims. Faculty credentials have their own detail view. Student outcomes are individually attributed, and the counselling number is easy to find. These are credibility cues, not an independent audit of the supplied records. [Research source](https://credibility.stanford.edu/guidelines/index.html)

### 3. Professional presentation and disclosure work together

NN/G’s trustworthiness research identifies design quality, upfront disclosure, current comprehensive content and external connections as credibility factors. Consistent image crops, legible labels, restrained branding and predictable interactions support the first of these. Cohort labels, plan distinctions and dated fee references support disclosure. A visually polished page should never imply that older data is current. [Research source](https://www.nngroup.com/articles/trustworthy-design/)

### 4. Use social proof with identifiable context

NN/G describes how people use others’ behaviour and opinions when evaluating choices. The application here is to show actual named learners with the available result or college record, then real attributed feedback. I avoided invented enrolment counters, star ratings, “most popular” labels and admissions guarantees. The aim is to make evidence easier to examine, not to manufacture consensus. [Research source](https://www.nngroup.com/articles/social-proof-ux/)

### 5. Help a student connect the offer to their situation

Hulleman and Harackiewicz’s 2009 randomized field experiment found benefits from activities connecting science course material to students’ lives, particularly among students with low expectations of success. That study concerned classroom motivation and grades, not landing-page conversion or CAT coaching. Its relevance here is limited and directional: ask about the student’s goal and preparation context rather than assuming the same message fits everyone. The fit guide turns exam, language and preparation stage into practical considerations. It does not diagnose ability or predict a score. [Primary study abstract](https://pubmed.ncbi.nlm.nih.gov/19965759/)

### 6. Reduce avoidable memory and form effort

NN/G’s recognition-versus-recall heuristic supports keeping important information available rather than asking people to remember it across sections. Profiles keep a teacher’s subject, background and experience together; the fit guide shows relevant options alongside the selected context. Baymard’s form usability work supports fewer relevant fields and a clear primary reading direction. I used a single-column four-field form and prefilled exam/language after the guide. Baymard studies ecommerce; applying those findings to counselling leads is an inference, not a promised uplift. [Recognition heuristic](https://www.nngroup.com/articles/ten-usability-heuristics/), [form research](https://baymard.com/blog/form-design)

### 7. Do not move the evidence away while it is being read

NN/G’s carousel research documents problems when content auto-advances before visitors can inspect or select it. P1’s result and faculty carousels are manual, touch-scrollable and keyboard-accessible. The lead action stays stable. The subtle dialog entrance preserves the contemporary feel without making proof compete for attention. This is deliberately different from the requested automatic batch strip on P0: this page’s primary material is evidence that students need time to evaluate. [Carousel research](https://www.nngroup.com/articles/auto-forwarding/), [carousel design guidance](https://www.nngroup.com/articles/designing-effective-carousels/)

## The student questions used to shape the page

These are working assumptions to validate with students, not findings from interviews conducted here:

- “Is this a credible option for CAT preparation?”
- “What outcomes are actually documented?”
- “Who will explain the subjects, and can I follow them?”
- “Will this work in my preferred language and routine?”
- “What happens between attending a class and improving my preparation?”
- “What exactly do I get, and who can clarify my remaining questions?”

The page answers these in roughly that sequence. It avoids assuming that an anxious student needs more urgency or that a hesitant student should be pressured into sharing a phone number.

## Section-by-section placement rationale

| Placement | What is on the page | Why it is there | Intended next action |
|---|---|---|---|
| Header | Results, faculty, sessions, fit and a guidance link | Makes the evaluation routes obvious; ready visitors can still reach the form immediately | Choose a relevant evidence path |
| Hero | Clear CAT preparation headline, faculty/session CTAs and three named historical learner outcomes | Establishes the offer and offers visible proof without leading with a price or long form | Meet faculty, preview a session or inspect results |
| First main section | Separate CAT 2026 score panel and historical result gallery | Outcomes receive prominence. Cohort separation prevents older admission records from being misread as the latest exam results | Open a source creative or an individual result |
| Results gallery | All 76 matched portraits, name/college search, IIM and percentile filters | Gives visitors breadth and specific records rather than a small anonymous highlight reel | Inspect a relevant learner record |
| Immediately after results | Three testimonials, with the other three expandable | Adds the learner’s account of support after the numerical evidence; avoids an excessive wall of quotes | Continue to the people providing that support |
| Faculty section | Large consistent headshots, subject/language filters, experience and profile details | Faculty receive a dedicated evaluation section. Profiles connect an impressive credential to a relevant teaching subject | Open a profile or explore a preview |
| Video section | Hinglish preparation session and English CAT introduction | Lets the visitor judge the experience rather than relying only on credentials. Both are accessible without contact capture | Open a preview and assess clarity, pace and language |
| Study system | Learn, practise, review and resolve | Explains how the product supports preparation beyond “watch lectures.” Turns feature names into understandable activities | Consider whether the routine is usable |
| Fit guide | Exam, teaching language and preparation-stage choices | Provides useful interaction with no phone requirement. Recommendations are constrained to real, supportable options | Explore a matching option or request clarification |
| Secondary comparison | Expandable four-batch reference with plan-specific benefits and dated fees | Keeps course information available without allowing purchase cards to dominate P1 | Ask about an option after examining the evidence |
| Guidance form | Four fields, contact purpose, relevant prefill, preview/confirmation handling | A relevant request follows the evaluation sequence. It asks only for information needed to frame a counselling response | Submit a valid request once delivery is connected |
| FAQs | Language, faculty assignments, access, plan limits, refunds and outcome caveats | Addresses common unresolved questions close to the final decision | Resolve a doubt or return to guidance |
| Closing and mobile dock | Stable session and guidance links | Supports both “I need more evidence” and “I am ready to speak” intents | Continue evaluating or request help |

## How results and faculty are prioritised over batches

There is no price or enrolment card in the hero. The first major content is student outcomes, followed by testimonials, faculty and teaching previews. Batch selection is available only after the preparation system and within the optional fit flow. The full four-batch comparison is expandable. This gives outcomes and teachers more prominence without hiding prices from visitors who want to check them.

The page reuses all 76 matched student images, six testimonial photos and six uniquely attributed teacher portraits. It uses the seventh teacher’s initials where a verified portrait is unavailable. Teacher and student headshots share a consistent crop convention and frame size within their component, without stretching their aspect ratio. Original student photos remain in the profile dialog.

## What is personalized—and what is not

The guide filters by exam and teaching language. Preparation stage changes the practical advice, such as checking batch progress when restarting or checking the actual timetable when balancing work. It does not infer a person’s academic potential, income, admission odds or psychological vulnerability.

For CAT plus Hinglish it surfaces Core and Pioneer as options to compare. For CAT plus English it surfaces Pioneer English. For CAT + OMETs plus Hinglish it surfaces Pro. For English plus CAT + OMETs it requests clarification: the source materials contain conflicting coverage and do not establish a reliable base-plan match. This explicit boundary is preferable to displaying a confident but unsupported recommendation.

## Visual decisions

The user’s revised P0 is the visual reference: white canvas, navy accents, strong black typography, crisp borders, subtle grid texture and compact navigation. P1 uses Inter for interface copy and Space Grotesk for headings. Generous spacing separates the evidence types; the navy CAT 2026 panel makes its cohort boundary immediately visible.

Dialog details reveal on request. Nothing auto-plays. Carousels do not auto-advance. Price cards do not compete with faculty portraits in the early page. On phones, grids stack, profile carousels stay in one horizontal row and the form becomes a readable single column. A bottom bar preserves session and guidance access; it is suppressed while editing the form on touch devices.

## Content audit and unresolved inputs

1. **Student proof:** 76 historical learner records and a distinct six-student CAT 2026 creative are available. College conversions and percentiles are attributed to the source records, not independently validated with institutions. Confirm publication permissions before paid traffic.
2. **Faculty:** six teacher portraits are uniquely attributed. Bhaskar’s portrait is missing. The English brief includes Rahul Bathla alongside Bhaskar, Vikrant and Amit; the P1 English view reflects that source, with assignment confirmation messaging.
3. **Video scope:** the two provided videos are used as general public previews. The English video is an introduction, not a fabricated subject demo. Neither is attributed as a personal demo from every teacher. More subject-specific approved clips would improve the evaluation experience.
4. **Current product terms:** public official pages were reopened, but their readable output did not expose current fees. The expandable comparison therefore labels the existing 31 Dec 2026 P0 reference prices. Older briefs differ on fees, dates and some coverage. Start dates are not guessed.
5. **Lead system:** no endpoint is configured. Valid preview requests lead to a clearly marked preview thank-you page. Live submission and attribution reconciliation require the approved CRM endpoint, routing and response rules.
6. **Privacy/terms:** the form explains the requested phone/WhatsApp response without restoring the checkbox the owner removed earlier. Approved privacy and final contact wording remain launch inputs; this build does not invent legal URLs or make legal-compliance claims.

## Measurement plan

The page dispatches local, non-personal `mba:p1` events. These are integration hooks, not an installed analytics service.

| Question | Existing event or evidence | How to interpret it |
|---|---|---|
| Are visitors examining the evidence? | `result_profile_open`, `faculty_profile_open`, relevant `section_view` | Engagement with evidence; not proof of persuasion or purchase |
| Are people seeking a teaching preview? | `session_preview_open`, `session_player_loaded` | Intent to preview and player load; neither means the video was actually watched |
| Does the guide help narrow choices? | `fit_guide_completed`, `batch_guidance_click` | Guide completion and follow-on interest; compare with eventual lead quality |
| Are valid requests being accepted? | `qualified_guidance_request_confirmed` after endpoint success | A technically confirmed request; CRM must still establish sales qualification |
| Does P1 help the business? | CRM-qualified enquiries and paid enrolments attributed to P1 | The meaningful outcome, reconciled with campaign/session attribution |

Primary metric to establish with the sales team: **CRM-qualified, contactable enquiries per eligible P1 session**, segmented by traffic source. Follow with attended counselling and eventual enrolment. Guardrails should include invalid numbers, duplicate leads, contact complaints, abandonment, performance and mobile completion errors. A higher form count with worse contactability is not a win.

## Experiments worth running

- **Evidence order:** results → faculty versus faculty → results. Keep traffic source and offer constant. Measure qualified enquiry rate, not only CTA clicks.
- **Primary hero action:** “Meet your faculty” versus a specific, verified subject demo once such a clip is available. The latter cannot be fairly tested using an introductory video presented as a lesson.
- **Fit-guide value:** compare the guide with a direct comparison link. Measure whether the added interaction improves quality or merely adds effort.
- **Form placement:** current evidence-first form versus a compact optional hero enquiry link/card. Segment by intent; bottom-funnel branded visitors may behave differently from consideration traffic.

Choose sample size and stopping criteria using real baseline rates and the smallest meaningful improvement before starting. No numerical uplift is claimed from this research. Pair the experiment with a small set of observed sessions from actual CAT aspirants to learn which uncertainty remains unresolved.

## What was created

A self-contained P1 folder in plain HTML/CSS/JavaScript, with its own assets, source data, responsive layout, faculty and student dialogs, manual carousels, click-to-load video previews, preparation-fit guide, guidance form, thank-you page and this analysis. The existing P0 and P2 are preserved. It is ready for the owner’s GitHub workflow; no GitHub repository was created, pushed or published during this task.
