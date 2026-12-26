(() => {
  // Application state
  const state = {
    currentQuestionIndex: 0,
    answers: {}, // { q1: ['q1_1'], q2: ['q2_1', 'q2_3'], ... }
    lastResult: null, // { score, character, breakdown }
  };

  // DOM Elements
  const startScreen = document.getElementById('startScreen');
  const quizScreen = document.getElementById('quizScreen');
  const resultScreen = document.getElementById('resultScreen');
  const simScreen = document.getElementById('simScreen');

  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const startBtn = document.getElementById('startBtn');
  const startSimBtn = document.getElementById('startSimBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const retryBtn = document.getElementById('retryBtn');
  const shareBtn = document.getElementById('shareBtn');
  const openSimBtn = document.getElementById('openSimBtn');
  const backToResultBtn = document.getElementById('backToResultBtn');

  // Simulation Elements
  const simInputA = document.getElementById('simInputA');
  const simSampleABtn = document.getElementById('simSampleABtn');
  const checkBirthYear = document.getElementById('checkBirthYear');
  const checkBirthMonth = document.getElementById('checkBirthMonth');
  const checkBirthDay = document.getElementById('checkBirthDay');
  const checkName = document.getElementById('checkName');
  const checkPhone = document.getElementById('checkPhone');
  const clearPersonalBtn = document.getElementById('clearPersonalBtn');
  const checkNoReuseA = document.getElementById('checkNoReuseA');
  const strengthTextA = document.getElementById('strengthTextA');
  const strengthLenA = document.getElementById('strengthLenA');
  const strengthBarA = document.getElementById('strengthBarA');
  const strengthChecksA = document.getElementById('strengthChecksA');
  const strengthAdviceA = document.getElementById('strengthAdviceA');
  const simCompleteBtn = document.getElementById('simCompleteBtn');
  const simFeedbackA = document.getElementById('simFeedbackA');

  const congratsModal = document.getElementById('congratsModal');
  const congratsBadge = document.getElementById('congratsBadge');
  const congratsSubtitle = document.getElementById('congratsSubtitle');
  const congratsMessageBox = document.getElementById('congratsMessageBox');
  const congratsRetrySimBtn = document.getElementById('congratsRetrySimBtn');
  const congratsBackResultBtn = document.getElementById('congratsBackResultBtn');

  const quizStepLabel = document.getElementById('quizStepLabel');
  const quizCategoryBadge = document.getElementById('quizCategoryBadge');
  const progressBarTrack = document.getElementById('progressBarTrack');
  const progressFill = document.getElementById('progressFill');
  const selectModeBadge = document.getElementById('selectModeBadge');
  const questionText = document.getElementById('questionText');
  const multiHint = document.getElementById('multiHint');
  const optionsList = document.getElementById('optionsList');
  const validationMsg = document.getElementById('validationMsg');

  const resultHeroCard = document.getElementById('resultHeroCard');
  const resultLvPill = document.getElementById('resultLvPill');
  const resultDangerBadge = document.getElementById('resultDangerBadge');
  const resultCharSvg = document.getElementById('resultCharSvg');
  const resultScoreNum = document.getElementById('resultScoreNum');
  const resultRiskBar = document.getElementById('resultRiskBar');
  const resultCharName = document.getElementById('resultCharName');
  const resultCatchcopy = document.getElementById('resultCatchcopy');
  const oneWordCommentText = document.getElementById('oneWordCommentText');
  const feedbackList = document.getElementById('feedbackList');
  const perfectAnswersGrid = document.getElementById('perfectAnswersGrid');
  const quizBody = document.querySelector('.quiz-body');

  const openGuideBtn = document.getElementById('openGuideBtn');
  const openZukanBtn = document.getElementById('openZukanBtn');
  const resultZukanBtn = document.getElementById('resultZukanBtn');

  const guideModal = document.getElementById('guideModal');
  const guideModalBody = document.getElementById('guideModalBody');
  const zukanModal = document.getElementById('zukanModal');
  const zukanModalBody = document.getElementById('zukanModalBody');
  const toast = document.getElementById('toast');

  let toastTimer = null;
  let lastRenderedQuestionIndex = -1;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function showScreen(targetScreen) {
    [startScreen, quizScreen, resultScreen, simScreen].forEach((el) => {
      el.classList.remove('active');
    });
    targetScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz() {
    state.currentQuestionIndex = 0;
    state.answers = {};
    state.lastResult = null;
    lastRenderedQuestionIndex = -1;
    renderQuestion();
    showScreen(quizScreen);
  }

  function renderQuestion() {
    const idx = state.currentQuestionIndex;
    const q = QUESTIONS[idx];
    const total = QUESTIONS.length;
    const selectedIds = state.answers[q.id] || [];

    if (quizBody && idx !== lastRenderedQuestionIndex) {
      quizBody.classList.remove('quiz-swap-anim');
      void quizBody.offsetWidth;
      quizBody.classList.add('quiz-swap-anim');
      lastRenderedQuestionIndex = idx;
    }

    quizStepLabel.textContent = `QUESTION ${idx + 1} / ${total}`;
    quizCategoryBadge.textContent = q.numberLabel;

    const progressPct = ((idx + 1) / total) * 100;
    progressFill.style.width = `${progressPct}%`;
    progressBarTrack.setAttribute('aria-valuenow', String(Math.round(progressPct)));

    if (q.mode === 'multi') {
      selectModeBadge.textContent = '複数選択OK';
      selectModeBadge.classList.add('is-multi');
      multiHint.classList.remove('hidden');
    } else {
      selectModeBadge.textContent = '単一選択';
      selectModeBadge.classList.remove('is-multi');
      multiHint.classList.add('hidden');
    }

    questionText.textContent = q.question;
    validationMsg.classList.add('hidden');

    optionsList.innerHTML = '';
    q.options.forEach((opt) => {
      const isSelected = selectedIds.includes(opt.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn${isSelected ? ' selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));

      const indicator = document.createElement('span');
      indicator.className = `option-indicator ${q.mode === 'multi' ? 'checkbox' : 'radio'}`;
      indicator.textContent = '✓';

      const labelSpan = document.createElement('span');
      labelSpan.className = 'option-label';
      labelSpan.textContent = opt.label;

      btn.appendChild(indicator);
      btn.appendChild(labelSpan);

      btn.addEventListener('click', () => handleOptionSelect(q, opt.id));
      optionsList.appendChild(btn);
    });

    prevBtn.disabled = idx === 0;
    nextBtn.textContent = idx === total - 1 ? '診断結果を見る →' : '次の質問へ →';
  }

  function handleOptionSelect(question, optionId) {
    const current = state.answers[question.id] || [];
    if (question.mode === 'single') {
      state.answers[question.id] = [optionId];
    } else {
      if (current.includes(optionId)) {
        state.answers[question.id] = current.filter((id) => id !== optionId);
      } else {
        state.answers[question.id] = [...current, optionId];
      }
    }
    validationMsg.classList.add('hidden');
    renderQuestion();
  }

  function handleNext() {
    const q = QUESTIONS[state.currentQuestionIndex];
    const selected = state.answers[q.id] || [];
    if (selected.length === 0) {
      validationMsg.classList.remove('hidden');
      return;
    }

    if (state.currentQuestionIndex < QUESTIONS.length - 1) {
      state.currentQuestionIndex += 1;
      renderQuestion();
    } else {
      calculateAndShowResult();
    }
  }

  function handlePrev() {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex -= 1;
      renderQuestion();
    }
  }

  function calculateResult() {
    let rawTotal = 0;
    const breakdown = [];

    QUESTIONS.forEach((q) => {
      const selectedIds = state.answers[q.id] || [];
      const selectedOptions = q.options.filter((opt) => selectedIds.includes(opt.id));
      let questionScore = 0;

      if (selectedOptions.length > 0) {
        if (q.mode === 'multi') {
          // 複数選択時は、危険な習慣が安全な選択で薄まらないよう最大リスクを採用
          questionScore = Math.max(...selectedOptions.map((opt) => opt.score));
        } else {
          questionScore = selectedOptions[0].score;
        }
      }

      rawTotal += questionScore;
      const comboFeedback =
        typeof q.getComboFeedback === 'function' ? q.getComboFeedback(selectedIds) : null;

      breakdown.push({
        question: q,
        selectedOptions,
        questionScore,
        comboFeedback,
      });
    });

    const totalScore = Math.min(100, Math.max(0, Math.round(rawTotal)));
    const character =
      CHARACTERS.find((c) => totalScore >= c.min && totalScore <= c.max) ||
      CHARACTERS[CHARACTERS.length - 1];

    return { score: totalScore, character, breakdown };
  }

  function animateScore(targetScore) {
    const duration = 650;
    const startTime = performance.now();
    resultRiskBar.style.width = '0%';

    requestAnimationFrame(() => {
      resultRiskBar.style.width = `${targetScore}%`;
    });

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      resultScoreNum.textContent = String(Math.round(targetScore * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        resultScoreNum.textContent = String(targetScore);
      }
    }
    requestAnimationFrame(tick);
  }

  function calculateAndShowResult() {
    const result = calculateResult();
    state.lastResult = result;
    const { score, character, breakdown } = result;

    // Theme class reset
    resultHeroCard.className = `result-hero-card ${character.themeClass}`;
    resultLvPill.textContent = `Lv.${character.level}`;
    resultDangerBadge.textContent = character.dangerDisplay;
    resultCharSvg.innerHTML = getCharacterSvg(character.level);
    resultCharName.textContent = character.name;
    resultCatchcopy.textContent = character.catchcopy;

    // One-word comment right after character & percentage
    oneWordCommentText.textContent =
      character.oneWordComment || character.zukanDesc || character.catchcopy;

    // Breakdown / Feedback list
    renderFeedbackList(breakdown);

    // Perfect 0% Answers guide
    renderPerfectAnswers(breakdown);

    showScreen(resultScreen);
    animateScore(score);
  }

  function createTwoFactorDiagram(action) {
    const box = document.createElement('div');
    box.className = 'tfa-diagram-box';

    box.innerHTML = `
      <div class="tfa-diagram-head">
        <span class="tfa-diagram-pill">🛡️ 図解でわかる！</span>
        <strong>二段階認証 ＝「ドアのカギを2つにする」イメージ</strong>
      </div>

      <div class="tfa-compare-grid">
        <div class="tfa-case tfa-case-ng">
          <div class="tfa-case-title">❌ パスワードだけ（1重ロック）</div>
          <div class="tfa-flow-row">
            <div class="tfa-node">
              <span class="tfa-node-icon">😈</span>
              <span class="tfa-node-label">攻撃者</span>
            </div>
            <span class="tfa-arrow" aria-hidden="true">➜</span>
            <div class="tfa-node tfa-node-leak">
              <span class="tfa-node-icon">🔑</span>
              <span class="tfa-node-label">パス漏洩</span>
            </div>
            <span class="tfa-arrow" aria-hidden="true">➜</span>
            <div class="tfa-node tfa-node-danger">
              <span class="tfa-node-icon">💥</span>
              <span class="tfa-node-label">乗っ取り!</span>
            </div>
          </div>
          <p class="tfa-case-note">パスワードが1つ漏れただけで一発アウト…</p>
        </div>

        <div class="tfa-case tfa-case-ok">
          <div class="tfa-case-title">✅ 二段階認証あり（2重ロック）</div>
          <div class="tfa-flow-row">
            <div class="tfa-node">
              <span class="tfa-node-icon">😈</span>
              <span class="tfa-node-label">攻撃者</span>
            </div>
            <span class="tfa-arrow" aria-hidden="true">➜</span>
            <div class="tfa-node tfa-node-pass1">
              <span class="tfa-node-icon">🔑</span>
              <span class="tfa-node-label">1つ目通過</span>
            </div>
            <span class="tfa-arrow" aria-hidden="true">➜</span>
            <div class="tfa-node tfa-node-shield">
              <span class="tfa-node-icon">📱</span>
              <span class="tfa-node-label">スマホ確認</span>
            </div>
            <span class="tfa-arrow" aria-hidden="true">➜</span>
            <div class="tfa-node tfa-node-block">
              <span class="tfa-node-icon">🚫</span>
              <span class="tfa-node-label">ブロック!</span>
            </div>
          </div>
          <p class="tfa-case-note">スマホを持っていない攻撃者は<strong>2つ目のカギ</strong>で止まる！</p>
        </div>
      </div>

      <div class="tfa-passkey-tip">
        <span>✨ <strong>パスキーとは？</strong></span>
        <span>パスワード入力のかわりに<strong>「スマホの顔・指紋認証」</strong>だけでログインできる最新機能！ラクで超安全です。</span>
      </div>
    `;

    if (action && action.refUrl) {
      const refWrap = document.createElement('div');
      refWrap.className = 'tfa-ref-wrap';
      const refLink = document.createElement('a');
      refLink.className = 'tfa-ref-link';
      refLink.href = action.refUrl;
      refLink.target = '_blank';
      refLink.rel = 'noopener noreferrer';
      refLink.textContent = action.refLabel || '参考：解説サイトを見る ↗';
      refWrap.appendChild(refLink);
      box.appendChild(refWrap);
    }

    return box;
  }

  function renderFeedbackList(breakdown) {
    feedbackList.innerHTML = '';
    breakdown.forEach(({ question, selectedOptions, questionScore, comboFeedback }, idx) => {
      const item = document.createElement('div');
      item.className = 'feedback-item';
      item.style.animationDelay = `${idx * 70}ms`;

      const header = document.createElement('div');
      header.className = 'feedback-item-header';

      const qBadge = document.createElement('span');
      qBadge.className = 'feedback-q-badge';
      qBadge.textContent = question.numberLabel;

      const scorePill = document.createElement('span');
      if (questionScore === 0) {
        scorePill.className = 'feedback-score-pill is-zero';
        scorePill.textContent = '✅ リスクなし';
      } else if (questionScore <= question.maxScore * 0.3) {
        scorePill.className = 'feedback-score-pill is-low';
        scorePill.textContent = '🛡️ 低リスク';
      } else if (questionScore < question.maxScore * 0.7) {
        scorePill.className = 'feedback-score-pill is-mid';
        scorePill.textContent = '⚠️ 要注意';
      } else {
        scorePill.className = 'feedback-score-pill is-high';
        scorePill.textContent = '🚨 高リスク';
      }

      header.appendChild(qBadge);
      header.appendChild(scorePill);
      item.appendChild(header);

      selectedOptions.forEach((opt) => {
        const entry = document.createElement('div');
        entry.className = 'feedback-choice-entry';

        const selLabel = document.createElement('div');
        selLabel.className = 'feedback-selected-label';
        selLabel.textContent = `選んだ回答：${opt.label}`;

        const comment = document.createElement('p');
        comment.className = 'feedback-comment';
        comment.textContent = opt.feedback;

        entry.appendChild(selLabel);
        entry.appendChild(comment);

        if (opt.action) {
          const actionWrap = document.createElement('div');
          actionWrap.className = 'feedback-action-wrap';

          if (opt.action.type === 'twoFactorDiagram') {
            actionWrap.appendChild(createTwoFactorDiagram(opt.action));
          } else if (opt.action.type === 'openGuideModal') {
            const actionBtn = document.createElement('button');
            actionBtn.type = 'button';
            actionBtn.className = 'btn-feedback-action';
            actionBtn.textContent = opt.action.label;
            actionBtn.addEventListener('click', () => openModal(guideModal));
            actionWrap.appendChild(actionBtn);
          } else if (opt.action.type === 'externalLink') {
            const actionLink = document.createElement('a');
            actionLink.className = 'btn-feedback-action';
            actionLink.href = opt.action.url;
            actionLink.target = '_blank';
            actionLink.rel = 'noopener noreferrer';
            actionLink.textContent = opt.action.label;
            actionWrap.appendChild(actionLink);
          }
          entry.appendChild(actionWrap);
        }

        item.appendChild(entry);
      });

      if (comboFeedback) {
        const comboBox = document.createElement('div');
        comboBox.className = 'feedback-combo-box';
        comboBox.textContent = comboFeedback;
        item.appendChild(comboBox);
      }

      feedbackList.appendChild(item);
    });
  }

  function renderPerfectAnswers(breakdown) {
    if (!perfectAnswersGrid) return;
    perfectAnswersGrid.innerHTML = '';

    const scoreMap = new Map();
    if (Array.isArray(breakdown)) {
      breakdown.forEach((b) => scoreMap.set(b.question.id, b.questionScore));
    }

    PERFECT_ANSWERS.forEach((entry, idx) => {
      const isCleared = scoreMap.get(entry.questionId) === 0;
      const card = document.createElement('div');
      card.className = `perfect-card${isCleared ? ' is-cleared' : ''}`;
      card.style.animationDelay = `${idx * 65}ms`;

      const top = document.createElement('div');
      top.className = 'perfect-card-top';

      const qTag = document.createElement('span');
      qTag.className = 'perfect-q-tag';
      qTag.textContent = entry.qLabel;

      const status = document.createElement('span');
      status.className = `perfect-status-pill${isCleared ? ' cleared' : ''}`;
      status.textContent = isCleared ? '✅ クリア済み' : '🎯 0%の正解';

      top.appendChild(qTag);
      top.appendChild(status);

      const ansEl = document.createElement('div');
      ansEl.className = 'perfect-answer-text';
      ansEl.textContent = entry.answer;

      const reasonEl = document.createElement('p');
      reasonEl.className = 'perfect-reason-text';
      reasonEl.innerHTML = `<span class="perfect-reason-badge">理由</span>`;
      const reasonSpan = document.createElement('span');
      reasonSpan.textContent = entry.reason;
      reasonEl.appendChild(reasonSpan);

      card.appendChild(top);
      card.appendChild(ansEl);
      card.appendChild(reasonEl);
      perfectAnswersGrid.appendChild(card);
    });
  }

  function renderGuideModalContent() {
    guideModalBody.innerHTML = '';

    const intro = document.createElement('div');
    intro.className = 'modal-intro-box';
    const introTitle = document.createElement('h3');
    introTitle.textContent = GUIDE_MODAL_DATA.introHeadline;
    const introBody = document.createElement('p');
    introBody.textContent = GUIDE_MODAL_DATA.introBody;
    intro.appendChild(introTitle);
    intro.appendChild(introBody);
    guideModalBody.appendChild(intro);

    const featuresStack = document.createElement('div');
    featuresStack.className = 'steps-stack';
    GUIDE_MODAL_DATA.features.forEach((f) => {
      const card = document.createElement('div');
      card.className = 'step-card';
      const pill = document.createElement('span');
      pill.className = 'step-pill';
      pill.textContent = f.tag;
      const h4 = document.createElement('h4');
      h4.textContent = f.title;
      const p = document.createElement('p');
      p.textContent = f.body;
      card.appendChild(pill);
      card.appendChild(h4);
      card.appendChild(p);
      featuresStack.appendChild(card);
    });
    guideModalBody.appendChild(featuresStack);
  }

  function renderZukanModalContent() {
    zukanModalBody.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'zukan-grid';

    const currentLevel = state.lastResult ? state.lastResult.character.level : null;

    CHARACTERS.forEach((char) => {
      const isCurrent = currentLevel === char.level;
      const card = document.createElement('div');
      card.className = `zukan-card ${char.themeClass}${isCurrent ? ' is-current' : ''}`;

      const svgWrap = document.createElement('div');
      svgWrap.className = 'zukan-svg';
      svgWrap.innerHTML = getCharacterSvg(char.level);

      const info = document.createElement('div');

      const meta = document.createElement('div');
      meta.className = 'zukan-meta';

      const lvBadge = document.createElement('span');
      lvBadge.className = 'zukan-lv-badge';
      lvBadge.textContent = `Lv.${char.level}`;

      const range = document.createElement('span');
      range.className = 'zukan-range';
      range.textContent = `${char.rangeText}｜${char.dangerDisplay}`;

      meta.appendChild(lvBadge);
      meta.appendChild(range);

      if (isCurrent) {
        const curTag = document.createElement('span');
        curTag.className = 'zukan-current-tag';
        curTag.textContent = 'あなたの診断結果';
        meta.appendChild(curTag);
      }

      const name = document.createElement('h3');
      name.className = 'zukan-name';
      name.textContent = char.name;

      const catchEl = document.createElement('p');
      catchEl.className = 'zukan-catch';
      catchEl.textContent = char.catchcopy;

      const descEl = document.createElement('p');
      descEl.className = 'zukan-desc';
      descEl.textContent = char.zukanDesc || char.oneWordComment || '';

      info.appendChild(meta);
      info.appendChild(name);
      info.appendChild(catchEl);
      info.appendChild(descEl);

      card.appendChild(svgWrap);
      card.appendChild(info);
      grid.appendChild(card);
    });

    zukanModalBody.appendChild(grid);
  }

  function openModal(modalEl) {
    if (modalEl === guideModal) {
      renderGuideModalContent();
    } else if (modalEl === zukanModal) {
      renderZukanModalContent();
    }
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (guideModal.hidden && zukanModal.hidden && congratsModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  async function handleShareResult() {
    if (!state.lastResult) return;
    const { score, character } = state.lastResult;
    const shareText = [
      '【パスワード防衛診断】',
      `判定キャラ：Lv.${character.level}「${character.name}」`,
      `乗っ取り危険度：${score}%（${character.dangerDisplay}）`,
      `ひとこと：${character.catchcopy}`,
      '#パスワード防衛診断 #セキュリティチェック',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(shareText);
      showToast('診断結果をクリップボードにコピーしました！');
    } catch {
      showToast('コピーに失敗しました（ブラウザ権限をご確認ください）');
    }
  }

  function toHalfWidthDigits(str) {
    return (str || '')
      .replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xfee0))
      .replace(/\D/g, '');
  }

  // Simulation logic (all personal info stays in memory only, never saved or sent)
  function detectPersonalInfo(pwd) {
    const lowerPwd = pwd.toLowerCase();
    const matchedTypes = [];
    let hasPersonalInput = false;

    // Birthday check (Year / Month / Day split inputs)
    const yearStr = toHalfWidthDigits(checkBirthYear.value);
    const monthNum = parseInt(toHalfWidthDigits(checkBirthMonth.value), 10);
    const dayNum = parseInt(toHalfWidthDigits(checkBirthDay.value), 10);
    const hasMonth = !Number.isNaN(monthNum) && monthNum >= 1 && monthNum <= 12;
    const hasDay = !Number.isNaN(dayNum) && dayNum >= 1 && dayNum <= 31;
    const mm = hasMonth ? String(monthNum).padStart(2, '0') : '';
    const dd = hasDay ? String(dayNum).padStart(2, '0') : '';

    const birthTokens = new Set();
    if (yearStr.length === 4) {
      hasPersonalInput = true;
      birthTokens.add(yearStr); // YYYY
      if (hasMonth && hasDay) {
        birthTokens.add(`${yearStr}${mm}${dd}`); // YYYYMMDD
        birthTokens.add(`${yearStr}${monthNum}${dayNum}`); // YYYYMD
        birthTokens.add(`${yearStr.slice(2)}${mm}${dd}`); // YYMMDD
        const yearInt = parseInt(yearStr, 10);
        if (yearInt >= 1989 && yearInt <= 2019) {
          const hYear = String(yearInt - 1988).padStart(2, '0');
          birthTokens.add(`${hYear}${mm}${dd}`); // 平成 YYMMDD
          birthTokens.add(`h${hYear}${mm}${dd}`);
        }
        if (yearInt >= 2019) {
          const rYear = String(yearInt - 2018).padStart(2, '0');
          birthTokens.add(`${rYear}${mm}${dd}`); // 令和 YYMMDD
          birthTokens.add(`r${rYear}${mm}${dd}`);
        }
      }
    }
    if (hasMonth && hasDay) {
      hasPersonalInput = true;
      birthTokens.add(`${mm}${dd}`); // MMDD
      const mdRaw = `${monthNum}${dayNum}`;
      if (mdRaw.length >= 3) birthTokens.add(mdRaw); // 512, 125 など
    }
    if (birthTokens.size > 0 && [...birthTokens].some((t) => lowerPwd.includes(t))) {
      matchedTypes.push('誕生日');
    }

    // Name / nickname check
    const rawName = (checkName.value || '').trim();
    if (rawName.length >= 2) {
      hasPersonalInput = true;
      const nameTokens = rawName
        .toLowerCase()
        .split(/[\s,、・._-]+/)
        .filter((t) => t.length >= 2);
      if (nameTokens.some((t) => lowerPwd.includes(t))) {
        matchedTypes.push('名前・ニックネーム');
      }
    }

    // Phone check
    const phoneDigits = toHalfWidthDigits(checkPhone.value);
    if (phoneDigits.length >= 4) {
      hasPersonalInput = true;
      const phoneTokens = new Set([phoneDigits, phoneDigits.slice(-4)]);
      if ([...phoneTokens].some((t) => t.length >= 4 && lowerPwd.includes(t))) {
        matchedTypes.push('電話番号');
      }
    }

    return {
      hasPersonalInput,
      hasMatch: matchedTypes.length > 0,
      matchedTypes,
    };
  }

  function evaluatePassword(pwd, checkPersonal = false) {
    const len = pwd.length;
    const hasLower = /[a-z]/.test(pwd);
    const hasUpper = /[A-Z]/.test(pwd);
    const hasDigit = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    // 同じ文字が3回以上連続する部分は「2文字分」として実質長さを評価（前後が複雑なら文字を足しても弱くならないようにする）
    const collapsed = pwd.replace(/(.)\1{2,}/g, '$1$1');
    const effectiveLen = collapsed.length;
    const isAllSameChar = len > 0 && /^(.)\1+$/.test(pwd);
    const containsCommonSeq = /(1234|0000|1111|abcd|qwerty|password|pass|admin)/i.test(pwd);
    const nonWeakCore = collapsed.replace(/(1234|0000|1111|abcd|qwerty|password|pass|admin)/gi, '');
    const isDateOnly = /^(19\d\d|20[0-2]\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.test(pwd);

    // 全体が単調な繰り返し・定番ワード中心・日付のみの場合に「危険パターン」とみなす
    const hasWeakPattern =
      len > 0 &&
      (isAllSameChar ||
        isDateOnly ||
        (containsCommonSeq && nonWeakCore.length < 6));

    const personalInfo = checkPersonal
      ? detectPersonalInfo(pwd)
      : { hasPersonalInput: false, hasMatch: false, matchedTypes: [] };

    let score = 0;
    if (effectiveLen >= 12) score += 40;
    else if (effectiveLen >= 8) score += 22;
    else if (effectiveLen > 0) score += 8;

    const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    score += variety * 15;

    if (hasWeakPattern || personalInfo.hasMatch) score = Math.min(score, 20);
    score = Math.min(100, Math.max(0, score));

    let label = '未入力';
    let color = '#94a3b8';
    let advice = 'まずは上の欄に試したいパスワードを入力して強さをチェックしてみよう！';

    if (len > 0) {
      if (personalInfo.hasMatch) {
        label = '超危険（個人情報が含まれています！）';
        color = '#dc2626';
        advice = `🚨 入力した個人情報（${personalInfo.matchedTypes.join('・')}）がパスワードに含まれています！攻撃者に推測されやすいため、無関係な単語の組み合わせに変えよう。`;
      } else if (hasWeakPattern) {
        label = '危険（すぐ突破されるパターン）';
        color = '#dc2626';
        advice = '⚠️ 「1234」「password」「同じ文字だけの繰り返し」「生年月日っぽい数字」など単純すぎる構成になっています！無関係な単語の組み合わせに変えよう。';
      } else if (effectiveLen < 8 || score < 45) {
        label = '弱い（もう少し長くしよう）';
        color = '#ea580c';
        advice = '文字数（同じ文字の連続を除いた実質的な長さ）が短いか、文字種が少なめです。12文字以上のパスフレーズにすると一気に強くなります！';
      } else if (score < 75) {
        label = 'まあまあ（あと少しで鉄壁！）';
        color = '#d97706';
        advice = 'いい感じです！あと少し文字数を増やすか、記号（! や - など）を1つ足すとさらに破られにくくなります。';
      } else {
        label = 'かなり強い！（合格ライン）';
        color = '#059669';
        advice = 'バッチリ！長さも複雑さも十分で、推測されにくい理想的な強さです。';
      }
    }

    return {
      len,
      effectiveLen,
      score,
      label,
      color,
      advice,
      hasLower,
      hasUpper,
      hasDigit,
      hasSymbol,
      hasWeakPattern,
      personalInfo,
      isStrongEnough: effectiveLen >= 10 && !hasWeakPattern && !personalInfo.hasMatch && score >= 65,
    };
  }

  function updateStrengthUI_A() {
    const res = evaluatePassword(simInputA.value, true);
    strengthTextA.textContent = res.label;
    strengthTextA.style.color = res.color;
    strengthLenA.textContent = `${res.len}文字`;
    strengthBarA.style.width = `${res.score}%`;
    strengthBarA.style.backgroundColor = res.color;
    strengthAdviceA.textContent = res.advice;

    const personalCheckItem = res.personalInfo.hasMatch
      ? { warn: true, ok: false, text: `個人情報なし（${res.personalInfo.matchedTypes.join('・')}を検出）` }
      : res.personalInfo.hasPersonalInput && res.len > 0
      ? { ok: true, text: '入力した個人情報と被っていない' }
      : { warn: res.hasWeakPattern, ok: res.len > 0 && !res.hasWeakPattern, text: '危険な並びなし' };

    const checks = [
      { ok: res.effectiveLen >= 12, text: '実質12文字以上' },
      { ok: res.hasUpper && res.hasLower, text: '英大文字＋小文字' },
      { ok: res.hasDigit, text: '数字あり' },
      { ok: res.hasSymbol, text: '記号あり' },
      personalCheckItem,
    ];

    strengthChecksA.innerHTML = '';
    checks.forEach((c) => {
      const li = document.createElement('li');
      if (c.warn) li.className = 'warn';
      else if (c.ok) li.className = 'ok';
      li.textContent = `${c.warn ? '✕' : c.ok ? '✓' : '・'} ${c.text}`;
      strengthChecksA.appendChild(li);
    });
  }

  function openCongratsModal() {
    congratsBadge.textContent = 'MISSION CLEAR!';
    congratsSubtitle.textContent = '強いオリジナルパスワードの作成に成功しました！';
    congratsMessageBox.textContent =
      '推測されにくい長さと文字の組み合わせになっていて、個人情報も入っていません！このコツを覚えておけば、端末のロックや大切なアカウントもぐっと安全になります。';

    congratsBackResultBtn.textContent = state.lastResult
      ? '診断結果に戻る'
      : 'スタート画面に戻る';

    openModal(congratsModal);
  }

  function handleSimComplete() {
    const evalRes = evaluatePassword(simInputA.value, true);
    if (evalRes.len === 0) {
      showToast('先にパスワードを入力してみてね！');
      simInputA.focus();
      return;
    }

    simFeedbackA.classList.remove('hidden', 'is-ok', 'is-ng');

    if (evalRes.personalInfo.hasMatch) {
      simFeedbackA.classList.add('is-ng');
      simFeedbackA.textContent = `🚨 パスワードに個人情報（${evalRes.personalInfo.matchedTypes.join('・')}）が入っています！別の表現に変えてみよう。`;
      return;
    }
    if (!checkNoReuseA.checked) {
      simFeedbackA.classList.add('is-ng');
      simFeedbackA.textContent =
        '⚠️ 他のSNS・サイトと使い回さないことも大切です！「使い回しなし」のチェックも確認してみよう。';
      return;
    }

    if (evalRes.isStrongEnough) {
      simFeedbackA.classList.add('is-ok');
      simFeedbackA.textContent =
        '🎉 よくできました！！推測されにくく個人情報も含まない強いパスワードが作れました！';
      openCongratsModal();
    } else {
      simFeedbackA.classList.add('is-ng');
      simFeedbackA.textContent =
        '👍 もう一息！実質10文字以上にして、英大文字・小文字・数字・記号を組み合わせると合格ラインになります。';
    }
  }

  function openSimulation() {
    backToResultBtn.textContent = state.lastResult
      ? '← 診断結果に戻る'
      : '← スタート画面に戻る';
    updateStrengthUI_A();
    showScreen(simScreen);
  }

  // Event bindings
  brandHomeBtn.addEventListener('click', () => showScreen(startScreen));
  startBtn.addEventListener('click', startQuiz);
  startSimBtn.addEventListener('click', openSimulation);
  prevBtn.addEventListener('click', handlePrev);
  nextBtn.addEventListener('click', handleNext);
  retryBtn.addEventListener('click', startQuiz);
  shareBtn.addEventListener('click', handleShareResult);
  openSimBtn.addEventListener('click', openSimulation);
  backToResultBtn.addEventListener('click', () => {
    showScreen(state.lastResult ? resultScreen : startScreen);
  });

  simInputA.addEventListener('input', updateStrengthUI_A);
  [checkBirthYear, checkBirthMonth, checkBirthDay, checkName, checkPhone].forEach((el) => {
    el.addEventListener('input', updateStrengthUI_A);
  });
  clearPersonalBtn.addEventListener('click', () => {
    checkBirthYear.value = '';
    checkBirthMonth.value = '';
    checkBirthDay.value = '';
    checkName.value = '';
    checkPhone.value = '';
    updateStrengthUI_A();
    showToast('入力した個人情報をブラウザから消去しました');
  });
  simSampleABtn.addEventListener('click', () => {
    simInputA.value = 'KinouNoKare-2026!';
    updateStrengthUI_A();
  });
  simCompleteBtn.addEventListener('click', handleSimComplete);

  congratsRetrySimBtn.addEventListener('click', () => {
    closeModal(congratsModal);
    simInputA.value = '';
    simFeedbackA.classList.add('hidden');
    updateStrengthUI_A();
    simInputA.focus();
  });
  congratsBackResultBtn.addEventListener('click', () => {
    closeModal(congratsModal);
    showScreen(state.lastResult ? resultScreen : startScreen);
  });

  openGuideBtn.addEventListener('click', () => openModal(guideModal));
  openZukanBtn.addEventListener('click', () => openModal(zukanModal));
  resultZukanBtn.addEventListener('click', () => openModal(zukanModal));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      const modalEl = document.getElementById(targetId);
      if (modalEl) closeModal(modalEl);
    });
  });

  [guideModal, zukanModal, congratsModal].forEach((modalEl) => {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeModal(modalEl);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!guideModal.hidden) closeModal(guideModal);
      if (!zukanModal.hidden) closeModal(zukanModal);
      if (!congratsModal.hidden) closeModal(congratsModal);
    }
  });
})();
