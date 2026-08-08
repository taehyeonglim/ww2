window.PACIFIC = window.PACIFIC || {};

(function (PACIFIC) {
  'use strict';

  var questions = Array.isArray(PACIFIC.QUIZ) ? PACIFIC.QUIZ : [];
  var badge = PACIFIC.QUIZ_BADGE || {};
  var app = document.getElementById('quiz-app');
  var index = 0;
  var score = 0;
  var answered = false;

  if (!app || !questions.length) {
    return;
  }

  function getBest() {
    try {
      var value = Number(window.localStorage.getItem('pacific.quiz.best'));
      return Number.isFinite(value) ? Math.max(0, Math.min(questions.length, value)) : 0;
    } catch (error) {
      return 0;
    }
  }

  function saveBest(value) {
    try {
      window.localStorage.setItem('pacific.quiz.best', String(value));
    } catch (error) {
      return;
    }
  }

  function renderStart() {
    app.innerHTML = '<section class="card quiz-start" aria-labelledby="quiz-title">' +
      '<div class="quiz-start-icon" aria-hidden="true">⭐</div>' +
      '<p class="quiz-kicker">태평양 대작전</p>' +
      '<h1 class="quiz-title" id="quiz-title" tabindex="-1">역사 퀴즈</h1>' +
      '<p class="quiz-start-message">7문제를 풀고 평화 탐험가 배지를 받아요!</p>' +
      '<button class="btn btn-primary btn-big" type="button" data-action="start">시작하기</button>' +
      '<p class="quiz-best">최고 기록: ' + getBest() + '/' + questions.length + '</p>' +
      '</section>';
    app.querySelector('[data-action="start"]').addEventListener('click', startQuiz);
  }

  function renderProgress() {
    var dots = questions.map(function (question, questionIndex) {
      var state = questionIndex < index ? 'is-done' : (questionIndex === index ? 'is-current' : '');
      return '<span class="quiz-dot ' + state + '" aria-hidden="true"></span>';
    }).join('');
    return '<div class="quiz-progress" aria-label="' + (index + 1) + '번째 문제, 전체 ' + questions.length + '문제">' +
      '<span class="quiz-dots">' + dots + '</span><span>' + (index + 1) + '/' + questions.length + '</span></div>';
  }

  function renderQuestion(shouldFocus) {
    var question = questions[index];
    answered = false;
    var image = question.img ? '<img class="quiz-question-image" src="./' + question.img + '" alt="' + question.imgAlt + '" width="800" height="600" loading="lazy">' : '';
    var choices = question.choices.map(function (choice, choiceIndex) {
      return '<button class="btn btn-big quiz-choice" type="button" data-choice="' + choiceIndex + '">' + choice + '</button>';
    }).join('');

    app.innerHTML = '<section class="card quiz-question-card" aria-labelledby="quiz-question-title">' +
      renderProgress() + '<p class="quiz-question-number">' + (index + 1) + '번째 문제</p>' +
      '<h1 class="quiz-question" id="quiz-question-title" tabindex="-1">' + question.question + '</h1>' + image +
      '<div class="quiz-choices" role="group" aria-label="선택지">' + choices + '</div>' +
      '<div class="quiz-feedback" data-feedback aria-live="polite" hidden><p class="quiz-feedback-label" data-feedback-label></p><p class="quiz-feedback-text" data-feedback-text></p></div>' +
      '<button class="btn btn-primary btn-big quiz-next" type="button" data-action="next" hidden>' + (index === questions.length - 1 ? '결과 보기' : '다음 문제') + '</button>' +
      '</section>';

    app.querySelectorAll('[data-choice]').forEach(function (button) {
      button.addEventListener('click', function () {
        gradeQuestion(Number(button.dataset.choice));
      });
    });
    app.querySelector('[data-action="next"]').addEventListener('click', nextQuestion);
    if (shouldFocus) {
      app.querySelector('#quiz-question-title').focus();
    }
  }

  function gradeQuestion(choiceIndex) {
    if (answered) {
      return;
    }
    answered = true;
    var question = questions[index];
    var choiceButtons = Array.prototype.slice.call(app.querySelectorAll('[data-choice]'));
    var selectedButton = choiceButtons[choiceIndex];
    var correctButton = choiceButtons[question.answer];
    var isCorrect = choiceIndex === question.answer;
    if (isCorrect) {
      score += 1;
      selectedButton.classList.add('is-correct');
    } else {
      selectedButton.classList.add('is-wrong');
      correctButton.classList.add('is-correct');
    }
    choiceButtons.forEach(function (button) {
      button.disabled = true;
    });

    var feedback = app.querySelector('[data-feedback]');
    var feedbackLabel = app.querySelector('[data-feedback-label]');
    var feedbackText = app.querySelector('[data-feedback-text]');
    feedback.hidden = false;
    feedback.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    feedbackLabel.textContent = isCorrect ? '정답이에요!' : '괜찮아요!';
    feedbackText.textContent = isCorrect ? question.explain : question.encourage;
    app.querySelector('[data-action="next"]').hidden = false;
  }

  function nextQuestion() {
    if (!answered) {
      return;
    }
    if (index === questions.length - 1) {
      renderComplete(true);
      return;
    }
    index += 1;
    renderQuestion(true);
  }

  function startQuiz() {
    index = 0;
    score = 0;
    renderQuestion(true);
  }

  function renderComplete(shouldFocus) {
    var best = Math.max(getBest(), score);
    saveBest(best);
    var perfectClass = score === questions.length ? ' perfect' : '';
    app.innerHTML = '<section class="card quiz-complete' + perfectClass + '" aria-labelledby="quiz-complete-title">' +
      '<p class="quiz-kicker">완료!</p><h1 class="quiz-title" id="quiz-complete-title" tabindex="-1">퀴즈를 다 풀었어요</h1>' +
      '<p class="quiz-score" aria-label="' + questions.length + '문제 중 ' + score + '문제 정답">' + score + '/' + questions.length + '</p>' +
      '<div class="quiz-badge"><div class="quiz-badge-emoji" aria-hidden="true">' + badge.emoji + '</div><h2 class="quiz-badge-name">' + badge.name + '</h2><p class="quiz-badge-message">' + badge.message + '</p></div>' +
      '<p class="quiz-best">최고 기록: ' + best + '/' + questions.length + '</p>' +
      '<div class="quiz-complete-actions"><button class="btn btn-primary btn-big" type="button" data-action="restart">다시 풀기</button><a class="btn btn-ghost btn-big" href="./map.html">지도로 가기</a></div>' +
      '</section>';
    app.querySelector('[data-action="restart"]').addEventListener('click', startQuiz);
    if (shouldFocus) {
      app.querySelector('#quiz-complete-title').focus();
    }
  }

  renderStart();
}(window.PACIFIC));
