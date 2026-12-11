'use strict';

/* NC Permit Test — plain JavaScript, no build step. */

const STANDARD_COUNT = 25;
const STANDARD_PASS = 20;
const SIGN_COUNT = 12;
const SIGN_PASS = 9;

const app = document.getElementById('app');

let round = null;

/* ---------- Helpers ---------- */

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeItem(question) {
  return {
    q: question.q,
    choices: shuffle([question.correct].concat(question.wrong)),
    correct: question.correct,
    why: question.why,
    picked: null
  };
}

/* ---------- Round setup ---------- */

function startRound(mode) {
  let items;
  let label;
  let passMark;

  if (mode === 'standard') {
    items = shuffle(window.QUESTIONS).slice(0, STANDARD_COUNT).map(makeItem);
    label = 'Standard test';
    passMark = STANDARD_PASS;
  } else if (mode === 'marathon') {
    items = shuffle(window.QUESTIONS).map(makeItem);
    label = 'Marathon';
    passMark = null;
  } else {
    items = shuffle(window.SIGN_QUESTIONS).slice(0, SIGN_COUNT).map(makeItem);
    label = 'Road signs';
    passMark = SIGN_PASS;
  }

  round = { mode, label, items, index: 0, score: 0, passMark };
  renderQuestion();
}

/* ---------- Screens ---------- */

function renderHome() {
  round = null;
  const bankSize = window.QUESTIONS.length;
  app.innerHTML = `
    <div class="home">
      <header>
        <p class="eyebrow">North Carolina</p>
        <h1>Learner permit practice</h1>
        <p class="lede">Questions built from the NC Driver Handbook. Works offline once loaded.</p>
      </header>
      <nav class="menu" aria-label="Choose a mode">
        <button class="card primary" data-mode="standard">
          <span class="card-title">Standard test</span>
          <span class="card-note">25 questions · 20 correct to pass</span>
        </button>
        <button class="card" data-mode="marathon">
          <span class="card-title">Marathon</span>
          <span class="card-note">All ${bankSize} questions · review every miss</span>
        </button>
        <button class="card" data-mode="signs">
          <span class="card-title">Road signs</span>
          <span class="card-note">12 questions · 9 correct to pass</span>
        </button>
      </nav>
      <p class="fineprint">
        The sign test is a separate DMV test. This app is a study aid, not an NCDMV product.
      </p>
    </div>
  `;
}

function renderQuestion() {
  const item = round.items[round.index];
  const total = round.items.length;
  const answered = item.picked !== null;
  const done = round.index + (answered ? 1 : 0);
  const percent = (done / total) * 100;

  app.innerHTML = `
    <div class="round">
      <header class="topbar">
        <button class="icon-button" data-action="quit" aria-label="Leave this round">
          <span aria-hidden="true">✕</span>
        </button>
        <div class="topbar-text">
          <span class="mode-label">${escapeHtml(round.label)}</span>
          <span class="progress-text">${round.index + 1} of ${total}</span>
        </div>
        <span class="score-pill" aria-label="${round.score} correct so far">${round.score} ✓</span>
      </header>
      <div
        class="progress-track"
        role="progressbar"
        aria-label="Round progress"
        aria-valuemin="0"
        aria-valuemax="${total}"
        aria-valuenow="${done}"
      >
        <div class="progress-fill" style="width: ${percent.toFixed(2)}%"></div>
      </div>
      <section class="question-area">
        <h1 class="question">${escapeHtml(item.q)}</h1>
        <div class="choices" role="group" aria-label="Answer choices">
          ${item.choices
            .map((choice, index) => choiceButton(item, choice, index, answered))
            .join('')}
        </div>
        <div aria-live="polite">${answered ? feedbackHtml(item) : ''}</div>
      </section>
      ${
        answered
          ? `<div class="footer">
               <button class="primary-button" data-action="next">
                 ${round.index + 1 === total ? 'See results' : 'Next question'}
               </button>
             </div>`
          : ''
      }
    </div>
  `;

  if (answered) {
    app.querySelector('[data-action="next"]').focus();
  }
}

