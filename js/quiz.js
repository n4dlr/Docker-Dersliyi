/* Quiz engine — shuffled options per attempt, keyboard (1-4), aria-live feedback */
(function () {
  "use strict";
  window.DockerGuide = window.DockerGuide || {};

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function prepareQuestions(questions) {
    return questions.map(function (q) {
      var tagged = q.options.map(function (text, idx) {
        return { text: text, isCorrect: idx === q.answer };
      });
      var shuffled = shuffleArray(tagged);
      var correctIdx = shuffled.findIndex(function (item) { return item.isCorrect; });
      return {
        q: q.q,
        options: shuffled.map(function (item) { return item.text; }),
        answer: correctIdx,
        explanation: q.explanation
      };
    });
  }

  function mountQuiz(container, lessonId, questions, onComplete) {
    if (!container) return;
    container.textContent = "";
    if (!questions || !questions.length) {
      container.hidden = true;
      return;
    }

    var activeQuestions = prepareQuestions(questions);
    var answers = {};
    var currentIdx = 0;
    var finished = false;

    var wrap = document.createElement("div");
    wrap.className = "card quiz-card";

    var head = document.createElement("div");
    head.className = "row-wrap";
    head.style.justifyContent = "space-between";
    var counter = document.createElement("strong");
    counter.className = "small";
    var scoreBadge = document.createElement("span");
    scoreBadge.className = "badge badge--neutral";
    head.appendChild(counter);
    head.appendChild(scoreBadge);

    var qText = document.createElement("h3");
    qText.style.fontSize = "1.08rem";
    qText.style.margin = "0";

    var optsWrap = document.createElement("div");
    optsWrap.className = "quiz-options";

    var feedback = document.createElement("div");
    feedback.className = "small";
    feedback.setAttribute("aria-live", "polite");

    var nav = document.createElement("div");
    nav.className = "row-wrap";
    nav.style.justifyContent = "space-between";

    var prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "btn btn--secondary btn--sm";
    prevBtn.textContent = "Əvvəlki sual";

    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn--primary btn--sm";
    nextBtn.textContent = "Növbəti sual";

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);

    wrap.appendChild(head);
    wrap.appendChild(qText);
    wrap.appendChild(optsWrap);
    wrap.appendChild(feedback);
    wrap.appendChild(nav);
    container.appendChild(wrap);

    function calcScore() {
      var s = 0;
      activeQuestions.forEach(function (q, i) {
        if (answers[i] === q.answer) s++;
      });
      return s;
    }

    function render() {
      var q = activeQuestions[currentIdx];
      var chosen = answers[currentIdx];
      var hasChosen = typeof chosen === "number";

      counter.textContent = "Sual " + (currentIdx + 1) + " / " + activeQuestions.length;
      scoreBadge.textContent = "Düzgün: " + calcScore() + " / " + activeQuestions.length;
      qText.textContent = q.q;
      optsWrap.textContent = "";

      q.options.forEach(function (optText, oi) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        if (hasChosen) {
          if (oi === q.answer) btn.classList.add("is-correct");
          else if (oi === chosen) btn.classList.add("is-wrong");
        }
        var key = document.createElement("span");
        key.className = "quiz-opt__key";
        key.textContent = String(oi + 1);
        var txt = document.createElement("span");
        txt.textContent = optText;
        btn.appendChild(key);
        btn.appendChild(txt);
        btn.addEventListener("click", function () { choose(oi); });
        optsWrap.appendChild(btn);
      });

      if (hasChosen) {
        var ok = chosen === q.answer;
        feedback.textContent = (ok ? "Doğrudur! " : "Bu dəfə uyğun gəlmədi. ") + q.explanation;
        feedback.style.color = ok ? "var(--success)" : "var(--warning)";
      } else {
        feedback.textContent = "Cavabı seç (variantlar hər cəhddə qarışdırılır; klaviaturada 1–4 düymələri işləyir).";
        feedback.style.color = "var(--text-muted)";
      }

      prevBtn.disabled = currentIdx === 0;
      if (currentIdx === activeQuestions.length - 1) {
        nextBtn.textContent = finished ? "Yenidən başla" : "Nəticəni saxla";
      } else {
        nextBtn.textContent = "Növbəti sual";
      }
    }

    function choose(oi) {
      answers[currentIdx] = oi;
      render();
    }

    prevBtn.addEventListener("click", function () {
      if (currentIdx > 0) {
        currentIdx--;
        render();
      }
    });

    nextBtn.addEventListener("click", function () {
      if (currentIdx < activeQuestions.length - 1) {
        currentIdx++;
        render();
        return;
      }
      if (finished) {
        activeQuestions = prepareQuestions(questions);
        answers = {};
        currentIdx = 0;
        finished = false;
        render();
        return;
      }
      finished = true;
      var score = calcScore();
      var saved = window.DockerGuide.progress
        ? window.DockerGuide.progress.setQuizScore(lessonId, score, activeQuestions.length)
        : false;
      feedback.textContent = "Nəticə: " + score + " / " + activeQuestions.length +
        (saved ? " (yadda saxlanıldı)." : " (yaddaş əlçatan deyil, yalnız ekranda göstərilir).");
      feedback.style.color = score >= 4 ? "var(--success)" : "var(--primary)";
      if (typeof onComplete === "function") onComplete(score, activeQuestions.length);
      render();
    });

    container.setAttribute("tabindex", "-1");
    container.addEventListener("keydown", function (e) {
      if (e.key >= "1" && e.key <= "4") {
        var idx = Number(e.key) - 1;
        if (idx < activeQuestions[currentIdx].options.length) choose(idx);
      }
    });

    render();
  }

  window.DockerGuide.quiz = {
    prepareQuestions: prepareQuestions,
    mountQuiz: mountQuiz
  };
})();
