const $ = id => document.getElementById(id);
const EXAM_MINUTES = 60;
const DRAFT_KEY = 'examDraft';
let examNo = null;
let questions = [];
let answers = {};
let deadline = 0;
let ticker = null;
let ended = false;
let submitting = false;

function parseExam(markdown) {
  const blocks = [...markdown.matchAll(/^### Câu (\d+)[^\n]*\n\n([\s\S]*?)(?=^### Câu |(?![\s\S]))/gm)];
  return blocks.map((match) => {
    const lines = match[2].trim().split('\n');
    const firstOption = lines.findIndex((line) => /^[A-D]\. /.test(line));
    return {
      number: Number(match[1]),
      prompt: lines.slice(0, firstOption).join('\n'),
      options: lines.slice(firstOption)
        .filter((line) => /^[A-D]\. /.test(line))
        .map((line) => line.slice(3)),
    };
  }).filter((question) => question.options.length === 4);
}

async function fetchExamAsset(filename) {
  const localResponse = await fetch('./' + filename);
  if (localResponse.ok) return localResponse;
  return fetch('https://raw.githubusercontent.com/sinzxjee/hocpython/main/' + filename);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ examNo, answers, deadline }));
  } catch {
    $('answer-progress').textContent = 'Không thể lưu bài trên trình duyệt này.';
  }
}

function renderAnswerProgress() {
  const answered = Object.keys(answers).length;
  $('answer-progress').textContent = 'Đã trả lời ' + answered + ' / 40 câu';
  $('progress').textContent = '40 câu · ' + answered + ' đã trả lời';
  $('answer-meter').value = answered;
  const nav = $('question-nav');
  nav.innerHTML = questions.map((question, index) =>
    '<a href="#q' + index + '" aria-label="Đi đến câu ' + question.number
      + '" title="Câu ' + question.number + '" class="'
      + (answers[index] ? 'answered' : '') + '">' + question.number + '</a>').join('');
}

function renderQuestions() {
  $('question-list').innerHTML = questions.map((question, index) =>
    '<article class="question" id="q' + index + '"><h3>Câu ' + question.number
      + '</h3><p>' + escapeHtml(question.prompt) + '</p><div class="options">'
      + question.options.map((option, optionIndex) => {
        const letter = String.fromCharCode(65 + optionIndex);
        return '<label><input type="radio" name="q' + index + '" value="' + letter
          + '" ' + (answers[index] === letter ? 'checked' : '') + '>'
          + '<span><b>' + letter + '.</b> ' + escapeHtml(option) + '</span></label>';
      }).join('') + '</div></article>').join('');

  $('question-list').onchange = (event) => {
    if (!event.target.matches('input[type="radio"]') || ended || submitting) return;
    answers[event.target.name.slice(1)] = event.target.value;
    saveDraft();
    renderAnswerProgress();
  };
}

async function start(number, draft = null) {
  examNo = number;
  ended = false;
  submitting = false;
  answers = draft?.answers || {};
  deadline = draft?.deadline || Date.now() + EXAM_MINUTES * 60_000;
  $('resume-prompt').hidden = true;
  $('picker').hidden = true;
  $('result').hidden = true;
  $('quiz').hidden = false;
  $('back').hidden = true;
  $('exam-label').textContent = 'MÃ ĐỀ ' + number;
  $('question-list').innerHTML = '<p role="status">Đang tải đề…</p>';

  try {
    const response = await fetchExamAsset('MA_DE_' + number + '.md');
    if (!response.ok) throw new Error('Không tải được đề.');
    questions = parseExam(await response.text());
    if (questions.length !== 40) throw new Error('Đề không đủ 40 câu.');
    renderQuestions();
    renderAnswerProgress();
    saveDraft();
    tick();
    ticker = setInterval(tick, 1000);
  } catch (error) {
    $('question-list').innerHTML = '<p class="error" role="alert">' + escapeHtml(error.message) + '</p>';
  }
}

function tick() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  $('timer').textContent = String(Math.floor(seconds / 60)).padStart(2, '0')
    + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds === 0) finish(true);
}

