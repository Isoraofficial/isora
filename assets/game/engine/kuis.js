(function() { 'use strict';

const mainEl = document.querySelector('main[data-game]');
const quizEl = document.getElementById('content-quiz');

if (!mainEl || !quizEl) return;

const gameName = mainEl.getAttribute('data-game');
const typeName = mainEl.getAttribute('type-game');

let questions = [];
let currentIndex = 0;
let state = null;
let freePlay = false;

async function initQuiz() {
  try {
    if (typeof data === 'undefined') {
      throw new Error('Data soal tidak ditemukan.');
    }

    const categoryData = data.find(item => item.category === typeName);

    if (!categoryData) throw new Error(`Kategori "${typeName}" tidak ditemukan`);
    questions = categoryData.items;

    state = SaveGame.get(gameName, typeName);
    freePlay = !!state.tamat;

    if (state.totalSoal !== questions.length) {
      state = SaveGame.save(gameName, typeName, { totalSoal: questions.length });
    }

    await loadSVGIfNeeded();

    if (state.status === 'finish') {
      return renderEndScreen('finish');
    }

    if (!freePlay && (state.status === 'gameover' || state.nyawa <= 0)) {
      return renderEndScreen('gameover');
    }

    const pos = Math.max(1, Math.min(state.currentId || 1, questions.length));
    currentIndex = pos - 1;

    renderQuestion();
  } catch (err) {
    quizEl.innerHTML = `<div class="error-msg">Error: ${err.message}</div>`;
  }
}

function renderQuestion() {
  const qData = questions[currentIndex];
  quizEl.innerHTML = buildQuestionHTML(qData);

  const optionBtns = document.querySelectorAll('.option-btn');
  const nextBtn = document.getElementById('next-btn');

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => handleAnswerClick(btn, optionBtns, nextBtn));
  });

  nextBtn.addEventListener('click', handleNextClick);
}

function renderEndScreen(type) {
  let title = 'Tamat! 🎉';
  let desc = 'Kamu telah menyelesaikan semua soal.';
  let titleColor = 'var(--900)';

  if (type === 'gameover') {
    title = 'Nyawa Habis! 💔';
    desc = 'Kamu kehabisan nyawa. Silakan mulai dari awal.';
    titleColor = 'var(--red)';
  }

  quizEl.innerHTML = `
    <div class="end-screen">
      <h2 class="end-title" style="color:${titleColor}">${title}</h2>
      <p class="end-desc">${desc}</p>
      <button class="option-btn btn-primary" onclick="location.href='index.html'">Pilih Kuis Lain</button>
      <button class="option-btn btn-success" onclick="startOver()">Mulai dari Awal</button>
    </div>`;
}

function handleAnswerClick(clickedBtn, allBtns, nextBtn) {
  allBtns.forEach(b => b.disabled = true);

  const isCorrect = clickedBtn.getAttribute('data-correct') === 'true';

  if (isCorrect) {
    clickedBtn.classList.add('correct');
  } else {
    clickedBtn.classList.add('wrong');
    allBtns.forEach(b => {
      if (b.getAttribute('data-correct') === 'true') b.classList.add('correct');
    });

    if (!freePlay) {
      state.nyawa = Math.max(0, state.nyawa - 1);
      SaveGame.save(gameName, typeName, { nyawa: state.nyawa });

      const livesEl = document.querySelector('.lives-text');
      if (livesEl) {
        livesEl.textContent = state.nyawa > 0 ? '❤️'.repeat(state.nyawa) : '💔';
      }
    }
  }

  nextBtn.style.display = 'block';
}

function handleNextClick() {
  if (!freePlay && state.nyawa <= 0) {
    SaveGame.gameOver(gameName, typeName);
    state = SaveGame.get(gameName, typeName);
    return renderEndScreen('gameover');
  }

  currentIndex++;
  if (currentIndex < questions.length) {
    state.currentId = currentIndex + 1;
    SaveGame.save(gameName, typeName, { currentId: state.currentId });
    renderQuestion();
  } else {
    SaveGame.finish(gameName, typeName);
    state = SaveGame.get(gameName, typeName);
    freePlay = true;
    renderEndScreen('finish');
  }
}

function buildQuestionHTML(qData) {
  const shuffledOptions = [...qData.options].sort(() => Math.random() - 0.5);

  const infoKanan = freePlay
    ? '<span class="lives-text">Mode bebas 🔓</span>'
    : `<span class="lives-text">${'❤️'.repeat(Math.max(0, state.nyawa))}</span>`;

  let html = `
    <div class="progress-text">
      <span class="progress-info">Soal ${currentIndex + 1} dari ${questions.length}</span>
      ${infoKanan}
    </div>`;

  html += `<h2 class="question-text">${qData.q}</h2>`;

  if (qData.svgId) {
    html += `
      <div class="svg-container">
        <svg viewBox="0 0 256 256">
          <use href="#${qData.svgId}"></use>
        </svg>
      </div>`;
  }

  html += `<div id="options-container">`;
  shuffledOptions.forEach(opt => {
    html += `<button class="option-btn" data-correct="${opt.c}">${opt.v}</button>`;
  });
  html += `</div>`;
  html += `<button id="next-btn">Lanjut ➔</button>`;
  return html;
}

async function loadSVGIfNeeded() {
  const butuhSvg = questions.some(q => q.svgId);
  if (!butuhSvg) return;

  try {
    const svgRes = await fetch(`/assets/game/data/${typeName}.svg`);
    if (svgRes.ok) {
      const svgText = await svgRes.text();
      const svgDiv = document.createElement('div');
      svgDiv.style.display = 'none';
      svgDiv.innerHTML = svgText;
      document.body.appendChild(svgDiv);
    }
  } catch (err) {
    console.error('Gagal load SVG:', err);
  }
}

window.startOver = function() {
  SaveGame.reset(gameName, typeName);
  state = SaveGame.get(gameName, typeName);
  freePlay = !!state.tamat;
  currentIndex = 0;
  renderQuestion();
};

initQuiz();

})();