function choiceButton(item, choice, index, answered) {
  let state = '';
  if (answered && choice === item.correct) state = 'is-correct';
  if (answered && choice === item.picked && choice !== item.correct) state = 'is-chosen-wrong';

  return `
    <button
      class="choice ${state}"
      data-choice="${index}"
      ${answered ? 'disabled' : ''}
      ${answered ? `aria-label="${escapeHtml(choice)}${state === 'is-correct' ? ' — correct answer' : ''}"` : ''}
    >
      <span class="choice-index" aria-hidden="true">${'ABCD'[index]}</span>
      <span class="choice-text">${escapeHtml(choice)}</span>
    </button>
  `;
}

function feedbackHtml(item) {
  const right = item.picked === item.correct;
  return `
    <div class="feedback ${right ? '' : 'is-wrong'}">
      <p class="feedback-title">${right ? 'Correct' : 'Not quite'}</p>
      ${right ? '' : `<p class="feedback-answer"><strong>Correct answer:</strong> ${escapeHtml(item.correct)}</p>`}
      <p class="feedback-why">${escapeHtml(item.why)}</p>
    </div>
  `;
}

function renderResult() {
  const total = round.items.length;
  const correct = round.score;
  const missed = round.items.filter((item) => item.picked !== item.correct);
  const passed = round.passMark === null ? null : correct >= round.passMark;

  let badge = '';
  if (passed === true) badge = '<span class="badge is-pass">Pass</span>';
  if (passed === false) badge = '<span class="badge is-fail">Fail</span>';
  if (passed === null) badge = '<span class="badge">Complete</span>';

  const heading =
    passed === null ? 'Marathon finished' : passed ? 'You passed' : 'Not this time';

  let detail = '';
  if (round.passMark === null) {
    detail = 'Every question, one pass. Read the misses below, then run it again.';
  } else if (correct < round.passMark) {
    detail = `You need ${round.passMark} of ${total} to pass. A fresh set of questions is ready.`;
  } else {
    detail = `You need ${round.passMark} of ${total} to pass. Keep the streak going.`;
  }

  const reviewHtml = missed.length
    ? `
      <section class="review">
        <h2>${missed.length === 1 ? '1 question missed' : `${missed.length} questions missed`}</h2>
        ${missed
          .map(
            (item) => `
          <div class="review-item">
            <p class="review-question">${escapeHtml(item.q)}</p>
            <p class="review-line is-wrong">You chose: ${escapeHtml(item.picked)}</p>
            <p class="review-line is-correct">Correct: ${escapeHtml(item.correct)}</p>
            <p class="review-why">${escapeHtml(item.why)}</p>
          </div>
        `
          )
          .join('')}
      </section>
    `
    : '';

  app.innerHTML = `
    <div class="result">
      ${badge}
      <h1>${heading}</h1>
      <p class="score-line"><strong>${correct} of ${total}</strong> correct</p>
      <p class="score-line">${escapeHtml(detail)}</p>
      <div class="result-actions">
        <button class="primary-button" data-action="retry">
          ${round.mode === 'standard' ? 'New test, new questions' : 'Run it again'}
        </button>
        <button class="ghost-button" data-action="home">Back to start</button>
      </div>
      ${reviewHtml}
    </div>
  `;
}

/* ---------- Interaction ---------- */

app.addEventListener('click', (event) => {
  const modeButton = event.target.closest('[data-mode]');
  if (modeButton) {
    startRound(modeButton.dataset.mode);
    return;
  }

  const choice = event.target.closest('[data-choice]');
  if (choice && round) {
    const item = round.items[round.index];
    if (item.picked !== null) return;
    const picked = item.choices[Number(choice.dataset.choice)];
    item.picked = picked;
    if (picked === item.correct) round.score += 1;
    renderQuestion();
    return;
  }

  const action = event.target.closest('[data-action]');
  if (!action) return;

  if (action.dataset.action === 'quit') {
    if (round.index > 0 && !window.confirm('Leave this round and lose your progress?')) return;
    renderHome();
  } else if (action.dataset.action === 'next') {
    round.index += 1;
    if (round.index >= round.items.length) {
      renderResult();
    } else {
      renderQuestion();
    }
  } else if (action.dataset.action === 'retry') {
    startRound(round.mode);
  } else if (action.dataset.action === 'home') {
    renderHome();
  }
});

/* ---------- Boot ---------- */

renderHome();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* Offline support is a bonus; the app still works online. */
    });
  });
}
