// ===== Test Engine =====

class TestEngine {
  constructor(questions) {
    this.questions = questions;
    this.answers = new Array(questions.length).fill(null);
    this.checked = new Array(questions.length).fill(false);
    this.currentIndex = 0;
  }

  render() {
    const container = document.getElementById('test-container');
    if (!container) return;

    container.innerHTML = this.questions.map((q, i) => `
      <div class="question-card" id="question-${i}">
        <div class="question-number">${i + 1}</div>
        <div class="question-text">${q.question}</div>
        <div class="answer-options">
          ${q.options.map((opt, j) => `
            <label class="answer-option" data-q="${i}" data-a="${j}" onclick="testEngine.selectAnswer(${i}, ${j})">
              <span class="answer-letter">${String.fromCharCode(65 + j)}</span>
              <span>${opt}</span>
            </label>
          `).join('')}
        </div>
        <div class="explanation explanation-correct" id="exp-correct-${i}">
          <div class="explanation-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            Правильно!
          </div>
          <p>${q.explanation}</p>
        </div>
        <div class="explanation explanation-wrong" id="exp-wrong-${i}">
          <div class="explanation-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
            Неправильно
          </div>
          <p>Правильна відповідь: <strong>${String.fromCharCode(65 + q.correct)}. ${q.options[q.correct]}</strong></p>
          <p>${q.explanation}</p>
        </div>
      </div>
    `).join('');

    this.updateProgress();
  }

  selectAnswer(qIndex, aIndex) {
    if (this.checked[qIndex]) return;

    this.answers[qIndex] = aIndex;

    const card = document.getElementById(`question-${qIndex}`);
    const options = card.querySelectorAll('.answer-option');
    options.forEach((opt, i) => {
      opt.classList.remove('selected');
      if (i === aIndex) opt.classList.add('selected');
    });

    this.checkAnswer(qIndex);
  }

  checkAnswer(qIndex) {
    if (this.checked[qIndex]) return;
    this.checked[qIndex] = true;

    const q = this.questions[qIndex];
    const userAnswer = this.answers[qIndex];
    const card = document.getElementById(`question-${qIndex}`);
    const options = card.querySelectorAll('.answer-option');

    options.forEach((opt, i) => {
      opt.style.pointerEvents = 'none';
      if (i === q.correct) {
        opt.classList.add('correct');
      } else if (i === userAnswer && i !== q.correct) {
        opt.classList.add('wrong');
      }
    });

    if (userAnswer === q.correct) {
      document.getElementById(`exp-correct-${qIndex}`).classList.add('show');
    } else {
      document.getElementById(`exp-wrong-${qIndex}`).classList.add('show');
    }

    this.updateProgress();
  }

  updateProgress() {
    const answered = this.checked.filter(c => c).length;
    const total = this.questions.length;
    const pct = (answered / total) * 100;

    const fill = document.getElementById('progress-fill');
    const text = document.getElementById('progress-text');
    if (fill) fill.style.width = pct + '%';
    if (text) text.textContent = `Питання ${answered} з ${total}`;

    if (answered === total) {
      this.showResults();
    }
  }

  showResults() {
    let correct = 0;
    this.questions.forEach((q, i) => {
      if (this.answers[i] === q.correct) correct++;
    });

    const pct = Math.round((correct / this.questions.length) * 100);
    const passed = pct >= 60;

    const container = document.getElementById('results-container');
    if (container) {
      container.innerHTML = `
        <div class="results-card">
          <div class="results-score ${passed ? 'pass' : 'fail'}">${pct}%</div>
          <div class="results-label">${passed ? 'Тест пройдено!' : 'Тест не пройден. Спробуйте ще раз.'}</div>
          <div class="results-details">
            <div class="results-detail">
              <div class="results-detail-number" style="color:var(--accent-green)">${correct}</div>
              <div class="results-detail-label">Правильно</div>
            </div>
            <div class="results-detail">
              <div class="results-detail-number" style="color:var(--accent-red)">${this.questions.length - correct}</div>
              <div class="results-detail-label">Неправильно</div>
            </div>
            <div class="results-detail">
              <div class="results-detail-number">${this.questions.length}</div>
              <div class="results-detail-label">Всього</div>
            </div>
          </div>
          <div class="test-buttons">
            <button class="btn btn-secondary" onclick="location.reload()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
              Спробувати знову
            </button>
          </div>
        </div>
      `;
      container.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

let testEngine = null;

function initTest(questions) {
  testEngine = new TestEngine(questions);
  testEngine.render();
}