async function finish(automatic = false) {
  if (ended || submitting || questions.length !== 40) return;
  const unanswered = 40 - Object.keys(answers).length;
  if (!automatic && !confirm(unanswered
    ? 'Bạn còn ' + unanswered + ' câu chưa trả lời. Nộp bài và kết thúc lượt thi?'
    : 'Nộp bài và kết thúc lượt thi?')) return;

  submitting = true;
  clearInterval(ticker);
  document.querySelectorAll('#question-list input').forEach((input) => { input.disabled = true; });

  try {
    const response = await fetchExamAsset('KEY.md');
    if (!response.ok) throw new Error('Không tải được đáp án. Hãy kiểm tra mạng rồi thử nộp lại.');
    const key = await response.text();
    const section = key.split('## MA_DE_' + examNo)[1]?.split('## MA_DE_')[0] || '';
    const quick = section.match(/### Đáp án nhanh\s+([\s\S]*?)\s+### Giải thích/);
    if (!quick) throw new Error('Không đọc được đáp án. Hãy thử nộp lại.');
    const correct = {};
    for (const match of quick[1].matchAll(/(\d+)\. ([A-D])/g)) correct[Number(match[1]) - 1] = match[2];
    if (Object.keys(correct).length !== 40) throw new Error('Bảng đáp án chưa đủ 40 câu. Hãy thử nộp lại.');

    let score = 0;
    questions.forEach((question, index) => {
      const right = correct[index];
      const chosen = answers[index];
      if (chosen === right) score += 0.25;
      const card = document.querySelector('#q' + index);
      card.classList.add(chosen === right ? 'correct' : 'wrong');
      card.insertAdjacentHTML('beforeend', '<p class="reveal">Đáp án: <b>' + right
        + '</b>' + (chosen ? ' · Bạn chọn: ' + chosen : ' · Chưa trả lời') + '</p>');
    });

    ended = true;
    localStorage.removeItem(DRAFT_KEY);
    $('result').innerHTML = '<div class="result-card"><p class="eyebrow">KẾT QUẢ THI</p><h2 id="score"></h2><p id="summary"></p><button id="again" class="primary">Chọn mã đề khác</button></div>';
    $('score').textContent = score.toFixed(2) + ' / 10 điểm';
    $('summary').textContent = Object.keys(answers).length + ' / 40 câu đã trả lời'
      + (automatic ? ' · Hệ thống tự nộp khi hết giờ.' : '');
    $('result').hidden = false;
    $('result').scrollIntoView({ behavior: 'smooth' });
    $('again').onclick = () => {
      $('result').hidden = true;
      $('picker').hidden = false;
      $('quiz').hidden = true;
      $('back').hidden = false;
    };
  } catch (error) {
    $('result').innerHTML = '<p class="error" role="alert">' + escapeHtml(error.message) + '</p>';
    $('result').hidden = false;
    document.querySelectorAll('#question-list input').forEach((input) => { input.disabled = false; });
    if (deadline > Date.now()) ticker = setInterval(tick, 1000);
  } finally {
    submitting = false;
  }
}

document.querySelectorAll('[data-exam]').forEach((button) => {
  button.addEventListener('click', () => start(button.dataset.exam));
});
$('submit').addEventListener('click', () => finish(false));
$('back').addEventListener('click', () => {
  if (!confirm('Rời bài thi? Bản nháp vẫn được lưu để bạn tiếp tục sau.')) return;
  clearInterval(ticker);
  $('quiz').hidden = true;
  $('picker').hidden = false;
});
try {
  const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
  if (draft?.examNo && draft.deadline > Date.now() && draft.answers) {
    const resumeNumber = String(draft.examNo).padStart(2, '0');
    $('resume-label').textContent = 'Bạn còn bài thi mã ' + resumeNumber + ' chưa nộp.';
    $('resume-prompt').hidden = false;
    $('resume-current').addEventListener('click', () => start(resumeNumber, draft));
    $('discard-draft').addEventListener('click', () => {
      localStorage.removeItem(DRAFT_KEY);
      $('resume-prompt').hidden = true;
    });
  } else if (draft) {
    localStorage.removeItem(DRAFT_KEY);
  }
} catch {
  localStorage.removeItem(DRAFT_KEY);
}
