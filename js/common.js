window.PACIFIC = window.PACIFIC || {};

(function (PACIFIC) {
  'use strict';

  var hasSpeech = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  var selectedVoice = null;
  var voicesResolved = false;

  function publishTtsReady(available) {
    PACIFIC.tts.available = available;
    document.dispatchEvent(new CustomEvent('pacific:tts-ready', {
      detail: { available: available }
    }));
  }

  function inspectVoices() {
    if (!hasSpeech) {
      if (!voicesResolved) {
        voicesResolved = true;
        publishTtsReady(false);
      }
      return;
    }

    var voices = window.speechSynthesis.getVoices();
    if (!voices.length) {
      return;
    }

    selectedVoice = voices.find(function (voice) {
      return /^ko(?:-|$)/i.test(voice.lang || '');
    }) || null;

    var available = Boolean(selectedVoice);
    if (!voicesResolved || PACIFIC.tts.available !== available) {
      voicesResolved = true;
      publishTtsReady(available);
    }
  }

  PACIFIC.tts = {
    available: false,
    speak: function (text, onEnd) {
      if (!hasSpeech || !PACIFIC.tts.available || !text) {
        return;
      }

      window.speechSynthesis.cancel();
      var utterance = new window.SpeechSynthesisUtterance(String(text));
      utterance.lang = 'ko-KR';
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      var finished = false;
      function finish() {
        if (finished) {
          return;
        }
        finished = true;
        if (typeof onEnd === 'function') {
          onEnd();
        }
      }

      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    },
    stop: function () {
      if (hasSpeech) {
        window.speechSynthesis.cancel();
      }
    }
  };

  PACIFIC.util = {
    initNav: function () {
      var body = document.body;
      if (!body) {
        return;
      }

      var pageClass = Array.prototype.find.call(body.classList, function (className) {
        return className.indexOf('page-') === 0;
      });
      var currentPage = pageClass ? pageClass.slice(5) : '';
      document.querySelectorAll('.nav-link[data-page]').forEach(function (link) {
        if (link.dataset.page === currentPage) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
    bindTts: function (rootEl) {
      var root = rootEl && typeof rootEl.querySelectorAll === 'function' ? rootEl : document;
      var updateVisibility = function () {
        root.querySelectorAll('.btn-tts[data-tts]').forEach(function (button) {
          button.hidden = !PACIFIC.tts.available;
        });
      };

      updateVisibility();

      if (!root.__pacificTtsReadyBound) {
        document.addEventListener('pacific:tts-ready', updateVisibility);
        root.__pacificTtsReadyBound = true;
      }

      root.querySelectorAll('.btn-tts[data-tts]').forEach(function (button) {
        if (button.__pacificTtsBound) {
          return;
        }

        button.addEventListener('click', function () {
          if (!PACIFIC.tts.available) {
            return;
          }

          root.querySelectorAll('.btn-tts.is-speaking').forEach(function (speakingButton) {
            speakingButton.classList.remove('is-speaking');
          });
          button.classList.add('is-speaking');
          PACIFIC.tts.speak(button.dataset.tts, function () {
            button.classList.remove('is-speaking');
          });
        });
        button.__pacificTtsBound = true;
      });
    }
  };

  if (hasSpeech) {
    window.speechSynthesis.addEventListener('voiceschanged', inspectVoices);
  }
  inspectVoices();
  window.setTimeout(function () {
    if (!voicesResolved && hasSpeech && !window.speechSynthesis.getVoices().length) {
      voicesResolved = true;
      publishTtsReady(false);
    } else {
      inspectVoices();
    }
  }, 1200);

  window.addEventListener('pagehide', function () {
    PACIFIC.tts.stop();
  });

  function bootCommon() {
    PACIFIC.util.initNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCommon, { once: true });
  } else {
    bootCommon();
  }
}(window.PACIFIC));
