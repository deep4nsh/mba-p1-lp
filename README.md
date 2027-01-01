# P1 — Evaluation and consideration

Standalone HTML, CSS and JavaScript landing page, following the visual style of the user’s revised P0 at https://deep4nsh.github.io/mba-p0-lp/.

Open `index.html` through a local web server. Upload the contents of this folder to a standalone GitHub Pages repository; all paths are relative, and all images are under this page’s `assets/` folder. No dependency on P0 or P2. No build step or framework.

## Page order

1. Evidence-first hero with three named past learners, plus links to faculty and videos.
2. CAT 2026 results, kept separate from a searchable carousel of 76 historical learner profiles.
3. Six attributed testimonials, three immediately visible and three expandable.
4. Faculty profiles, language/subject filters and frameless detail dialogs.
5. Public video previews in Hinglish and English, without registration.
6. The learning/practice/test/doubt-support routine.
7. Optional, contact-free exam/language fit guide. Batch comparison is secondary and expandable.
8. Guidance form with preferences prefilled from the fit guide.
9. Practical FAQs, closing next steps and footer.

Full research, placement rationale, hypotheses, measurement plan and evidence limits: `P1-DESIGN-ANALYSIS.md`.

## Lead delivery

`lead-config.js` retains an empty endpoint. Preview form submissions are validated and navigate to `thank-you.html?mode=preview`; they do not send or store personal details. The notice on both pages explicitly says so. No name or phone is added to the URL, browser storage or analytics events.

To activate, configure an approved HTTPS JSON POST endpoint supporting CORS for the deployed origin. It must return HTTP 2xx with `{"success":true}` after accepting the request. Client-side code contains no CRM secrets. Server-side validation, abuse controls and deduplication must be implemented at that endpoint. Live lead delivery is untested until connected. The form uses a submission explanation, with no consent checkbox, consistent with the owner’s existing form preference; final legal/privacy copy is still needed before collecting live leads.

Payload: fullName, +91 phone, exam, examYear (2027), language, batch, optional preparationStage, source (mba-wallah-p1), submittedAt, allowlisted UTM attribution and contactRequestText. In-flight requests disable repeat submission and time out after 15 seconds. Failed/unconfirmed submissions stay on the form; only server-confirmed live requests navigate to the submitted confirmation.

## Videos

The source sheet supplies `A-XdbGuMP0Q` (Hinglish) and `OOjiSZNg9iQ` (English introduction). The page does not claim these are individual demos from every faculty member. A dialog first asks the visitor to load the YouTube player. The embed uses youtube-nocookie.com, with no autoplay, and is removed on close. A direct YouTube fallback is available. Third-party availability and playback remain dependent on YouTube, location and visitor settings.

## Results and faculty

- Local copies of all 76 matched learner originals and normalized thumbnails are included. The single-row carousel is manual and touch-scrollable. Search and filters reach every record. Full profiles retain original photos and the supplied college/batch records.
- CAT 2026’s six named percentiles come from the supplied creative. The creative dialog crops its outdated advertising footer from view. Historical gallery percentiles are not labelled as CAT 2026.
- Six testimonial texts/photos come from the supplied testimonial document. No invented stories or quotes.
- Six uniquely attributed teacher portraits are reused. Bhaskar has a consistently sized initials placeholder because a verified portrait remains unavailable.
- The refreshed English brief lists Bhaskar, Rahul Bathla, Vikrant Kathuria and Amit Surana. Rahul therefore appears in both language views. Current teaching assignments still need confirmation.

## Prices and source conflicts

Batch prices are deliberately secondary, inside the expandable comparison: Core ₹8,999; Pioneer Hinglish/English ₹9,499; Pro ₹14,999. These are explicitly dated P0 snapshots from 31 Dec 2026, not current offers. Freshly opened public product pages did not expose readable fee data; current fees could not be reverified. Briefs contain different older fees and inconsistent schedule/coverage fields. The page avoids selecting one unverified start date. For English CAT + OMETs, the fit guide explicitly flags the conflicting scope instead of manufacturing a matching base plan.

## Analytics

Non-personal `mba:p1` CustomEvents are dispatched locally: section_view, result_filter, result_profile_open, result_creative_open, faculty_language, faculty_subject, faculty_profile_open, session_preview_open, session_player_loaded, fit_guide_completed, batch_guidance_click and qualified_guidance_request_confirmed. No analytics provider is installed. Player load is not claimed as a completed video view. A qualified lead event occurs only after endpoint success. CRM quality and eventual enrolment require server/CRM reconciliation.

## Source files

- Main brief: https://docs.google.com/document/d/10gBU7YNrU13gqsasd_cvQSWvp1hXQbMaf8MTJUAlDqs/edit
- Funnel sheet: https://docs.google.com/spreadsheets/d/1RF4q-O8Pu0dMoJywIHZR6k52uldkzuiT1fiFuiwptW4/edit
- English Pioneer: https://docs.google.com/document/d/1JhyDFM6F2B7XUBedjI7AQwXC9Ea6cp0eIqHOipdY3u0/edit
- Hinglish Pioneer: https://docs.google.com/document/d/1FseDDTq4uRR-Ura2DAxk-P4iTZfbdUpYgW8f6Hd8v9I/edit
- Pro: https://docs.google.com/document/d/1c8D64PGEL-UdRgCRVcmtELRM8HTt9kLNlMuhA2xkRfY/edit
- Core: https://docs.google.com/document/d/1SFL_HQEL6xwWkbQDIA7Z6vrcQYqxAsYxMW7GD2eb1BE/edit
- Testimonials: https://docs.google.com/document/d/16QwldEMFJu1hiZ8GLzUCsO4MT3ApBbxNoh42Vv9vZhE/edit
- Student photos: https://drive.google.com/drive/folders/1RJTdStW_x2vdudoUKOOKFLxMDr2hMZMo
- Asset provenance is inherited from the owner’s P0 collection; no raw contact CSVs or scorecards are included.
