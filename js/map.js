window.PACIFIC = window.PACIFIC || {};

(function () {
  'use strict';

  const PACIFIC = window.PACIFIC;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const MAP_ANIMATION_MS = 600;
  const ARROW_ANIMATION_MS = 1000;
  const DEFAULT_LOCATION_LABELS = Object.freeze({
    'pearl-harbor': '하와이 진주만',
    doolittle: '일본 동쪽 바다',
    'coral-sea': '산호해',
    midway: '미드웨이 섬',
    guadalcanal: '과달카날 섬',
    'island-hopping': '태평양 여러 섬',
    'philippine-sea': '필리핀해',
    'leyte-gulf': '필리핀 레이테만',
    'iwo-jima': '이오지마 섬',
    okinawa: '오키나와 섬',
    'war-end': '도쿄만'
  });

  function createElement(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function createSvgElement(tagName, className) {
    const node = document.createElementNS(SVG_NS, tagName);
    if (className) node.setAttribute('class', className);
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function isReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function init() {
    const refs = {
      canvas: document.getElementById('map-canvas'),
      card: document.getElementById('event-card'),
      chapters: document.getElementById('chapter-tabs'),
      exploreToggle: document.getElementById('explore-toggle'),
      nav: document.getElementById('map-nav'),
      previous: document.getElementById('previous-event'),
      next: document.getElementById('next-event'),
      progress: document.getElementById('story-progress'),
      returnStory: document.getElementById('return-story')
    };
    const mapData = PACIFIC.MAP;
    const events = Array.isArray(PACIFIC.EVENTS) ? PACIFIC.EVENTS.slice().sort(function (a, b) {
      return a.order - b.order;
    }) : [];
    const chapters = Array.isArray(PACIFIC.CHAPTERS) ? PACIFIC.CHAPTERS : [];

    if (!refs.canvas || !refs.card || !refs.chapters || !refs.exploreToggle || !refs.previous || !refs.next || !refs.progress || !refs.returnStory || !mapData || !mapData.cfg || !events.length) {
      if (refs.canvas) refs.canvas.textContent = '지도를 준비하고 있어요.';
      return;
    }

    const cfg = mapData.cfg;
    const fullView = { x: 0, y: 0, w: cfg.width, h: cfg.height };
    const state = {
      arrowTimers: [],
      arrowVersion: 0,
      currentIndex: 0,
      detailIndex: null,
      ending: false,
      markerRecords: [],
      mode: 'story',
      pinch: null,
      pointers: new Map(),
      svg: null,
      svgDescription: null,
      svgLayers: null,
      view: Object.assign({}, fullView),
      viewAnimation: null
    };

    function project(lat, lon) {
      const c = PACIFIC.MAP.cfg;
      const L = lon < 0 ? lon + 360 : lon;
      return [
        (L - c.lonMin) * c.width / (c.lonMax - c.lonMin),
        (c.latMax - lat) * c.height / (c.latMax - c.latMin)
      ];
    }

    function getEvent() {
      return events[state.currentIndex];
    }

    function getLocationLabel(event) {
      if (typeof event.locationLabel === 'string' && event.locationLabel.trim()) return event.locationLabel.trim();
      if (typeof event.mapLabel === 'string' && event.mapLabel.trim()) return event.mapLabel.trim();
      return DEFAULT_LOCATION_LABELS[event.id] || event.title;
    }

    function getActiveArrows(event) {
      if (state.mode !== 'story' || state.ending) return [];
      if (state.detailIndex === null) return Array.isArray(event.arrows) ? event.arrows : [];
      const detail = event.detail && event.detail[state.detailIndex];
      return detail && Array.isArray(detail.arrows) ? detail.arrows : [];
    }

    function directionForArrow(arrow) {
      const latitudeDifference = Number(arrow.to[0]) - Number(arrow.from[0]);
      let longitudeDifference = Number(arrow.to[1]) - Number(arrow.from[1]);
      if (longitudeDifference > 180) longitudeDifference -= 360;
      if (longitudeDifference < -180) longitudeDifference += 360;
      const vertical = Math.abs(latitudeDifference) < 0.5 ? '' : (latitudeDifference > 0 ? '북' : '남');
      const horizontal = Math.abs(longitudeDifference) < 0.5 ? '' : (longitudeDifference > 0 ? '동' : '서');
      return vertical || horizontal ? vertical + horizontal + '쪽' : '가까운 곳';
    }

    function describeArrows(arrows) {
      if (!arrows.length) return '이번 장면에는 이동이나 공격 화살표가 없어요.';
      return '지도 화살표: ' + arrows.map(function (arrow) {
        const side = arrow.color === 'imperial' ? '일본 제국군' : '미국·연합군';
        const action = arrow.kind === 'move' ? '점선 이동' : '실선 공격';
        return side + '의 ' + action + ' 화살표가 ' + directionForArrow(arrow) + '으로 향해요';
      }).join(', ') + '.';
    }

    function currentMapDescription(event) {
      if (state.ending) return '태평양 전선 이야기의 마지막 지도예요.';
      const location = getLocationLabel(event);
      if (state.mode === 'explore') {
        return '탐험 모드예요. 현재 고른 사건은 ' + event.title + '이고, 위치는 ' + location + '예요. 지도 표식을 눌러 다른 사건을 살펴볼 수 있어요.';
      }
      const detail = state.detailIndex === null ? '' : ' 자세히 보기 ' + event.detail[state.detailIndex].title + ' 단계예요.';
      return '현재 사건은 ' + event.title + '이고, 위치는 ' + location + '예요.' + detail + ' ' + describeArrows(getActiveArrows(event));
    }

    function clamp(value, minimum, maximum) {
      return Math.min(Math.max(value, minimum), maximum);
    }

    function copyView(view) {
      return { x: view.x, y: view.y, w: view.w, h: view.h };
    }

    function constrainView(view, allowOutside) {
      const outsideX = allowOutside ? cfg.width * 0.3 : 0;
      const outsideY = allowOutside ? cfg.height * 0.3 : 0;
      const minX = -outsideX;
      const maxX = cfg.width - view.w + outsideX;
      const minY = -outsideY;
      const maxY = cfg.height - view.h + outsideY;
      return {
        x: clamp(view.x, minX, maxX),
        y: clamp(view.y, minY, maxY),
        w: view.w,
        h: view.h
      };
    }

    function setView(view, allowOutside) {
      state.view = constrainView(view, Boolean(allowOutside));
      state.svg.setAttribute('viewBox', [state.view.x, state.view.y, state.view.w, state.view.h].join(' '));
      updateMarkerScale();
    }

    function cancelViewAnimation() {
      if (state.viewAnimation !== null) {
        window.cancelAnimationFrame(state.viewAnimation);
        state.viewAnimation = null;
      }
    }

    function animateView(target, allowOutside) {
      cancelViewAnimation();
      const destination = constrainView(target, Boolean(allowOutside));
      if (isReducedMotion()) {
        setView(destination, allowOutside);
        return;
      }

      const start = copyView(state.view);
      const startTime = window.performance.now();
      function tick(now) {
        const elapsed = clamp((now - startTime) / MAP_ANIMATION_MS, 0, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setView({
          x: start.x + (destination.x - start.x) * eased,
          y: start.y + (destination.y - start.y) * eased,
          w: start.w + (destination.w - start.w) * eased,
          h: start.h + (destination.h - start.h) * eased
        }, allowOutside);
        if (elapsed < 1) {
          state.viewAnimation = window.requestAnimationFrame(tick);
        } else {
          state.viewAnimation = null;
        }
      }
      state.viewAnimation = window.requestAnimationFrame(tick);
    }

    function viewForEvent(event) {
      const zoom = clamp(Number(event.zoom) || 1, 1, 5);
      const width = cfg.width / zoom;
      const height = cfg.height / zoom;
      const point = project(event.lat, event.lon);
      return constrainView({
        x: point[0] - width / 2,
        y: point[1] - height / 2,
        w: width,
        h: height
      }, false);
    }

    function createArrowMarker(id, colorClass) {
      const marker = createSvgElement('marker');
      marker.setAttribute('id', id);
      marker.setAttribute('viewBox', '-5 -5 10 10');
      marker.setAttribute('refX', '7');
      marker.setAttribute('refY', '0');
      marker.setAttribute('markerWidth', '8');
      marker.setAttribute('markerHeight', '8');
      marker.setAttribute('orient', 'auto');
      const arrowHead = createSvgElement('path', 'map-arrow-head-' + colorClass);
      arrowHead.setAttribute('d', 'M-5,-4 L5,0 L-5,4 Z');
      marker.appendChild(arrowHead);
      return marker;
    }

    function buildSvg() {
      const svg = createSvgElement('svg');
      svg.setAttribute('viewBox', '0 0 ' + cfg.width + ' ' + cfg.height);
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.setAttribute('role', 'group');
      svg.setAttribute('aria-labelledby', 'pacific-map-title pacific-map-description');

      const title = createSvgElement('title');
      title.setAttribute('id', 'pacific-map-title');
      title.textContent = '태평양 전선 지도';
      const description = createSvgElement('desc');
      description.setAttribute('id', 'pacific-map-description');
      description.textContent = '이야기를 따라 움직이는 태평양 지도';
      svg.appendChild(title);
      svg.appendChild(description);

      const defs = createSvgElement('defs');
      defs.appendChild(createArrowMarker('map-arrow-navy', 'navy'));
      defs.appendChild(createArrowMarker('map-arrow-imperial', 'imperial'));
      svg.appendChild(defs);

      const ocean = createSvgElement('rect', 'map-ocean');
      ocean.setAttribute('width', String(cfg.width));
      ocean.setAttribute('height', String(cfg.height));
      svg.appendChild(ocean);

      const landLayer = createSvgElement('g', 'map-land-layer');
      (mapData.land || []).forEach(function (pathData) {
        const land = createSvgElement('path', 'map-land');
        land.setAttribute('d', pathData);
        landLayer.appendChild(land);
      });
      svg.appendChild(landLayer);

      const dotLayer = createSvgElement('g', 'map-dot-layer');
      (mapData.dots || []).forEach(function (dot) {
        const circle = createSvgElement('circle', 'map-dot');
        circle.setAttribute('cx', String(dot[0]));
        circle.setAttribute('cy', String(dot[1]));
        circle.setAttribute('r', String(dot[2]));
        dotLayer.appendChild(circle);
      });
      svg.appendChild(dotLayer);

      const arrowLayer = createSvgElement('g', 'map-arrow-layer');
      const markerLayer = createSvgElement('g', 'map-marker-layer');
      svg.appendChild(arrowLayer);
      svg.appendChild(markerLayer);
      refs.canvas.appendChild(svg);
      state.svg = svg;
      state.svgDescription = description;
      state.svgLayers = { arrows: arrowLayer, markers: markerLayer };
    }

    function clearArrowTimers() {
      state.arrowVersion += 1;
      state.arrowTimers.forEach(function (timer) {
        window.clearTimeout(timer);
      });
      state.arrowTimers = [];
    }

    function addArrow(arrow) {
      const start = project(arrow.from[0], arrow.from[1]);
      const end = project(arrow.to[0], arrow.to[1]);
      const distance = Math.hypot(end[0] - start[0], end[1] - start[1]);
      const controlX = (start[0] + end[0]) / 2;
      const controlY = (start[1] + end[1]) / 2 - (Number(arrow.curve) || 0) * distance;
      const path = createSvgElement('path', 'map-arrow arrow-' + arrow.color + ' arrow-' + arrow.kind);
      path.setAttribute('d', 'M ' + start[0] + ' ' + start[1] + ' Q ' + controlX + ' ' + controlY + ' ' + end[0] + ' ' + end[1]);
      path.setAttribute('marker-end', 'url(#map-arrow-' + arrow.color + ')');
      state.svgLayers.arrows.appendChild(path);

      if (isReducedMotion()) {
        path.style.strokeDashoffset = '0';
        path.classList.add('is-complete');
        return;
      }

      if (arrow.kind === 'move') {
        path.classList.add('is-appearing');
        window.requestAnimationFrame(function () {
          if (path.isConnected) path.classList.remove('is-appearing');
        });
        const moveArrowVersion = state.arrowVersion;
        const moveTimer = window.setTimeout(function () {
          if (moveArrowVersion === state.arrowVersion && path.isConnected) path.classList.add('is-complete');
        }, ARROW_ANIMATION_MS);
        state.arrowTimers.push(moveTimer);
        return;
      }

      let length = 1;
      try {
        length = Math.max(1, Math.ceil(path.getTotalLength()));
      } catch (error) {
        length = 1;
      }
      const arrowVersion = state.arrowVersion;
      path.style.strokeDasharray = length + ' ' + length;
      path.style.strokeDashoffset = String(length);
      window.requestAnimationFrame(function () {
        if (arrowVersion === state.arrowVersion && path.isConnected) {
          path.style.strokeDashoffset = '0';
        }
      });
      const timer = window.setTimeout(function () {
        if (arrowVersion === state.arrowVersion && path.isConnected) {
          path.classList.add('is-complete');
        }
      }, ARROW_ANIMATION_MS);
      state.arrowTimers.push(timer);
    }

    function addMarker(options) {
      const point = project(options.lat, options.lon);
      const marker = createSvgElement('g', 'map-marker' + (options.current ? ' is-current' : '') + (options.extra ? ' is-extra' : '') + (options.labelOnly ? ' is-label-only' : ''));
      const label = options.label || options.title;
      const title = createSvgElement('title');
      title.textContent = label;
      marker.appendChild(title);

      if (!options.labelOnly) {
        const ring = createSvgElement('circle', 'marker-ring');
        ring.setAttribute('r', '20');
        marker.appendChild(ring);
        const emoji = createSvgElement('text', 'marker-emoji');
        emoji.setAttribute('y', '1');
        emoji.textContent = options.emoji;
        marker.appendChild(emoji);
      }

      if (options.showLabel) {
        const markerLabel = createSvgElement('text', 'marker-label');
        markerLabel.setAttribute('x', String(options.labelX || 0));
        markerLabel.setAttribute('y', String(options.labelY || 35));
        if (options.labelAnchor) markerLabel.setAttribute('text-anchor', options.labelAnchor);
        markerLabel.textContent = label;
        marker.appendChild(markerLabel);
      }

      if (state.mode === 'explore' && !options.extra) {
        marker.setAttribute('tabindex', '0');
        marker.setAttribute('role', 'button');
        marker.setAttribute('aria-label', label);
        marker.addEventListener('click', function () {
          selectExploreEvent(options.index);
        });
        marker.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectExploreEvent(options.index);
          }
        });
      } else {
        marker.setAttribute('aria-hidden', 'true');
      }

      state.svgLayers.markers.appendChild(marker);
      state.markerRecords.push({
        node: marker,
        x: point[0],
        y: point[1],
        scale: options.labelOnly ? 1 : (options.extra ? 0.8 : (options.current ? 1.14 : 1))
      });
    }

    function updateMarkerScale() {
      if (!state.svg || !state.markerRecords.length) return;
      const rect = state.svg.getBoundingClientRect();
      const mapScale = Math.min(rect.width / state.view.w, rect.height / state.view.h) || 1;
      const inverseScale = 1 / mapScale;
      state.markerRecords.forEach(function (record) {
        record.node.setAttribute('transform', 'translate(' + record.x + ' ' + record.y + ') scale(' + (inverseScale * record.scale) + ')');
      });
    }

    function renderMapLayers() {
      clearArrowTimers();
      clear(state.svgLayers.arrows);
      clear(state.svgLayers.markers);
      state.markerRecords = [];
      const event = getEvent();
      const activeArrows = getActiveArrows(event);
      if (state.svgDescription) state.svgDescription.textContent = currentMapDescription(event);

      if (state.mode === 'story' && !state.ending) {
        (activeArrows || []).forEach(addArrow);
      }

      if (state.mode === 'explore') {
        events.forEach(function (item, index) {
          addMarker({
            current: index === state.currentIndex,
            emoji: item.emoji,
            index: index,
            lat: item.lat,
            lon: item.lon,
            title: item.title
          });
        });
      } else {
        const hasExtraMarkers = Array.isArray(event.extraMarkers) && event.extraMarkers.length > 0;
        addMarker({
          current: true,
          emoji: event.emoji,
          index: state.currentIndex,
          lat: event.lat,
          lon: event.lon,
          label: getLocationLabel(event),
          labelAnchor: hasExtraMarkers ? 'end' : '',
          labelOnly: hasExtraMarkers,
          labelX: hasExtraMarkers ? -28 : 0,
          labelY: hasExtraMarkers ? 45 : 35,
          showLabel: true,
          title: event.title
        });
      }

      if (event.extraMarkers && !state.ending) {
        event.extraMarkers.forEach(function (extra) {
          addMarker({
            current: false,
            emoji: extra.emoji,
            extra: true,
            lat: extra.lat,
            lon: extra.lon,
            label: extra.label,
            showLabel: true,
            title: extra.label
          });
        });
      }
      updateMarkerScale();
    }

    function addParagraphs(parent, className, texts, maximum) {
      texts.slice(0, maximum).forEach(function (text) {
        parent.appendChild(createElement('p', className, text));
      });
    }

    function addTtsButton(parent, text) {
      const button = createElement('button', 'btn btn-tts', '🔊 읽어주기');
      button.type = 'button';
      button.dataset.tts = text;
      button.setAttribute('aria-label', '읽어주기');
      parent.appendChild(button);
    }

    function bindTts() {
      if (typeof PACIFIC.util?.bindTts === 'function') {
        PACIFIC.util.bindTts(refs.card);
      }
    }

    function stopTts() {
      if (typeof PACIFIC.tts?.stop === 'function') PACIFIC.tts.stop();
    }

    function addSources(parent, sources) {
      const validSources = Array.isArray(sources) ? sources.map(function (source) {
        if (!source || typeof source.label !== 'string' || typeof source.url !== 'string') return null;
        const label = source.label.trim();
        if (!label) return null;
        try {
          const url = new URL(source.url, window.location.href);
          if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
          return { label: label, url: url.href };
        } catch (error) {
          return null;
        }
      }).filter(Boolean) : [];
      if (!validSources.length) return;

      const section = createElement('section', 'event-sources');
      const title = createElement('h3', 'event-sources-title', '보호자용 자료 보기');
      const titleId = 'event-sources-title-' + getEvent().id;
      title.id = titleId;
      section.setAttribute('aria-labelledby', titleId);
      section.appendChild(title);
      const list = createElement('ul', 'event-sources-list');
      validSources.forEach(function (source) {
        const item = createElement('li');
        const link = createElement('a', '', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener';
        item.appendChild(link);
        list.appendChild(item);
      });
      section.appendChild(list);
      parent.appendChild(section);
    }

    function renderEventCard() {
      const event = getEvent();
      refs.card.className = 'event-card card';
      clear(refs.card);

      const figure = createElement('figure', 'event-image');
      const image = createElement('img');
      image.src = event.img;
      image.alt = event.imgAlt;
      image.loading = 'lazy';
      image.decoding = 'async';
      figure.appendChild(image);
      figure.appendChild(createElement('figcaption', '', event.imgCredit));
      refs.card.appendChild(figure);

      refs.card.appendChild(createElement('p', 'event-date', event.dateLabel));
      if (event.dateSub) refs.card.appendChild(createElement('p', 'event-date-sub', event.dateSub));
      refs.card.appendChild(createElement('h2', 'event-title', event.title));
      refs.card.appendChild(createElement('p', 'event-subtitle', event.subtitle));
      refs.card.appendChild(createElement('p', 'event-location', '📍 지도 위치: ' + getLocationLabel(event)));
      refs.card.appendChild(createElement('p', 'event-map-description', describeArrows(getActiveArrows(event))));
      addParagraphs(refs.card, 'event-story', event.story, 2);

      const more = createElement('details', 'event-more');
      more.appendChild(createElement('summary', '', '더 알아보기'));
      addParagraphs(more, '', event.more, event.more.length);
      refs.card.appendChild(more);

      const actions = createElement('div', 'event-card-actions');
      addTtsButton(actions, event.ttsText);
      if (event.detail) {
        const detailButton = createElement('button', 'btn btn-primary', '자세히 보기');
        detailButton.type = 'button';
        detailButton.addEventListener('click', function () {
          enterDetail();
        });
        actions.appendChild(detailButton);
      }
      refs.card.appendChild(actions);

      if (event.parentCard) {
        const parentCard = createElement('details', 'parent-card');
        parentCard.appendChild(createElement('summary', '', '👨‍👧 ' + event.parentCard.title));
        addParagraphs(parentCard, 'parent-card-body', event.parentCard.text, event.parentCard.text.length);
        refs.card.appendChild(parentCard);
      }
      addSources(refs.card, event.sources);
      bindTts();
    }

    function renderDetailCard() {
      const event = getEvent();
      const detail = event.detail[state.detailIndex];
      refs.card.className = 'event-card card';
      clear(refs.card);
      refs.card.appendChild(createElement('p', 'detail-kicker', '자세히 보기'));
      refs.card.appendChild(createElement('h2', 'detail-title', detail.title));
      refs.card.appendChild(createElement('p', 'detail-progress', (state.detailIndex + 1) + '/' + event.detail.length));
      addParagraphs(refs.card, 'detail-text', detail.text, 2);

      const stepControls = createElement('div', 'detail-step-controls');
      const previous = createElement('button', 'btn btn-ghost', '◀ 이전 단계');
      previous.type = 'button';
      previous.disabled = state.detailIndex === 0;
      previous.addEventListener('click', function () {
        setDetailStep(state.detailIndex - 1);
      });
      const next = createElement('button', 'btn btn-primary', '다음 단계 ▶');
      next.type = 'button';
      next.disabled = state.detailIndex === event.detail.length - 1;
      next.addEventListener('click', function () {
        setDetailStep(state.detailIndex + 1);
      });
      stepControls.appendChild(previous);
      stepControls.appendChild(next);
      refs.card.appendChild(stepControls);

      const actions = createElement('div', 'detail-actions');
      addTtsButton(actions, detail.ttsText);
      const returnButton = createElement('button', 'btn btn-ghost', '돌아가기');
      returnButton.type = 'button';
      returnButton.addEventListener('click', function () {
        leaveDetail();
      });
      actions.appendChild(returnButton);
      refs.card.appendChild(actions);
      bindTts();
    }

    function renderEndingCard() {
      refs.card.className = 'event-card card ending-card';
      clear(refs.card);
      refs.card.appendChild(createElement('p', 'ending-dove', '🕊️'));
      refs.card.appendChild(createElement('h2', 'ending-title', '이야기의 끝'));
      refs.card.appendChild(createElement('p', 'ending-message', '평화가 가장 소중해요.'));
      const links = createElement('div', 'ending-links');
      const quizLink = createElement('a', 'ending-link-card', '퀴즈 풀러 가기');
      quizLink.href = './quiz.html';
      const fleetLink = createElement('a', 'ending-link-card', '도감 보러 가기');
      fleetLink.href = './fleet.html';
      links.appendChild(quizLink);
      links.appendChild(fleetLink);
      refs.card.appendChild(links);
    }

    function renderCard() {
      if (state.ending) {
        renderEndingCard();
      } else if (state.detailIndex !== null) {
        renderDetailCard();
      } else {
        renderEventCard();
      }
      refs.card.scrollTop = 0;
    }

    function focusCardTitle() {
      const title = refs.card.querySelector('h2');
      if (!title) return;
      title.setAttribute('tabindex', '-1');
      title.focus();
    }

    function renderChapterTabs() {
      clear(refs.chapters);
      const current = getEvent();
      chapters.forEach(function (chapter) {
        const tab = createElement('button', 'chapter-tab', chapter.title);
        tab.type = 'button';
        tab.setAttribute('aria-pressed', String(current.chapter === chapter.id && !state.ending));
        tab.setAttribute('aria-label', chapter.title + ': ' + chapter.tagline);
        tab.addEventListener('click', function () {
          const chapterIndex = events.findIndex(function (event) {
            return event.chapter === chapter.id;
          });
          if (chapterIndex >= 0) setStoryIndex(chapterIndex, true);
        });
        refs.chapters.appendChild(tab);
      });
    }

    function updateToggle() {
      const isExploring = state.mode === 'explore';
      refs.exploreToggle.setAttribute('aria-pressed', String(isExploring));
      refs.exploreToggle.textContent = isExploring ? '📖 스토리 모드' : '🔍 탐험 모드';
      refs.canvas.classList.toggle('is-exploring', isExploring);
    }

    function updateNavigation() {
      const isStory = state.mode === 'story' && !state.ending && state.detailIndex === null;
      refs.previous.hidden = !isStory;
      refs.next.hidden = !isStory;
      refs.returnStory.hidden = state.mode !== 'explore';
      refs.previous.disabled = state.currentIndex === 0;
      refs.progress.textContent = getEvent().order + '/' + events.length;
    }

    function renderInterface(focusTitle) {
      stopTts();
      updateToggle();
      renderChapterTabs();
      updateNavigation();
      renderMapLayers();
      renderCard();
      if (focusTitle) focusCardTitle();
    }

    function setStoryIndex(index, focusTitle) {
      const nextIndex = clamp(index, 0, events.length - 1);
      state.mode = 'story';
      state.ending = false;
      state.detailIndex = null;
      state.currentIndex = nextIndex;
      renderInterface(Boolean(focusTitle));
      animateView(viewForEvent(getEvent()), false);
    }

    function changeEvent(amount) {
      if (state.mode !== 'story' || state.ending) return;
      if (amount > 0 && state.currentIndex === events.length - 1) {
        finishStory();
        return;
      }
      setStoryIndex(state.currentIndex + amount);
    }

    function enterDetail() {
      const event = getEvent();
      if (!event.detail) return;
      state.detailIndex = 0;
      renderInterface(true);
      animateView(viewForEvent(event), false);
    }

    function setDetailStep(nextStep) {
      const event = getEvent();
      if (!event.detail) return;
      const boundedStep = clamp(nextStep, 0, event.detail.length - 1);
      if (boundedStep === state.detailIndex) return;
      state.detailIndex = boundedStep;
      renderInterface(true);
      animateView(viewForEvent(event), false);
    }

    function leaveDetail() {
      if (state.detailIndex === null) return;
      state.detailIndex = null;
      renderInterface(true);
      animateView(viewForEvent(getEvent()), false);
    }

    function finishStory() {
      state.ending = true;
      state.detailIndex = null;
      renderInterface(true);
      animateView(fullView, false);
    }

    function enterExplore() {
      state.mode = 'explore';
      state.ending = false;
      state.detailIndex = null;
      renderInterface(true);
      animateView(fullView, true);
    }

    function leaveExplore() {
      state.mode = 'story';
      state.ending = false;
      state.detailIndex = null;
      renderInterface(true);
      animateView(viewForEvent(getEvent()), false);
    }

    function selectExploreEvent(index) {
      if (state.mode !== 'explore' || index < 0 || index >= events.length) return;
      state.currentIndex = index;
      state.detailIndex = null;
      renderInterface(true);
    }

    function mapScreenPoint(clientX, clientY, view) {
      const rect = state.svg.getBoundingClientRect();
      const activeView = view || state.view;
      const scale = Math.min(rect.width / activeView.w, rect.height / activeView.h) || 1;
      const contentWidth = activeView.w * scale;
      const contentHeight = activeView.h * scale;
      const left = rect.left + (rect.width - contentWidth) / 2;
      const top = rect.top + (rect.height - contentHeight) / 2;
      const relativeX = clamp((clientX - left) / contentWidth, 0, 1);
      const relativeY = clamp((clientY - top) / contentHeight, 0, 1);
      return {
        relativeX: relativeX,
        relativeY: relativeY,
        worldX: activeView.x + relativeX * activeView.w,
        worldY: activeView.y + relativeY * activeView.h
      };
    }

    function zoomTo(clientX, clientY, factor) {
      cancelViewAnimation();
      const anchor = mapScreenPoint(clientX, clientY);
      const nextWidth = clamp(state.view.w * factor, cfg.width / 5, cfg.width);
      const nextHeight = cfg.height * (nextWidth / cfg.width);
      setView({
        x: anchor.worldX - anchor.relativeX * nextWidth,
        y: anchor.worldY - anchor.relativeY * nextHeight,
        w: nextWidth,
        h: nextHeight
      }, true);
    }

    function getTwoPointers() {
      return Array.from(state.pointers.values()).slice(0, 2);
    }

    function startPinch() {
      const points = getTwoPointers();
      if (points.length < 2) return;
      const centerX = (points[0].x + points[1].x) / 2;
      const centerY = (points[0].y + points[1].y) / 2;
      const distance = Math.max(1, Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y));
      const anchor = mapScreenPoint(centerX, centerY);
      state.pinch = {
        anchorX: anchor.worldX,
        anchorY: anchor.worldY,
        distance: distance,
        view: copyView(state.view)
      };
    }

    function updatePinch() {
      const points = getTwoPointers();
      if (!state.pinch || points.length < 2) return;
      const centerX = (points[0].x + points[1].x) / 2;
      const centerY = (points[0].y + points[1].y) / 2;
      const distance = Math.max(1, Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y));
      const nextWidth = clamp(state.pinch.view.w * state.pinch.distance / distance, cfg.width / 5, cfg.width);
      const nextHeight = cfg.height * (nextWidth / cfg.width);
      const relative = mapScreenPoint(centerX, centerY);
      setView({
        x: state.pinch.anchorX - relative.relativeX * nextWidth,
        y: state.pinch.anchorY - relative.relativeY * nextHeight,
        w: nextWidth,
        h: nextHeight
      }, true);
    }

    function startDrag(pointerId, point) {
      state.pinch = null;
      state.drag = {
        id: pointerId,
        point: point,
        view: copyView(state.view)
      };
    }

    function updateDrag(point) {
      if (!state.drag) return;
      const rect = state.svg.getBoundingClientRect();
      const scale = Math.min(rect.width / state.drag.view.w, rect.height / state.drag.view.h) || 1;
      setView({
        x: state.drag.view.x - (point.x - state.drag.point.x) / scale,
        y: state.drag.view.y - (point.y - state.drag.point.y) / scale,
        w: state.drag.view.w,
        h: state.drag.view.h
      }, true);
    }

    function onPointerDown(event) {
      if (state.mode !== 'explore' || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      cancelViewAnimation();
      state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (state.pointers.size === 1) {
        startDrag(event.pointerId, { x: event.clientX, y: event.clientY });
      } else if (state.pointers.size === 2) {
        state.drag = null;
        startPinch();
      }
      refs.canvas.classList.add('is-dragging');
      try {
        state.svg.setPointerCapture(event.pointerId);
      } catch (error) {
        // Pointer capture is optional for browsers that do not support it.
      }
    }

    function onPointerMove(event) {
      if (state.mode !== 'explore' || !state.pointers.has(event.pointerId)) return;
      event.preventDefault();
      state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (state.pointers.size >= 2) {
        updatePinch();
      } else if (state.drag && state.drag.id === event.pointerId) {
        updateDrag({ x: event.clientX, y: event.clientY });
      }
    }

    function onPointerEnd(event) {
      if (!state.pointers.has(event.pointerId)) return;
      state.pointers.delete(event.pointerId);
      if (state.pointers.size >= 2) {
        startPinch();
      } else if (state.pointers.size === 1) {
        const remaining = Array.from(state.pointers.entries())[0];
        startDrag(remaining[0], remaining[1]);
      } else {
        state.drag = null;
        state.pinch = null;
        refs.canvas.classList.remove('is-dragging');
      }
    }

    function onWheel(event) {
      if (state.mode !== 'explore') return;
      event.preventDefault();
      const factor = event.deltaY < 0 ? 0.85 : 1.18;
      zoomTo(event.clientX, event.clientY, factor);
    }

    function onKeydown(event) {
      if (state.mode !== 'story' || state.ending || event.altKey || event.ctrlKey || event.metaKey) return;
      const activeElement = document.activeElement;
      if (activeElement !== document.body && activeElement !== refs.canvas && activeElement !== state.svg) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (state.detailIndex !== null) {
          setDetailStep(state.detailIndex - 1);
        } else {
          changeEvent(-1);
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (state.detailIndex !== null) {
          setDetailStep(state.detailIndex + 1);
        } else {
          changeEvent(1);
        }
      }
    }

    buildSvg();
    setView(fullView, false);
    renderInterface();
    animateView(viewForEvent(getEvent()), false);

    refs.previous.addEventListener('click', function () {
      changeEvent(-1);
    });
    refs.next.addEventListener('click', function () {
      changeEvent(1);
    });
    refs.returnStory.addEventListener('click', function () {
      leaveExplore();
    });
    refs.exploreToggle.addEventListener('click', function () {
      if (state.mode === 'explore') {
        leaveExplore();
      } else {
        enterExplore();
      }
    });
    state.svg.addEventListener('pointerdown', onPointerDown);
    state.svg.addEventListener('pointermove', onPointerMove);
    state.svg.addEventListener('pointerup', onPointerEnd);
    state.svg.addEventListener('pointercancel', onPointerEnd);
    state.svg.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pacific:tts-ready', function () {
      bindTts();
    });
    window.addEventListener('resize', updateMarkerScale);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}());
