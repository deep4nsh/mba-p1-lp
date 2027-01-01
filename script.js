'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const money = value => '₹' + value.toLocaleString('en-IN');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const params = new URLSearchParams(location.search);

function track(event, data = {}) {
  document.dispatchEvent(new CustomEvent('mba:p1', { detail: { event, funnel: 'P1', ...data } }));
}

const learners = window.MBA_ACHIEVERS || [];
const portrait = (image, name, extra = '') =>
  `<span class="portrait-window ${extra}"><img src="${escapeHTML(image)}" alt="${escapeHTML(name)}" width="600" height="700" loading="lazy"></span>`;

// Shared native dialogs
const detailDialog = $('#detail-dialog');
const videoDialog = $('#video-dialog');
let detailTrigger = null;
let videoTrigger = null;

function openDetail(content, trigger) {
  detailTrigger = trigger || document.activeElement;
  $('#detail-content').innerHTML = content;
  detailDialog.showModal();
}
function closeDetail() {
  detailDialog.close();
}

detailDialog.querySelector('.dialog-close').addEventListener('click', closeDetail);
detailDialog.addEventListener('close', () => detailTrigger?.focus?.({ preventScroll: true }));
for (const dialog of [detailDialog, videoDialog]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
}

function openStudentModal(id, trigger) {
  const student = learners.find(item => item.id === id);
  if (!student) return;
  openDetail(`
    <div class="detail-layout">
      <div class="detail-visual">
        <img class="original-student" src="${escapeHTML(student.image)}" alt="${escapeHTML(student.name)}">
      </div>
      <div class="detail-info">
        <p class="eyebrow">PAST MBA WALLAH LEARNER</p>
        <h2 id="detail-title">${escapeHTML(student.name)}</h2>
        ${student.percentile ? `<div class="detail-score">${escapeHTML(student.percentile)}<small>%ile · published CAT result</small></div>` : ''}
        <div class="detail-fact">
          <span>RECORDED COLLEGE CONVERSIONS</span>
          <ul>${student.colleges.map(college => `<li>${escapeHTML(college)}</li>`).join('')}</ul>
        </div>
        ${student.batches.length ? `<div class="detail-fact"><span>PREPARATION BATCH</span><p>${student.batches.map(escapeHTML).join(' · ')}</p></div>` : ''}
        <p class="meta">Historical learner record, separate from the CAT 2026 result panel. Individual outcomes vary and are not guaranteed.</p>
      </div>
    </div>
  `, trigger);
  track('result_profile_open', { student: student.id });
}

// Hero mini avatar stack (clickable for full original-photo modal)
const heroIds = ['neal-shah', 'lakshay-gupta', 'tanisha-batra'];
$('#hero-learners').innerHTML = heroIds
  .map(id => learners.find(student => student.id === id))
  .filter(Boolean)
  .map(student => `
    <button type="button" class="avatar-btn" data-student="${escapeHTML(student.id)}" aria-label="View ${escapeHTML(student.name)} (${escapeHTML(student.percentile)}%ile)">
      ${portrait(student.thumbnail, student.name)}
    </button>
  `).join('');

$('#hero-learners').addEventListener('click', event => {
  const btn = event.target.closest('[data-student]');
  if (btn) openStudentModal(btn.dataset.student, btn);
});

