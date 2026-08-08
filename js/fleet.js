window.PACIFIC = window.PACIFIC || {};

(function (PACIFIC) {
  'use strict';

  var groups = Array.isArray(PACIFIC.SHIP_GROUPS) ? PACIFIC.SHIP_GROUPS : [];
  var ships = Array.isArray(PACIFIC.SHIPS) ? PACIFIC.SHIPS : [];
  var compares = Array.isArray(PACIFIC.COMPARES) ? PACIFIC.COMPARES : [];
  var groupRoot = document.getElementById('fleet-groups');
  var modal = document.getElementById('ship-dialog');
  var lastTrigger = null;
  var inertBackground = [];

  if (!groupRoot) {
    return;
  }

  function renderCard(ship) {
    var nickname = ship.nickname ? '<span class="chip">' + ship.nickname + '</span>' : '';
    return '<button class="ship-card" type="button" data-ship-id="' + ship.id + '" data-country="' + ship.country + '" aria-label="' + ship.name + ' 상세 보기">' +
      '<span class="ship-card-art-wrap"><img class="ship-card-art" src="./' + ship.art + '" alt="' + ship.name + ' 일러스트" width="480" height="480" loading="lazy"></span>' +
      '<span class="ship-card-body"><span class="ship-card-name">' + ship.name + '</span>' +
      '<span class="ship-card-meta">' + nickname + '<span class="ship-card-type"><span aria-hidden="true">' + ship.typeEmoji + '</span> ' + ship.type + '</span></span></span>' +
      '</button>';
  }

  function renderGroups() {
    groupRoot.innerHTML = groups.map(function (group) {
      var groupShips = ships.filter(function (ship) {
        return ship.group === group.id;
      });
      return '<section class="fleet-group" aria-labelledby="group-' + group.id + '">' +
        '<div class="fleet-group-heading"><h2 id="group-' + group.id + '">' + group.title + '</h2>' +
        (group.tagline ? '<p>' + group.tagline + '</p>' : '') + '</div>' +
        '<div class="fleet-grid">' + groupShips.map(renderCard).join('') + '</div></section>';
    }).join('');
  }

  function renderDetail(ship) {
    var specs = (ship.specList || []).map(function (spec) {
      return '<tr><th scope="row">' + spec.label + '</th><td>' + spec.value +
        (spec.compare ? '<br><span class="chip spec-compare">' + spec.compare + '</span>' : '') + '</td></tr>';
    }).join('');
    var facts = (ship.funFacts || []).map(function (fact) {
      return '<li>' + fact + '</li>';
    }).join('');

    modal.innerHTML = '<div class="ship-dialog-panel card" role="document">' +
      '<button class="ship-dialog-close" type="button" data-close aria-label="닫기">✕</button>' +
      '<div class="ship-detail-grid">' +
      '<figure class="ship-detail-photo-wrap"><img class="ship-detail-photo" src="./' + ship.photo + '" alt="' + ship.photoAlt + '" width="1200" height="800" loading="lazy"><figcaption class="ship-photo-credit">' + ship.photoCredit + '</figcaption></figure>' +
      '<div class="ship-detail-content"><h2 class="ship-detail-heading" id="ship-dialog-title">' + ship.name + '</h2>' +
      '<p class="ship-detail-name-en">' + ship.nameEn + '</p><p class="ship-detail-story">' + ship.story + '</p>' +
      '<table class="ship-specs"><tbody>' + specs + '</tbody></table><p class="ship-spec-as-of">제원 기준: ' + ship.specAsOf + '</p>' +
      '<section class="ship-detail-section"><h3>재미있는 사실</h3><ul class="ship-facts">' + facts + '</ul></section>' +
      '<section class="ship-detail-section"><h3>마지막 이야기</h3><blockquote class="ship-fate">' + ship.fate + '</blockquote></section>' +
      '<div class="ship-detail-actions"><button class="btn btn-tts" type="button" data-tts="' + ship.ttsText + '" aria-label="읽어주기">🔊 읽어주기</button>' +
      '<a class="ship-source-link" href="' + ship.sourceUrl + '" target="_blank" rel="noopener noreferrer">출처 보기</a></div></div></div></div>';
    modal.setAttribute('aria-labelledby', 'ship-dialog-title');
    PACIFIC.util.bindTts(modal);
  }

  function setBackgroundInert(isInert) {
    if (isInert) {
      inertBackground = Array.prototype.slice.call(document.querySelectorAll('body > header, body > main, body > footer')).map(function (element) {
        return {
          element: element,
          hadAttribute: element.hasAttribute('inert'),
          propertyValue: element.inert
        };
      });
      inertBackground.forEach(function (item) {
        item.element.inert = true;
        item.element.setAttribute('inert', '');
      });
      return;
    }

    inertBackground.forEach(function (item) {
      item.element.inert = item.propertyValue;
      if (item.hadAttribute) {
        item.element.setAttribute('inert', '');
      } else {
        item.element.removeAttribute('inert');
      }
    });
    inertBackground = [];
  }

  function getModalFocusables() {
    if (!modal) {
      return [];
    }
    return Array.prototype.slice.call(modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return !element.hidden && element.getAttribute('aria-hidden') !== 'true';
    });
  }

  function trapModalFocus(event) {
    if (!modal || modal.hidden || event.key !== 'Tab') {
      return;
    }

    var focusables = getModalFocusables();
    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  function openDetail(ship, trigger) {
    if (!modal || !ship) {
      return;
    }
    lastTrigger = trigger;
    renderDetail(ship);
    modal.hidden = false;
    setBackgroundInert(true);
    document.body.classList.add('modal-open');
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(function () {
        modal.classList.add('is-open');
      });
    } else {
      modal.classList.add('is-open');
    }
    var closeButton = modal.querySelector('[data-close]');
    if (closeButton) {
      closeButton.focus();
    }
  }

  function closeDetail() {
    if (!modal) {
      return;
    }
    modal.classList.remove('is-open');
    modal.hidden = true;
    setBackgroundInert(false);
    document.body.classList.remove('modal-open');
    PACIFIC.tts.stop();
    if (lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  renderGroups();

  groupRoot.addEventListener('click', function (event) {
    var card = event.target.closest('[data-ship-id]');
    if (!card) {
      return;
    }
    var ship = ships.find(function (item) {
      return item.id === card.dataset.shipId;
    });
    openDetail(ship, card);
  });

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal || event.target.closest('[data-close]')) {
        closeDetail();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeDetail();
        return;
      }
      trapModalFocus(event);
    });
  }

  var compareShips = document.getElementById('compare-ships');
  var compareTargets = document.getElementById('compare-targets');
  var shipBar = document.getElementById('compare-ship-bar');
  var targetBar = document.getElementById('compare-target-bar');
  var shipBarLabel = document.getElementById('compare-ship-label');
  var targetBarLabel = document.getElementById('compare-target-label');
  var compareSentence = document.getElementById('compare-sentence');
  var selectedShip = ships.find(function (ship) {
    return ship.id === 'enterprise-cv6';
  }) || ships.find(function (ship) {
    return typeof ship.lengthM === 'number';
  });
  var selectedTarget = compares[0];
  var tinyBarRatio = 0.08;

  function isAircraft(ship) {
    return ship.group === 'aircraft' || /기$/.test(ship.type || '');
  }

  function iconString(emoji, lengthM) {
    var total = Math.min(30, Math.max(1, Math.ceil(lengthM / 12)));
    var result = emoji.repeat(total);
    if (lengthM / 12 > 30) {
      result += '…';
    }
    return result;
  }

  function renderCompareButtons() {
    if (compareShips) {
      var comparableShips = ships.filter(function (ship) {
        return typeof ship.lengthM === 'number';
      });
      var shipGroups = [
        { label: '배', items: comparableShips.filter(function (ship) { return !isAircraft(ship); }) },
        { label: '비행기', items: comparableShips.filter(isAircraft) }
      ];
      shipGroups.filter(function (group) {
        return group.items.length;
      }).forEach(function (group) {
        var groupElement = document.createElement('div');
        groupElement.className = 'compare-ship-group';
        groupElement.setAttribute('role', 'group');
        groupElement.setAttribute('aria-label', group.label);

        var labelElement = document.createElement('span');
        labelElement.className = 'compare-ship-group-label';
        labelElement.textContent = group.label;
        groupElement.appendChild(labelElement);

        var optionsElement = document.createElement('div');
        optionsElement.className = 'compare-ship-group-options';
        group.items.forEach(function (ship) {
          var button = document.createElement('button');
          button.className = 'btn compare-ship-chip';
          button.type = 'button';
          button.dataset.compareShip = ship.id;
          button.setAttribute('aria-pressed', String(Boolean(selectedShip && selectedShip.id === ship.id)));
          button.textContent = ship.name;
          optionsElement.appendChild(button);
        });
        groupElement.appendChild(optionsElement);
        compareShips.appendChild(groupElement);
      });
    }
    if (compareTargets) {
      compares.forEach(function (target) {
        var button = document.createElement('button');
        button.className = 'compare-target';
        button.type = 'button';
        button.dataset.compareTarget = target.id;
        button.setAttribute('aria-pressed', String(Boolean(selectedTarget && selectedTarget.id === target.id)));
        button.textContent = target.emoji + ' ' + target.label;
        compareTargets.appendChild(button);
      });
    }
    updateCompareButtonStates();
  }

  function updateCompareButtonStates() {
    if (compareShips) {
      compareShips.querySelectorAll('[data-compare-ship]').forEach(function (button) {
        var isSelected = Boolean(selectedShip && selectedShip.id === button.dataset.compareShip);
        button.setAttribute('aria-pressed', String(isSelected));
        button.classList.toggle('is-selected', isSelected);
      });
    }
    if (compareTargets) {
      compareTargets.querySelectorAll('[data-compare-target]').forEach(function (button) {
        var isSelected = Boolean(selectedTarget && selectedTarget.id === button.dataset.compareTarget);
        button.setAttribute('aria-pressed', String(isSelected));
        button.classList.toggle('is-selected', isSelected);
      });
    }
  }

  function updateCompare() {
    if (!selectedShip || !selectedTarget || !shipBar || !targetBar) {
      return;
    }
    var scale = Math.max(selectedShip.lengthM, selectedTarget.lengthM, 1);
    var shipRatio = selectedShip.lengthM / scale;
    var targetRatio = selectedTarget.lengthM / scale;
    shipBar.style.width = (shipRatio * 100) + '%';
    targetBar.style.width = (targetRatio * 100) + '%';
    shipBar.classList.toggle('is-tiny', shipRatio < tinyBarRatio);
    targetBar.classList.toggle('is-tiny', targetRatio < tinyBarRatio);
    shipBar.innerHTML = '<span aria-hidden="true">' + iconString(isAircraft(selectedShip) ? '✈️' : '🚢', selectedShip.lengthM) + '</span>';
    targetBar.innerHTML = '<span aria-hidden="true">' + iconString(selectedTarget.emoji, selectedTarget.lengthM) + '</span>';
    shipBarLabel.innerHTML = selectedShip.name + '<small>' + selectedShip.lengthM + 'm</small>';
    targetBarLabel.innerHTML = selectedTarget.label + '<small>' + selectedTarget.lengthM + 'm</small>';
    shipBar.parentElement.setAttribute('aria-label', selectedShip.name + ' ' + selectedShip.lengthM + '미터');
    targetBar.parentElement.setAttribute('aria-label', selectedTarget.label + ' ' + selectedTarget.lengthM + '미터');

    var ratio = selectedShip.lengthM / selectedTarget.lengthM;
    if (ratio < 0.5) {
      compareSentence.textContent = selectedTarget.label + '은 ' + selectedShip.name + ' 약 ' + Math.round(selectedTarget.lengthM / selectedShip.lengthM) + '대를 이은 길이예요!';
      return;
    }

    var rounded = ratio >= 2 ? Math.round(ratio) : ratio.toFixed(1);
    var unit = selectedTarget.id === 'bus' ? '대' : '개';
    compareSentence.textContent = ratio >= 2
      ? selectedShip.name + '는 ' + selectedTarget.label + ' 약 ' + rounded + unit + '를 이은 길이예요!'
      : selectedShip.name + '는 ' + selectedTarget.label + ' 약 ' + rounded + unit + ' 길이예요!';
  }

  if (compareShips && compareTargets && compares.length) {
    renderCompareButtons();
    updateCompare();
    compareShips.addEventListener('click', function (event) {
      var button = event.target.closest('[data-compare-ship]');
      if (!button) {
        return;
      }
      selectedShip = ships.find(function (ship) {
        return ship.id === button.dataset.compareShip;
      }) || selectedShip;
      updateCompareButtonStates();
      updateCompare();
    });
    compareTargets.addEventListener('click', function (event) {
      var button = event.target.closest('[data-compare-target]');
      if (!button) {
        return;
      }
      selectedTarget = compares.find(function (target) {
        return target.id === button.dataset.compareTarget;
      }) || selectedTarget;
      updateCompareButtonStates();
      updateCompare();
    });
  }
}(window.PACIFIC));