// 76 Learner results carousel
let studentFilter = 'all';
function renderStudents() {
  const query = $('#student-search').value.trim().toLowerCase();
  const matches = learners.filter(student =>
    (studentFilter === 'all' || (studentFilter === 'iim' && student.isIIM) || (studentFilter === 'percentile' && Number(student.percentile) >= 99)) &&
    [student.name, ...student.colleges].join(' ').toLowerCase().includes(query)
  );
  $('#student-track').innerHTML = matches.map((student, index) => `
    <article class="student-card" aria-label="${index + 1} of ${matches.length}">
      <button type="button" class="student-open" data-student="${escapeHTML(student.id)}" aria-label="View ${escapeHTML(student.name)} result details">
        ${portrait(student.thumbnail || student.image, student.name)}
        <strong>${escapeHTML(student.name)}</strong>
        <span class="student-college">${escapeHTML(student.colleges.slice(0, 2).join(' · '))}${student.colleges.length > 2 ? ` <small>+${student.colleges.length - 2} more</small>` : ''}</span>
        ${student.percentile
          ? `<span class="student-score">${escapeHTML(student.percentile)}<small>%ile</small></span>`
          : '<span class="student-score college-result">College convert</span>'}
        <span class="student-record-label">${student.percentile ? 'Published CAT result' : 'Past cohort record'}</span>
        <span class="student-link">View full profile</span>
      </button>
    </article>
  `).join('') || '<p class="empty-state">No matching profiles. Try searching a college like IIM, FMS, or a student name.</p>';

  $('#student-count').textContent = `${matches.length} learner${matches.length === 1 ? '' : 's'} shown`;
  $$('[data-student-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.studentFilter === studentFilter)));
  $('#student-track').scrollLeft = 0;
  $('#student-track').dispatchEvent(new Event('carousel:reset'));
}

$('#student-search').addEventListener('input', renderStudents);
$$('[data-student-filter]').forEach(btn => btn.addEventListener('click', () => {
  studentFilter = btn.dataset.studentFilter;
  renderStudents();
  track('result_filter', { filter: studentFilter });
}));
$('#student-track').addEventListener('click', event => {
  const btn = event.target.closest('[data-student]');
  if (btn) openStudentModal(btn.dataset.student, btn);
});

$('#view-result-creative').addEventListener('click', event => {
  openDetail(`
    <div class="creative-details">
      <p class="eyebrow">CAT 2026 RESULT CREATIVE</p>
      <h2 id="detail-title">Six featured CAT 2026 achievers</h2>
      <div class="creative-crop">
        <img src="assets/results/cat-2026-achievers.png" alt="CAT 2026: Shantanu Sahay 99.82, Krishna Goyal 99.68, Shaurya Kapoor 99.61, Abhashish Tiwari 99.59, Prajwal Jha 99.47, Nimish Bagga 99.41 percentile" width="1920" height="1080">
      </div>
      <p class="meta" style="margin-top:14px">CAT 2026 results are shown separately from the 76 historical admission profiles below.</p>
    </div>
  `, event.currentTarget);
  track('result_creative_open');
});

// Testimonials
const testimonials = [
  ['Trideep Gorai', 'IIM Bangalore', 'trideep-gorai.jpg', 'I am extremely grateful to PW for their unparalleled support throughout my CAT 2024 journey.'],
  ['Bhumika Raghuwanshi', 'IIM Kozhikode', 'bhumika-raghuwanshi.jpg', 'I owe a huge part of my IIM Kozhikode success to PW. Their CAT preparation was rigorous yet supportive, ensuring that I improved steadily throughout the year.'],
  ['Gyara Yagnavalkya', 'IIM Ahmedabad', 'gyara-yagnavalkya.jpg', 'Getting into IIM Ahmedabad still feels like a dream, and PW played a major role in turning that dream into reality.'],
  ['Ayush Anand', 'IIM Lucknow', 'ayush-anand.jpg', 'My journey to IIM Lucknow would not have been possible without the constant guidance and motivation from PW.'],
  ['Abhyuday Singh', 'IIM Calcutta', 'abhyuday-singh.jpg', 'PW has been a pillar of support throughout my preparation for CAT 2024.'],
  ['Anubrata Saha', 'IIM Indore', 'anubrata-saha.jpg', 'My journey to IIM Indore was greatly shaped by the guidance I received from PW.']
];
const testimonialMarkup = ([name, college, image, quote]) => `
  <figure class="testimonial-card">
    <blockquote>“${escapeHTML(quote)}”</blockquote>
    <figcaption class="testimonial-person">
      <img src="assets/testimonials/${image}" alt="${escapeHTML(name)}" width="48" height="48" loading="lazy">
      <div><strong>${escapeHTML(name)}</strong><span>${escapeHTML(college)}</span></div>
    </figcaption>
  </figure>
`;
$('#testimonial-grid').innerHTML = testimonials.slice(0, 3).map(testimonialMarkup).join('');
$('#more-testimonials').innerHTML = testimonials.slice(3).map(testimonialMarkup).join('');

// Faculty
const faculty = [
  { id: 'rahul', name: 'Rahul Bathla Sir', subject: 'Quant', label: 'Quantitative Aptitude', image: 'rahul-bathla.webp', experience: '14 years teaching', background: 'IIT Roorkee alumnus', expertise: 'Quantitative Aptitude and competitive-exam preparation.', languages: ['hinglish', 'english'] },
  { id: 'vinit', name: 'Vinit Kakriya Sir', subject: 'Quant', label: 'Quantitative Aptitude', image: 'vinit-kakriya.webp', experience: '14+ years teaching', background: 'BE Mechanical · MBA Operations', expertise: 'Quantitative Aptitude for CAT, GMAT and other management entrance exams.', languages: ['hinglish'] },
  { id: 'juhi', name: 'Juhi Narula Ma’am', subject: 'VARC', label: 'Verbal Ability & Reading Comprehension', image: 'juhi-narula.webp', experience: '14+ years teaching', background: 'B.Tech · MHRM', expertise: 'Reading comprehension, vocabulary building and critical reasoning.', languages: ['hinglish'] },
  { id: 'vikrant', name: 'Vikrant Kathuria Sir', subject: 'VARC', label: 'Verbal Ability & Reading Comprehension', image: 'vikrant-kathuria.webp', experience: '23+ years teaching', background: 'VARC specialist · CAT, GMAT & OMETs', expertise: 'Verbal Ability and Reading Comprehension for management entrance exams.', languages: ['hinglish', 'english'] },
  { id: 'gourav', name: 'Gourav Gupta Sir', subject: 'DILR', label: 'Data Interpretation & Logical Reasoning', image: 'gourav-gupta.webp', experience: '17+ years teaching', background: 'LR & DI specialist', expertise: 'Logical Reasoning and Data Interpretation for management entrance preparation.', languages: ['hinglish'] },
  { id: 'amit', name: 'Amit Surana Sir', subject: 'DILR', label: 'Data Interpretation & Logical Reasoning', image: 'amit-surana.webp', experience: '11+ years teaching', background: 'BE Aeronautical Engineering', expertise: 'Logical Reasoning and Data Interpretation for CAT and other competitive exams.', languages: ['hinglish', 'english'] },
  { id: 'bhaskar', name: 'Bhaskar Sundaresan Sir', subject: 'Quant', label: 'Quantitative Aptitude', image: null, experience: '11+ years training', background: 'BE Electrical & Electronics · MBA', expertise: 'Quantitative Aptitude and Logical Reasoning training.', languages: ['english'] }
];

let facultyLanguage = 'hinglish';
const facultyPortrait = person => person.image
  ? portrait('assets/portraits/' + person.image, person.name)
  : '<span class="portrait-window"><span class="initials" aria-label="Portrait not available">BS</span></span>';

function renderFaculty() {
  const subject = $('#faculty-subject').value;
  const matches = faculty.filter(p => p.languages.includes(facultyLanguage) && (subject === 'all' || p.subject === subject));
  $('#faculty-track').innerHTML = matches.map((person, index) => `
    <article class="faculty-card" aria-label="${index + 1} of ${matches.length}">
      ${facultyPortrait(person)}
      <h3>${escapeHTML(person.name)}</h3>
      <p class="faculty-subject">${person.subject === 'Quant' ? 'Quantitative Aptitude' : person.subject}</p>
      <span class="faculty-experience">${escapeHTML(person.experience)}</span>
      <p class="faculty-credential">${escapeHTML(person.background)}</p>
      <button type="button" class="faculty-open" data-faculty="${person.id}" aria-haspopup="dialog" aria-label="View ${escapeHTML(person.name)} profile">View full profile →</button>
    </article>
  `).join('');
  $$('[data-faculty-language]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.facultyLanguage === facultyLanguage)));
  $('#faculty-context').textContent = facultyLanguage === 'english' ? 'Pioneer English faculty' : 'Core, Pioneer Hinglish & Pro faculty';
  $('#faculty-track').scrollLeft = 0;
  $('#faculty-track').dispatchEvent(new Event('carousel:reset'));
}

$$('[data-faculty-language]').forEach(btn => btn.addEventListener('click', () => {
  facultyLanguage = btn.dataset.facultyLanguage;
  renderFaculty();
  track('faculty_language', { language: facultyLanguage });
}));
$('#faculty-subject').addEventListener('change', () => {
  renderFaculty();
  track('faculty_subject', { subject: $('#faculty-subject').value });
});
$('#faculty-track').addEventListener('click', event => {
  const btn = event.target.closest('[data-faculty]');
  if (!btn) return;
  const person = faculty.find(item => item.id === btn.dataset.faculty);
  if (!person) return;
  openDetail(`
    <div class="detail-layout">
      <div class="detail-visual">${facultyPortrait(person)}</div>
      <div class="detail-info">
        <p class="eyebrow">MBA WALLAH FACULTY</p>
        <h2 id="detail-title">${escapeHTML(person.name)}</h2>
        <p class="detail-subject">${escapeHTML(person.label)}</p>
        <div class="detail-fact"><span>EXPERIENCE</span><p>${escapeHTML(person.experience)}</p></div>
        <div class="detail-fact"><span>BACKGROUND</span><p>${escapeHTML(person.background)}</p></div>
        <div class="detail-fact"><span>SUBJECT EXPERTISE</span><p>${escapeHTML(person.expertise)}</p></div>
        <div class="detail-fact"><span>MAPPED BATCHES</span><p>${facultyLanguage === 'english' ? 'Pioneer English' : 'Core, Pioneer Hinglish & Pro'}</p></div>
        <button class="button" type="button" data-modal-session>Watch free session previews ↓</button>
      </div>
    </div>
  `, btn);
  track('faculty_profile_open', { faculty: person.id, language: facultyLanguage });
});

detailDialog.addEventListener('click', event => {
  if (event.target.closest('[data-modal-session]')) {
    closeDetail();
    $('#classes').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
  const enquireBtn = event.target.closest('[data-course]');
  if (enquireBtn) {
    const course = courses.find(c => c.id === enquireBtn.dataset.course);
    if (course) {
      closeDetail();
      applyCourseSelection(course);
    }
  }
});

// Accessible manual carousels
function setupCarousel(shell) {
  const viewport = shell.querySelector('.carousel-track');
  const prev = shell.querySelector('[data-previous]');
  const next = shell.querySelector('[data-next]');
  const position = shell.querySelector('[data-position]');

  function update() {
    const cards = [...viewport.querySelectorAll('article')];
    const max = viewport.scrollWidth - viewport.clientWidth;
    prev.disabled = viewport.scrollLeft <= 3;
    next.disabled = viewport.scrollLeft >= max - 3;
    prev.hidden = next.hidden = max <= 3;
    const box = viewport.getBoundingClientRect();
    const visible = cards.map((card, i) => ({ i, r: card.getBoundingClientRect() })).filter(({ r }) => r.left < box.right - 24 && r.right > box.left + 24);
    position.textContent = visible.length ? `${visible[0].i + 1}–${visible[visible.length - 1].i + 1} / ${cards.length}` : '';
  }

  function advance(direction) {
    const card = viewport.querySelector('article');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(viewport).gap) || 18;
    viewport.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  prev.addEventListener('click', () => advance(-1));
  next.addEventListener('click', () => advance(1));
  viewport.addEventListener('scroll', update, { passive: true });
  viewport.addEventListener('carousel:reset', () => requestAnimationFrame(update));
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      advance(event.key === 'ArrowRight' ? 1 : -1);
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      viewport.scrollTo({ left: event.key === 'Home' ? 0 : viewport.scrollWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  });
  new ResizeObserver(update).observe(viewport);
  update();
}

renderStudents();
renderFaculty();
$$('[data-carousel]').forEach(setupCarousel);

// Video preview dialogs
const videos = {
  hinglish: { id: 'A-XdbGuMP0Q', title: 'CAT preparation session (Hinglish)', thumb: 'assets/videos/hinglish-thumb.jpg' },
  english: { id: 'OOjiSZNg9iQ', title: 'All about CAT: English introduction', thumb: 'assets/videos/english-thumb.jpg' }
};
let currentVideo;
$$('[data-video]').forEach(button => button.addEventListener('click', () => {
  currentVideo = videos[button.dataset.video];
  videoTrigger = button;
  $('#video-title').textContent = currentVideo.title;
  $('#video-fallback').href = 'https://www.youtube.com/watch?v=' + currentVideo.id;
  $('#video-frame').innerHTML = `<button type="button" class="video-load-button" id="load-video" style="background:linear-gradient(rgba(11,20,48,0.58),rgba(11,20,48,0.72)),url('${escapeHTML(currentVideo.thumb)}') center/cover no-repeat"><span>▶ Load video preview</span><small>Loads YouTube privacy-enhanced player (no autoplay).</small></button>`;
  videoDialog.showModal();
  track('session_preview_open', { language: button.dataset.video });
}));
$('#video-frame').addEventListener('click', event => {
  if (!event.target.closest('#load-video')) return;
  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + currentVideo.id + '?rel=0';
  frame.title = currentVideo.title;
  frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#video-frame').replaceChildren(frame);
  track('session_player_loaded', { video: currentVideo.id });
});
videoDialog.querySelector('.dialog-close').addEventListener('click', () => videoDialog.close());
videoDialog.addEventListener('close', () => {
  $('#video-frame').replaceChildren();
  videoTrigger?.focus?.({ preventScroll: true });
});

// Concrete CAT 2027 batches (matching P0 source snapshots)
const courses = [
  { id: 'core', shortName: 'Core 2027', name: 'MBA Core 2027', language: 'Hinglish', exam: 'CAT', price: 8999, plan: 'Batch', start: '05 Oct 2026', end: '21 Aug 2027', fit: 'Focused CAT preparation from fundamentals to mocks.' },
  { id: 'pioneer', shortName: 'Pioneer Hinglish', name: 'MBA Pioneer 2027', language: 'Hinglish', exam: 'CAT', price: 9499, plan: 'Batch', start: '15 Dec 2026', end: '31 Aug 2027', fit: 'December-start CAT batch with structured schedule.' },
  { id: 'english', shortName: 'Pioneer English', name: 'MBA Pioneer 2027 English', language: 'English', exam: 'CAT', price: 9499, plan: 'Batch', start: 'Confirm start date', end: '31 Aug 2027', fit: 'Complete CAT 2027 preparation taught in English.' },
  { id: 'pro', shortName: 'MBA Pro 2027', name: 'MBA Pro 2027', language: 'Hinglish', exam: 'CAT + OMETs', price: 14999, plan: 'Pro', start: '05 Oct 2026', end: '21 Aug 2027', fit: 'CAT + OMETs with printed books, GDPI & Khazana.' }
];

let batchFilter = 'all';
function renderBatches() {
  const list = courses.filter(c => batchFilter === 'all' || c.language.toLowerCase() === batchFilter);
  $('#batch-options').innerHTML = list.map(c => `
    <article class="batch-card ${c.id === 'pro' ? 'featured' : ''}" data-course-card="${c.id}">
      <div class="batch-labels">
        <span class="badge">${c.exam}</span>
        <span>${c.language}</span>
      </div>
      <h4>${escapeHTML(c.name)}</h4>
      <div class="batch-dates">
        <span>Starts: <b>${escapeHTML(c.start)}</b></span>
        <span>Ends: <b>${escapeHTML(c.end)}</b></span>
        <span>Access until: <b>31 Mar 2028</b></span>
      </div>
      <div class="batch-fee">
        <small>${c.plan} plan · checked 31 Dec 2026</small>
        <strong>${money(c.price)}</strong><span> / course</span>
      </div>
      <ul class="batch-features">
        <li>Live + recorded classes &amp; notes</li>
        <li>DPPs with faculty video solutions</li>
        <li>20+ mocks &amp; 50+ weekly tests</li>
        <li>24×7 doubt support</li>
      </ul>
      <div class="batch-extra ${c.id === 'pro' ? 'has-extras' : ''}">
        <strong>${c.id === 'pro' ? 'Included in Pro' : 'Not in base Batch tier'}</strong>
        ${c.id === 'pro'
          ? 'OMETs, GDPI, 4 printed books, Infinite Practice & Khazana.'
          : 'OMETs, GDPI, books & Khazana require an upgrade.'}
      </div>
      <div class="batch-actions">
        <button type="button" class="button ${c.id === 'pro' ? '' : 'button-outline'}" data-batch-details="${c.id}">View details +</button>
        <button type="button" class="text-button" data-course="${c.id}">Get counselling →</button>
      </div>
    </article>
  `).join('');
  $$('[data-batch-filter]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.batchFilter === batchFilter)));
}

$$('[data-batch-filter]').forEach(btn => btn.addEventListener('click', () => {
  batchFilter = btn.dataset.batchFilter;
  renderBatches();
}));
renderBatches();

function openBatchModal(id, trigger) {
  const c = courses.find(item => item.id === id);
  if (!c) return;
  openDetail(`
    <div style="padding:56px 30px 30px">
      <p class="eyebrow">${escapeHTML(c.exam)} · ${escapeHTML(c.language)} · 2027</p>
      <h2 id="detail-title" style="margin:10px 0 8px">${escapeHTML(c.name)}</h2>
      <p style="font-size:14px">${escapeHTML(c.fit)}</p>
      <dl class="batch-dl">
        <dt>Plan tier</dt><dd>${c.plan}</dd>
        <dt>Fee checked 31 Dec 2026</dt><dd>${money(c.price)}</dd>
        <dt>Teaching starts</dt><dd>${c.start}</dd>
        <dt>Teaching ends</dt><dd>${c.end}</dd>
        <dt>Access valid until</dt><dd>31 Mar 2028</dd>
      </dl>
      <ul style="padding-left:18px;font-size:14px;line-height:1.8;color:#27272a;margin:12px 0 16px">
        <li>Live lectures, unlimited recorded playback &amp; class notes</li>
        <li>DPPs with faculty video solutions</li>
        <li>20+ full-length mocks &amp; 50+ weekly tests</li>
        <li>24×7 doubt support (PW Doubt Engine)</li>
        ${c.id === 'pro' ? '<li>OMETs prep, 4 printed books, Infinite Practice, Khazana &amp; GDPI</li>' : '<li>OMETs, GDPI, books &amp; Khazana available via Pro upgrade</li>'}
      </ul>
      <p class="meta">Refunds after purchase are not allowed per batch FAQ. Confirm current fee, taxes, and schedule with a counsellor.</p>
      <button type="button" class="button" style="width:100%;margin-top:16px" data-course="${c.id}">Get counselling for ${escapeHTML(c.shortName)} →</button>
    </div>
  `, trigger);
  track('batch_details_view', { batch: c.id });
}

// Desktop & Mobile Side-by-Side Comparison
const comparisonRows = [
  ['Plan tier', ...courses.map(c => c.plan)],
  ['Exam coverage', ...courses.map(c => c.exam)],
  ['Language', ...courses.map(c => c.language)],
  ['Start date', ...courses.map(c => c.start)],
  ['Live + recorded classes & notes', ...courses.map(() => 'Included')],
  ['DPPs + video solutions', ...courses.map(() => 'Included')],
  ['20+ mocks & 50+ weekly tests', ...courses.map(() => 'Included')],
  ['24×7 doubt support', ...courses.map(() => 'Included')],
  ['OMETs preparation', ...courses.map(c => c.id === 'pro' ? 'Included' : 'Not included')],
  ['GDPI preparation', ...courses.map(c => c.id === 'pro' ? 'Included' : 'Not included')],
  ['4 printed books', ...courses.map(c => c.id === 'pro' ? 'Included' : 'Not included')],
  ['Infinite Practice & Khazana', ...courses.map(c => c.id === 'pro' ? 'Included' : 'Not included')],
  ['1:1 mentorship', ...courses.map(() => 'Infinity Pro')],
  ['Access valid until', ...courses.map(() => '31 Mar 2028')]
];

const formatComparisonVal = val => val === 'Included'
  ? '<span class="comparison-included">✓ Included</span>'
  : val === 'Not included'
    ? '<span class="comparison-excluded">— Not included</span>'
    : escapeHTML(val);

$('#comparison-head').innerHTML = `<tr><th scope="col">Feature</th>${courses.map(c =>
  `<th scope="col">${escapeHTML(c.shortName)}<small>${c.plan} · ${c.language}</small><span class="comparison-fee">${money(c.price)}</span></th>`
).join('')}</tr>`;

$('#comparison-body').innerHTML = comparisonRows.map(row =>
  `<tr><th scope="row">${escapeHTML(row[0])}</th>${row.slice(1).map(v => `<td>${formatComparisonVal(v)}</td>`).join('')}</tr>`
).join('') + `<tr><th scope="row">Full details</th>${courses.map(c =>
  `<td><button type="button" class="text-button" data-batch-details="${c.id}">View details →</button></td>`
).join('')}</tr>`;

const mobileCompare = $('#mobile-comparison');
let comparedBatches = ['core', 'pro'];
function renderMobileComparison() {
  mobileCompare.innerHTML = `
    <div class="mobile-compare-pickers">
      ${comparedBatches.map((id, i) => `
        <label for="compare-batch-${i}">Batch ${i + 1}
          <select id="compare-batch-${i}" data-compare-index="${i}">
            ${courses.map(c => `<option value="${c.id}" ${c.id === id ? 'selected' : ''}>${escapeHTML(c.shortName)}</option>`).join('')}
          </select>
        </label>
      `).join('')}
    </div>
    <div class="mobile-compare-prices">
      ${comparedBatches.map(id => {
        const c = courses.find(item => item.id === id);
        return `<div><strong>${money(c.price)}</strong><span>${c.plan} · ${c.language}</span></div>`;
      }).join('')}
    </div>
    <dl class="mobile-compare-rows">
      ${comparisonRows.filter(r => r[0] !== 'Plan tier').map(row => `
        <div class="mobile-compare-feature">
          <dt>${escapeHTML(row[0])}</dt>
          <dd>${comparedBatches.map(id => `<span>${formatComparisonVal(row[courses.findIndex(c => c.id === id) + 1])}</span>`).join('')}</dd>
        </div>
      `).join('')}
    </dl>
    <div class="mobile-compare-actions">
      ${comparedBatches.map(id => `<button type="button" data-batch-details="${id}">Details: ${escapeHTML(courses.find(c => c.id === id).shortName)}</button>`).join('')}
    </div>
  `;
}
mobileCompare.addEventListener('change', event => {
  if (!event.target.matches('[data-compare-index]')) return;
  const idx = Number(event.target.dataset.compareIndex);
  const other = 1 - idx;
  comparedBatches[idx] = event.target.value;
  if (comparedBatches[idx] === comparedBatches[other]) {
    comparedBatches[other] = courses.find(c => c.id !== comparedBatches[idx]).id;
  }
  renderMobileComparison();
  document.getElementById('compare-batch-' + idx)?.focus({ preventScroll: true });
});
renderMobileComparison();

// Fit guide
let fitPreferences = null;
let enquiryBatch = 'undecided';

function updateSelectedBatchBanner(course) {
  const banner = $('#selected-batch-banner');
  if (!course) {
    banner.hidden = true;
    enquiryBatch = 'undecided';
    return;
  }
  enquiryBatch = course.id;
  $('#selected-batch-label').textContent = `${course.name} (${money(course.price)})`;
  banner.hidden = false;
}
$('#clear-batch-selection').addEventListener('click', () => updateSelectedBatchBanner(null));

function applyCourseSelection(course) {
  updateSelectedBatchBanner(course);
  $('#lead-exam').value = course.exam === 'CAT' ? 'CAT 2027' : 'CAT + OMETs 2027';
  $('#lead-language').value = course.language;
  $('#guidance').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  $('#lead-name').focus({ preventScroll: true });
  track('batch_guidance_click', { batch: course.id });
}

$('#fit-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const exam = data.get('fitExam');
  const language = data.get('fitLanguage');
  const stage = data.get('fitStage');
  const concern = data.get('fitConcern');
  fitPreferences = { exam, language, stage, concern };

  const matches = courses.filter(c => c.language.toLowerCase() === language && (exam === 'omets' ? c.id === 'pro' : c.id !== 'pro'));
  const stageTips = {
    beginning: 'Start with live concept lectures in sequence, then solve each lecture’s DPP before moving to weekly tests.',
    restarting: 'Check where the live batch has reached so you can plan any recorded catch-up alongside mocks.',
    balancing: 'Confirm live evening timings and lean on unlimited recordings (active till 31 Mar 2028) for busy weeks.'
  };

  updateSelectedBatchBanner(null);
  $('#fit-results').innerHTML = `
    <span class="eyebrow">MATCH: ${language.toUpperCase()} · ${exam === 'omets' ? 'CAT + OMETS' : 'CAT 2027'}</span>
    <h3>${matches.length === 0 ? 'Confirm English CAT + OMETs coverage' : matches.length === 1 ? '1 matching batch found' : '2 matching batches to compare'}</h3>
    <p>${stageTips[stage]}</p>
    ${matches.length === 0
      ? '<p class="fit-caution">Our English base listing covers CAT 2027 (Pioneer English, ₹9,499). Speak with a counsellor to confirm current English-medium OMETs upgrade options.</p>'
      : `<div class="fit-recommendations">${matches.map(c => `
          <div class="fit-option">
            <div>
              <strong>${escapeHTML(c.name)}</strong>
              <span>${c.plan} plan · Starts ${c.start} · Access till 31 Mar 2028</span>
            </div>
            <div style="text-align:right">
              <span class="fit-price">${money(c.price)}</span>
              <button type="button" class="text-button" data-course="${c.id}" style="min-height:32px;font-size:12px">Select →</button>
            </div>
          </div>
        `).join('')}</div>`}
    <button type="button" class="text-button" id="fit-guidance" style="align-self:flex-start;margin-top:14px">Send this summary to a counsellor →</button>
  `;
  $('#lead-exam').value = exam === 'omets' ? 'CAT + OMETs 2027' : 'CAT 2027';
  $('#lead-language').value = language === 'english' ? 'English' : 'Hinglish';
  if (concern && $('#lead-concern')) $('#lead-concern').value = concern;
  track('fit_guide_completed', { exam, language, stage, concern, options: matches.map(c => c.id) });
});

document.addEventListener('click', event => {
  const doubtBtn = event.target.closest('[data-concern]');
  if (doubtBtn) {
    const concernVal = doubtBtn.dataset.concern;
    if ($('#lead-concern')) $('#lead-concern').value = concernVal;
    $('#guidance').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    $('#lead-name').focus({ preventScroll: true });
    track('doubt_card_click', { concern: concernVal });
    return;
  }
  const detailsBtn = event.target.closest('[data-batch-details]');
  if (detailsBtn) {
    openBatchModal(detailsBtn.dataset.batchDetails, detailsBtn);
    return;
  }
  const courseBtn = event.target.closest('[data-course]');
  if (courseBtn && !detailDialog.contains(courseBtn)) {
    const course = courses.find(item => item.id === courseBtn.dataset.course);
    if (course) applyCourseSelection(course);
    return;
  }
  if (event.target.closest('#fit-guidance')) {
    $('#guidance').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    $('#lead-name').focus({ preventScroll: true });
  }
});

// Mobile menu
const menuToggle = $('.menu-toggle');
const mobileNav = $('#mobile-nav');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNav.hidden = true;
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  mobileNav.hidden = open;
});
mobileNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
matchMedia('(min-width: 960px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

// Lead form
const endpoint = typeof window.MBA_LEAD_CONFIG?.endpoint === 'string' ? window.MBA_LEAD_CONFIG.endpoint.trim() : '';
const leadButton = $('#lead-submit');
let sending = false;

if (!endpoint) {
  leadButton.textContent = 'Request free guidance ↗';
}

const leadFields = [$('#lead-name'), $('#lead-phone'), $('#lead-exam'), $('#lead-language'), $('#lead-concern')];
const errors = {
  'lead-name': 'Enter your full name (at least 2 characters).',
  'lead-phone': 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
  'lead-exam': 'Choose your target exam.',
  'lead-language': 'Choose a teaching language.',
  'lead-concern': 'Choose what you need help with most.'
};

function validateField(field) {
  const valid = field.id === 'lead-name'
    ? field.value.trim().length >= 2 && /\p{L}/u.test(field.value)
    : field.id === 'lead-phone'
      ? /^[6-9][0-9]{9}$/.test(field.value)
      : field.value !== '';
  $('#' + field.id + '-error').textContent = valid ? '' : errors[field.id];
  field.setAttribute('aria-invalid', String(!valid));
  return valid;
}

leadFields.forEach(field => {
  field.addEventListener('blur', () => {
    if (field.value || field.getAttribute('aria-invalid') === 'true') validateField(field);
  });
  field.addEventListener('input', () => {
    if (field.id === 'lead-phone') {
      field.value = field.value.replace(/\D/g, '').slice(0, 10);
      $('#phone-count').textContent = `${field.value.length}/10`;
    }
    if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    $('#lead-status').textContent = '';
  });
});

for (const field of [$('#lead-exam'), $('#lead-language')]) {
  field.addEventListener('change', () => {
    if (enquiryBatch !== 'undecided') updateSelectedBatchBanner(null);
  });
}

$('#lead-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  const invalid = leadFields.filter(field => !validateField(field));
  if (invalid.length) {
    $('#lead-status').textContent = 'Please check the highlighted fields.';
    invalid[0].focus();
    return;
  }
  if (!endpoint) {
    location.assign('thank-you.html?mode=preview');
    return;
  }
  let destination;
  try {
    destination = new URL(endpoint);
    if (destination.protocol !== 'https:') throw new Error('HTTPS required');
  } catch {
    $('#lead-status').textContent = 'Online requests are unavailable. Please call +91 80468 00946.';
    return;
  }
  const attribution = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    if (params.get(key)) attribution[key] = params.get(key).slice(0, 200);
  }
  const payload = {
    fullName: $('#lead-name').value.trim(),
    phone: '+91' + $('#lead-phone').value,
    exam: $('#lead-exam').value,
    examYear: '2027',
    language: $('#lead-language').value,
    mainConcern: $('#lead-concern').value,
    batch: enquiryBatch,
    preparationStage: fitPreferences?.stage || null,
    source: 'mba-wallah-p1',
    submittedAt: new Date().toISOString(),
    attribution,
    contactRequestText: $('.form-contact-note').textContent
  };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  sending = true;
  leadButton.disabled = true;
  leadButton.setAttribute('aria-busy', 'true');
  leadButton.textContent = 'Sending request…';
  try {
    const response = await fetch(destination.href, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('Request failed');
    const data = await response.json();
    if (data.success !== true) throw new Error('Unconfirmed response');
    track('qualified_guidance_request_confirmed', { exam: payload.exam, language: payload.language, batch: payload.batch });
    location.assign('thank-you.html?mode=submitted');
  } catch {
    $('#lead-status').textContent = 'We could not confirm your request. Please try again or call +91 80468 00946.';
  } finally {
    clearTimeout(timeout);
    sending = false;
    leadButton.disabled = false;
    leadButton.removeAttribute('aria-busy');
    leadButton.textContent = 'Request free counselling ↗';
  }
});

// Pre-select batch/medium from URL params if passed
const urlBatch = courses.find(c => c.id === params.get('batch'));
if (urlBatch) {
  updateSelectedBatchBanner(urlBatch);
  $('#lead-exam').value = urlBatch.exam === 'CAT' ? 'CAT 2027' : 'CAT + OMETs 2027';
  $('#lead-language').value = urlBatch.language;
}

// Section view tracking (non-personal)
const observedSections = new Set();
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting && !observedSections.has(entry.target.id)) {
      observedSections.add(entry.target.id);
      track('section_view', { section: entry.target.id });
    }
  }
}, { threshold: 0.2 });
['results', 'faculty', 'classes', 'curriculum', 'find-fit', 'batches', 'guidance'].forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// Dynamic chrome offsets
function measureChrome() {
  document.documentElement.style.setProperty('--header', $('.site-header').getBoundingClientRect().height + 'px');
  const dock = $('.mobile-dock');
  document.documentElement.style.setProperty('--dock', getComputedStyle(dock).display === 'none' ? '0px' : Math.ceil(dock.getBoundingClientRect().height) + 'px');
}
new ResizeObserver(measureChrome).observe($('.site-header'));
new ResizeObserver(measureChrome).observe($('.mobile-dock'));
window.addEventListener('resize', measureChrome, { passive: true });
measureChrome();
