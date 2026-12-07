/*
 * Maturita IT – logika webu (bez knihoven a bez build kroku).
 * Adresy stránek:  #/            přehled
 *                  #/pss/4       otázka 4 okruhu PSS
 *                  #/pss/4/dns   otázka 4, odskok na sekci „DNS“
 */
(function () {
  "use strict";

  var DATA = window.MATURITA_DATA || {};
  var SET_ORDER = ["pss", "spi"].filter(function (id) { return DATA[id]; });
  var MD = window.Markdown;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  /* ---------- úložiště (bezpečně i při file://) ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem("maturita:" + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("maturita:" + k, v); } catch (e) {} }
  };

  /* ---------- ikony (SVG, stejná tloušťka tahu) ---------- */
  function icon(name) {
    var p = {
      left: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
      right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      book: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
      chevron: '<path d="m9 6 6 6-6 6"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
    }[name];
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  }

  /* ---------- pořadí všech otázek (pro Předchozí / Další) ---------- */
  var sequence = [];
  SET_ORDER.forEach(function (setId) {
    DATA[setId].questions.forEach(function (q) { sequence.push({ set: setId, q: q }); });
  });
  function findQuestion(setId, n) {
    var set = DATA[setId];
    if (!set) return null;
    for (var i = 0; i < set.questions.length; i++) if (set.questions[i].n === n) return set.questions[i];
    return null;
  }
  function seqIndex(setId, n) {
    for (var i = 0; i < sequence.length; i++) if (sequence[i].set === setId && sequence[i].q.n === n) return i;
    return -1;
  }

  /* ---------- vyhledávání ----------
   * - bez ohledu na diakritiku a velká/malá písmena
   * - slovo musí odpovídat začátku slova v textu (krátká slova do 2 znaků celému slovu)
   * - "fráze v uvozovkách" se hledá přesně, jako celá slova
   * - více slov = všechna musí být v otázce (AND)
   * - „pss 4“ nebo „spi12“ skočí přímo na otázku
   */
  function norm(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function isWordChar(c) { return !!c && /[a-z0-9]/.test(c); }

  /* Normalizovaný text + mapa pozic zpět na znaky původního textu */
  function normMap(text) {
    var chars = Array.from(String(text)), flat = "", map = [];
    chars.forEach(function (c, ci) {
      var n = norm(c);
      flat += n;
      for (var j = 0; j < n.length; j++) map.push(ci);
    });
    return { chars: chars, flat: flat, map: map };
  }

  /* Rozdělí dotaz na hledané výrazy: [{ text, whole, phrase }] */
  function parseQuery(query) {
    var q = norm(query).replace(/[„“”«»]/g, '"');
    var out = [], m, re = /"([^"]*)"?|([^\s"]+)/g;
    while ((m = re.exec(q))) {
      if (m[1] !== undefined) {
        var p = m[1].replace(/\s+/g, " ").trim();
        if (p) out.push({ text: p, whole: true, phrase: true });
      } else {
        var w = m[2].replace(/^[^a-z0-9.]+/, "").replace(/[^a-z0-9+#]+$/, "");
        if (w) out.push({ text: w, whole: w.length <= 2, phrase: false });
      }
    }
    /* jednopísmenné spojky a předložky (a, v, s, k…) mezi dalšími slovy nic nezužují */
    var meaningful = out.filter(function (t) { return t.phrase || !/^[a-z]$/.test(t.text); });
    if (meaningful.length) out = meaningful;
    var seen = {};
    return out.filter(function (t) { var k = t.text + "|" + t.whole; return seen[k] ? false : (seen[k] = true); });
  }

  /* Všechny výskyty výrazu v normalizovaném textu → [[od, do], …]
   * U shody na začátku slova se rozsah prodlouží do konce slova (pro zvýraznění). */
  function findAll(flat, t) {
    var res = [], w = t.text, L = w.length, from = 0, pos;
    while ((pos = flat.indexOf(w, from)) > -1) {
      var end = pos + L;
      var okStart = !isWordChar(w[0]) || !isWordChar(flat[pos - 1]);
      var okEnd = !t.whole || !isWordChar(w[L - 1]) || !isWordChar(flat[end]);
      if (okStart && okEnd) {
        if (isWordChar(w[L - 1])) while (isWordChar(flat[end])) end++;
        res.push([pos, end, end === pos + L]);
        from = end;
      } else from = pos + 1;
    }
    return res;
  }

  /* Rozdělí zápisky na sekce podle nadpisů (stejně jako markdown.js, aby seděla id) */
  function sections(q) {
    var heads = MD.render(q.body).headings, hi = 0;
    var list = [{ id: null, title: null, lines: [] }], inFence = false;
    String(q.body || "").replace(/\r\n?/g, "\n").split("\n").forEach(function (line) {
      if (/^\s*(~~~|```)/.test(line)) inFence = !inFence;
      var h = !inFence && line.match(/^(#{2,4})\s+(.*)$/);
      if (h && heads[hi]) { list.push({ id: heads[hi].id, title: heads[hi].text, lines: [] }); hi++; }
      else list[list.length - 1].lines.push(line);
    });
    return list.map(function (s) {
      var text = MD.plain(s.lines.join("\n"));
      return { id: s.id, title: s.title, titleN: s.title ? norm(s.title) : "", nm: normMap(text) };
    }).filter(function (s) { return s.title || s.nm.flat; });
  }

  var index = sequence.map(function (e) {
    return { set: e.set, q: e.q, title: normMap(e.q.title), secs: sections(e.q) };
  });

  /* Ohodnotí jednu otázku; null = neodpovídá všem výrazům */
  function scoreEntry(e, t) {
    var score = 0, allInTitle = true, numHit = false;
    var secScore = e.secs.map(function () { return 0; });
    for (var i = 0; i < t.length; i++) {
      var term = t[i], found = false;
      if (/^\d+$/.test(term.text) && parseInt(term.text, 10) === e.q.n) { score += 100; found = true; numHit = true; }
      var inTitle = findAll(e.title.flat, term);
      if (inTitle.length) {
        found = true;
        score += inTitle.some(function (r) { return r[2]; }) ? 40 : 28;
        if (inTitle[0][0] === 0) score += 6;
      } else if (!numHit) allInTitle = false;
      var bodyHits = 0;
      e.secs.forEach(function (s, si) {
        var inHead = s.title && findAll(s.titleN, term).length;
        var hits = findAll(s.nm.flat, term);
        if (inHead) { secScore[si] += 20; score += 12; found = true; }
        if (hits.length) {
          found = true;
          bodyHits += hits.length;
          secScore[si] += 8 + Math.min(hits.length, 5) + (hits.some(function (r) { return r[2]; }) ? 2 : 0);
        }
      });
      if (bodyHits) score += 4 + Math.min(bodyHits, 8);
      if (!found) return null;
    }
    if (allInTitle) score += 25;
    var best = -1;
    secScore.forEach(function (s, si) { if (s > 0 && (best < 0 || s > secScore[best])) best = si; });
    return { e: e, score: score, inTitle: allInTitle, numHit: numHit, sec: best >= 0 ? e.secs[best] : null };
  }

  function search(query) {
    var direct = norm(query).trim().match(/^(pss|spi)\s*-?\s*(\d+)$/);
    if (direct && DATA[direct[1]]) {
      var dq = findQuestion(direct[1], parseInt(direct[2], 10));
      return dq ? index.filter(function (e) { return e.q === dq; }).map(function (e) {
        return { e: e, score: 1000, inTitle: true, numHit: true, sec: null };
      }) : [];
    }
    var t = parseQuery(query);
    if (!t.length) return [];
    if (t.length === 1 && /^\d+$/.test(t[0].text)) {
      var num = parseInt(t[0].text, 10);
      var byNum = index.filter(function (e) { return e.q.n === num; });
      if (byNum.length) return byNum.map(function (e) { return { e: e, score: 1000, inTitle: true, numHit: true, sec: null }; });
    }
    var order = {};
    index.forEach(function (e, i) { order[e.set + e.q.n] = i + (e.set === current.set ? 0 : 1000); });
    return index.map(function (e) { return scoreEntry(e, t); })
      .filter(Boolean)
      .sort(function (a, b) { return b.score - a.score || order[a.e.set + a.e.q.n] - order[b.e.set + b.e.q.n]; });
  }

  /* Zvýrazní výskyty hledaných výrazů v textu → HTML */
  function highlightNM(nm, t, from, to) {
    from = from || 0;
    to = to === undefined ? nm.chars.length : to;
    var marks = [];
    t.forEach(function (term) {
      findAll(nm.flat, term).forEach(function (r) {
        for (var k = r[0]; k < r[1]; k++) marks[nm.map[k]] = true;
      });
    });
    var html = "", open = false;
    for (var ci = from; ci < to; ci++) {
      if (marks[ci] && !open) { html += "<mark>"; open = true; }
      if (!marks[ci] && open) { html += "</mark>"; open = false; }
      html += MD.escapeHtml(nm.chars[ci]);
    }
    return html + (open ? "</mark>" : "");
  }
  function highlightText(text, t) { return highlightNM(normMap(text), t); }

  /* Úryvek z nejlepší sekce: okno, ve kterém je nejvíc různých hledaných výrazů */
  function snippet(sec, t) {
    var nm = sec.nm, all = [];
    t.forEach(function (term, ti) {
      findAll(nm.flat, term).forEach(function (r) { all.push({ ti: ti, pos: nm.map[r[0]] }); });
    });
    if (!all.length) return "";
    var bestPos = all[0].pos, bestCount = 0;
    all.forEach(function (a) {
      var seen = {};
      all.forEach(function (b) { if (b.pos >= a.pos - 10 && b.pos <= a.pos + 100) seen[b.ti] = true; });
      var c = Object.keys(seen).length;
      if (c > bestCount) { bestCount = c; bestPos = a.pos; }
    });
    var start = Math.max(0, bestPos - 40), end = Math.min(nm.chars.length, bestPos + 100);
    while (start > 0 && start > bestPos - 60 && nm.chars[start - 1] !== " ") start--;
    return (start > 0 ? "…" : "") + highlightNM(nm, t, start, end) + (end < nm.chars.length ? "…" : "");
  }

  /* ---------- DOM ---------- */
  var el = {
    html: document.documentElement,
    tabs: $("#set-tabs"),
    search: $("#search"),
    searchBox: $("#search-box"),
    slotTop: $("#search-slot-top"),
    slotSide: $("#search-slot-side"),
    sidebar: $("#sidebar"),
    list: $("#sidebar-list"),
    scrim: $("#scrim"),
    menuBtn: $("#menu-toggle"),
    searchBtn: $("#search-open"),
    themeBtn: $("#theme-toggle"),
    main: $("#content"),
    toc: $("#toc")
  };
  var narrow = window.matchMedia("(max-width: 1023px)");
  var current = { view: "home", set: store.get("set") || SET_ORDER[0], n: null };
  var spy = null;

  /* ---------- téma ---------- */
  function applyTheme(theme) {
    el.html.setAttribute("data-theme", theme);
    var dark = theme === "dark";
    el.themeBtn.setAttribute("aria-label", dark ? "Přepnout na světlý režim" : "Přepnout na tmavý režim");
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0b1120" : "#ffffff");
  }
  el.themeBtn.addEventListener("click", function () {
    var next = el.html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store.set("theme", next);
    applyTheme(next);
  });
  applyTheme(el.html.getAttribute("data-theme") || "light");

  /* ---------- mobilní menu ---------- */
  function setDrawer(open, focusSearch) {
    el.html.classList.toggle("drawer-open", open);
    el.menuBtn.setAttribute("aria-expanded", String(open));
    el.menuBtn.setAttribute("aria-label", open ? "Zavřít seznam otázek" : "Otevřít seznam otázek");
    if (open) {
      if (focusSearch) el.search.focus();
      else {
        var active = $('[aria-current="page"]', el.list) || $("a", el.list);
        if (active) active.focus({ preventScroll: false });
      }
    }
  }
  el.menuBtn.addEventListener("click", function () {
    var open = !el.html.classList.contains("drawer-open");
    setDrawer(open);
    if (!open) el.menuBtn.focus();
  });
  el.searchBtn.addEventListener("click", function () { setDrawer(true, true); });
  el.scrim.addEventListener("click", function () { setDrawer(false); el.menuBtn.focus(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && el.html.classList.contains("drawer-open") && narrow.matches) {
      setDrawer(false);
      el.menuBtn.focus();
    }
  });
  el.list.addEventListener("click", function (ev) {
    if (ev.target.closest("a") && narrow.matches) setDrawer(false);
  });

  /* Na mobilu je vyhledávací pole v postranním panelu, na desktopu v horní liště */
  function placeSearch() {
    var slot = narrow.matches ? el.slotSide : el.slotTop;
    if (el.searchBox.parentNode !== slot) slot.appendChild(el.searchBox);
    if (!narrow.matches) setDrawer(false);
  }
  if (narrow.addEventListener) narrow.addEventListener("change", placeSearch);
  else narrow.addListener(placeSearch);
  placeSearch();

  /* ---------- přepínač okruhů ---------- */
  function setHref(setId) {
    var last = parseInt(store.get("last:" + setId), 10);
    return "#/" + setId + "/" + (findQuestion(setId, last) ? last : DATA[setId].questions[0].n);
  }
  function renderTabs() {
    el.tabs.innerHTML = SET_ORDER.map(function (id) {
      var s = DATA[id];
      var on = id === current.set;
      return '<a href="' + setHref(id) + '"' + (on ? ' aria-current="true"' : "") + ">" +
        s.short + ' <span class="count">' + s.questions.length + "</span></a>";
    }).join("");
  }

  /* ---------- postranní panel ---------- */
  function questionLink(setId, q, extra) {
    var active = current.view === "question" && current.set === setId && current.n === q.n;
    var href = "#/" + setId + "/" + q.n + (extra && extra.section ? "/" + extra.section : "");
    return '<li><a href="' + href + '"' + (active ? ' aria-current="page"' : "") + ">" +
      '<span class="q-num">' + (extra && extra.num ? extra.num : q.n) + "</span>" +
      '<span class="q-text"><span class="q-title">' + (extra && extra.title ? extra.title : MD.escapeHtml(q.title)) + "</span>" +
      (extra && extra.where ? '<span class="q-where">' + extra.where + "</span>" : "") +
      (extra && extra.snippet ? '<span class="q-snippet">' + extra.snippet + "</span>" : "") +
      "</span></a></li>";
  }

  function renderSidebar() {
    var query = el.search.value.trim();
    if (!query) {
      var s = DATA[current.set];
      el.list.innerHTML =
        '<div class="list-head"><p class="list-title">' + s.short + " · " + s.questions.length + " otázek</p>" +
        '<p class="list-sub">' + MD.escapeHtml(s.description) + "</p></div>" +
        '<ol class="q-list">' + s.questions.map(function (q) { return questionLink(current.set, q); }).join("") + "</ol>";
    } else {
      var t = parseQuery(query);
      var hits = search(query);
      if (!hits.length) {
        el.list.innerHTML = '<div class="empty"><p class="empty-title">Nic nenalezeno</p>' +
          "<p>Pro „" + MD.escapeHtml(query) + "“ neodpovídá žádná otázka. Zkus jiný pojem, kratší slovo nebo číslo otázky.</p>" +
          '<button type="button" class="btn-link" id="clear-search">Zrušit hledání</button></div>';
        $("#clear-search").addEventListener("click", clearSearch);
      } else {
        el.list.innerHTML = '<div class="list-head"><p class="list-title" role="status">Nalezeno: ' + hits.length + " " +
          plural(hits.length, "otázka", "otázky", "otázek") + "</p>" +
          '<p class="list-sub">Seřazeno podle relevance</p></div>' +
          '<ol class="q-list">' + hits.map(function (h) {
            var showSec = !h.numHit && !h.inTitle && h.sec;
            var where = MD.escapeHtml(DATA[h.e.set].short) + " · " + (
              h.numHit ? "číslo otázky" :
              h.inTitle ? "v názvu otázky" :
              showSec && h.sec.title ? "v sekci „" + highlightText(h.sec.title, t) + "“" : "v textu otázky");
            return questionLink(h.e.set, h.e.q, {
              num: h.numHit ? "<mark>" + h.e.q.n + "</mark>" : null,
              title: h.numHit ? MD.escapeHtml(h.e.q.title) : highlightNM(h.e.title, t),
              where: where,
              section: showSec && h.sec.id ? h.sec.id : null,
              snippet: showSec ? snippet(h.sec, t) : ""
            });
          }).join("") + "</ol>";
      }
    }
    var active = $('[aria-current="page"]', el.list);
    if (active && !narrow.matches) {
      var sb = el.sidebar, top = active.getBoundingClientRect().top - sb.getBoundingClientRect().top + sb.scrollTop;
      sb.scrollTop = Math.max(0, top - sb.clientHeight / 3);
    }
  }
  function plural(n, one, few, many) { return n === 1 ? one : n >= 2 && n <= 4 ? few : many; }
  function clearSearch() {
    el.search.value = "";
    renderSidebar();
    if (current.view === "question") highlightProse();
    el.search.focus();
  }

  var searchTimer;
  el.search.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      renderSidebar();
      if (current.view === "question") highlightProse();
    }, 120);
  });
  el.search.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && el.search.value) { ev.stopPropagation(); clearSearch(); }
    if (ev.key === "Enter") {
      var first = $(".q-list a", el.list);
      if (first) { location.hash = first.getAttribute("href"); if (narrow.matches) setDrawer(false); }
    }
  });

  /* ---------- zvýraznění hledaných slov v textu otázky ---------- */
  function highlightProse() {
    var prose = $(".prose", el.main);
    if (!prose) return;
    prose.querySelectorAll("mark.hit").forEach(function (m) {
      m.replaceWith(document.createTextNode(m.textContent));
    });
    prose.normalize();
    var query = el.search.value;
    var t = parseQuery(query);
    if (!t.length || /^\s*((pss|spi)\s*-?\s*)?\d+\s*$/i.test(query)) return;
    var walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var h = highlightText(node.nodeValue, t);
      if (h.indexOf("<mark>") < 0) return;
      var span = document.createElement("span");
      span.innerHTML = h.replace(/<mark>/g, '<mark class="hit">');
      node.replaceWith.apply(node, Array.from(span.childNodes));
    });
  }

  /* ---------- obsah stránky ---------- */
  function pagerTarget(i) {
    if (i < 0 || i >= sequence.length) return { href: "#/", label: "Přehled", title: "Všechny otázky obou okruhů" };
    var e = sequence[i];
    return { href: "#/" + e.set + "/" + e.q.n, label: DATA[e.set].short + " " + e.q.n, title: e.q.title, set: e.set };
  }

  function renderQuestion(setId, q) {
    var set = DATA[setId];
    var i = seqIndex(setId, q.n);
    var prev = pagerTarget(i - 1), next = pagerTarget(i + 1);
    var pos = set.questions.indexOf(q) + 1, total = set.questions.length;
    var doc = MD.render(q.body);

    var prevLabel = prev.href === "#/" ? "Zpět na přehled" : prev.set !== setId ? "Předchozí okruh: " + DATA[prev.set].short : "Předchozí otázka";
    var nextLabel = next.href === "#/" ? "Zpět na přehled" : next.set !== setId ? "Další okruh: " + DATA[next.set].short : "Další otázka";
    var prevShort = prev.href === "#/" ? "Přehled" : prev.set !== setId ? DATA[prev.set].short : "Předchozí";
    var nextShort = next.href === "#/" ? "Přehled" : next.set !== setId ? DATA[next.set].short : "Další";

    var tocItems = doc.headings.filter(function (h) { return h.level <= 3; });
    var tocLinks = tocItems.map(function (h) {
      return '<li class="toc-l' + h.level + '"><a href="#/' + setId + "/" + q.n + "/" + h.id + '" data-target="' + h.id + '">' +
        MD.escapeHtml(h.text) + "</a></li>";
    }).join("");

    el.main.innerHTML =
      '<article class="doc">' +
        '<header class="doc-head">' +
          '<h1><span class="h1-num">' + q.n + ".</span> " + MD.escapeHtml(q.title) + "</h1>" +
          '<nav class="pager-top" aria-label="Předchozí a další otázka">' +
            '<a class="btn" href="' + prev.href + '" rel="prev">' + icon("left") + '<span class="l-long">' + prevLabel + '</span><span class="l-short" aria-hidden="true">' + prevShort + "</span></a>" +
            '<div class="progress"><span class="progress-text">' + set.short + " · Otázka <b>" + pos + "</b> / " + total + "</span>" +
              '<span class="progress-bar" role="progressbar" aria-label="Pozice v okruhu ' + set.short + '" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + pos + '">' +
              '<span style="width:' + (pos / total * 100).toFixed(1) + '%"></span></span></div>' +
            '<a class="btn" href="' + next.href + '" rel="next"><span class="l-long">' + nextLabel + '</span><span class="l-short" aria-hidden="true">' + nextShort + "</span>" + icon("right") + "</a>" +
          "</nav>" +
        "</header>" +
        (tocItems.length ? '<details class="toc-inline"><summary>' + icon("chevron") + '<span>Obsah otázky</span></summary><ul>' + tocLinks + "</ul></details>" : "") +
        (q.draft ? '<p class="draft">' + icon("info") + "<span>Zatím stručná osnova – plné zápisky budou doplněny.</span></p>" : "") +
        '<div class="prose">' + doc.html + "</div>" +
        '<nav class="pager-bottom" aria-label="Pokračovat">' +
          '<a class="pager-card prev" href="' + prev.href + '"><span class="pager-label">' + icon("left") + prevLabel + "</span>" +
            '<span class="pager-title">' + (prev.href === "#/" ? "" : prev.label + " · ") + MD.escapeHtml(prev.title) + "</span></a>" +
          '<a class="pager-card next" href="' + next.href + '"><span class="pager-label">' + nextLabel + icon("right") + "</span>" +
            '<span class="pager-title">' + (next.href === "#/" ? "" : next.label + " · ") + MD.escapeHtml(next.title) + "</span></a>" +
        "</nav>" +
      "</article>";

    el.toc.innerHTML = tocItems.length ? '<p class="toc-title">Na této stránce</p><ul>' + tocLinks + "</ul>" : "";
    document.title = q.n + ". " + q.title + " – " + set.short + " | Maturita IT";
    highlightProse();
    watchHeadings();
  }

  function renderHome() {
    var last = store.get("last");
    var lastParts = last ? last.split("/") : null;
    var lastQ = lastParts ? findQuestion(lastParts[0], parseInt(lastParts[1], 10)) : null;

    el.main.innerHTML =
      '<article class="doc home">' +
        "<h1>Maturitní otázky z IT</h1>" +
        '<p class="lead">SPŠ Ostrov · obor 18-20-M/01 Informační technologie · školní rok 2026/2027. ' +
          "Zápisky ke všem tématům profilové části: " + SET_ORDER.map(function (id) {
            return "<b>" + DATA[id].short + "</b> (" + DATA[id].questions.length + " témat)";
          }).join(" a ") + ".</p>" +
        (lastQ ? '<a class="continue" href="#/' + lastParts[0] + "/" + lastQ.n + '">' +
          '<span class="pager-label">' + icon("book") + "Pokračovat ve čtení</span>" +
          '<span class="pager-title">' + DATA[lastParts[0]].short + " " + lastQ.n + " · " + MD.escapeHtml(lastQ.title) + "</span></a>" : "") +
        '<div class="home-sets">' + SET_ORDER.map(function (id) {
          var s = DATA[id];
          return '<section class="home-set" aria-labelledby="set-' + id + '">' +
            '<h2 id="set-' + id + '">' + s.short + ' <span class="h2-sub">' + MD.escapeHtml(s.description) + "</span></h2>" +
            '<ol class="home-list">' + s.questions.map(function (q) {
              return '<li><a href="#/' + id + "/" + q.n + '"><span class="q-num">' + q.n + "</span><span>" + MD.escapeHtml(q.title) + "</span></a></li>";
            }).join("") + "</ol></section>";
        }).join("") + "</div>" +
        '<p class="disclaimer">Neoficiální studentské zápisky, nejde o materiál vydaný školou. ' +
          "Číslování a názvy témat odpovídají seznamům spso_it-pss_2027.pdf a spso_it-spi_2027.pdf. " +
          '<a href="#/zdroje">Zdroje obrázků</a></p>' +
      "</article>";
    el.toc.innerHTML = "";
    document.title = "Maturitní otázky z IT – SPŠ Ostrov 2026/2027";
  }

  /* Autoři a licence obrázků (data/zdroje.js) */
  function renderSources() {
    var list = window.MATURITA_IMAGES || [];
    var esc = MD.escapeHtml;
    function link(url, text) {
      return /^https?:\/\//.test(url || "") ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>" : esc(text);
    }
    el.main.innerHTML =
      '<article class="doc">' +
        "<h1>Zdroje obrázků</h1>" +
        '<div class="prose"><p>Obrázky v zápiscích pocházejí z Wikimedia Commons, několik schémat s českými popisky je nakresleno přímo pro tento web. Všechny jsou volně šiřitelné ' +
          "(volné dílo, CC0, CC BY, CC BY-SA nebo GFDL) a v tomto přehledu je u každého uveden autor a licence. " +
          "Obrázky pod licencí CC BY-SA a GFDL lze dál šířit jen pod stejnou licencí.</p>" +
        '<div class="table-wrap"><table class="sources"><thead><tr><th>Obrázek</th><th>Otázka</th><th>Autor</th><th>Licence</th></tr></thead><tbody>' +
        list.map(function (it) {
          var parts = it.used.split("/"), q = findQuestion(parts[0], parseInt(parts[1], 10));
          return "<tr>" +
            '<td><a href="' + esc(it.file) + '" target="_blank" rel="noopener"><img class="sources-thumb" src="' + esc(it.file) + '" alt="" loading="lazy"></a></td>' +
            '<td><a href="#/' + it.used + '">' + (DATA[parts[0]] ? DATA[parts[0]].short : "") + " " + parts[1] + "</a>" +
              (q ? "<br>" + esc(it.title) : "") + "</td>" +
            "<td>" + esc(it.author || "neuveden") + (it.source ? "<br>" + link(it.source, "Wikimedia Commons") : "") + "</td>" +
            "<td>" + link(it.licenseUrl, it.license) + "</td>" +
          "</tr>";
        }).join("") +
        "</tbody></table></div></div>" +
        '<p><a class="btn" href="#/">' + icon("left") + "<span>Zpět na přehled</span></a></p>" +
      "</article>";
    el.toc.innerHTML = "";
    document.title = "Zdroje obrázků | Maturita IT";
  }

  function renderNotFound() {
    el.main.innerHTML = '<article class="doc"><h1>Otázka nenalezena</h1>' +
      "<p>Tahle adresa neodpovídá žádné otázce. Vyber otázku v seznamu, nebo se vrať na přehled.</p>" +
      '<p><a class="btn" href="#/">' + icon("left") + "<span>Zpět na přehled</span></a></p></article>";
    el.toc.innerHTML = "";
    document.title = "Otázka nenalezena | Maturita IT";
  }

  /* ---------- sledování aktuální sekce v obsahu ---------- */
  function watchHeadings() {
    if (spy) { window.removeEventListener("scroll", spy); spy = null; }
    var heads = el.main.querySelectorAll(".prose h2, .prose h3");
    var links = el.toc.querySelectorAll("a");
    if (!heads.length || !links.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var line = 110; /* horní lišta + rezerva */
      var activeId = heads[0].id;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= line) activeId = heads[i].id; else break;
      }
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) activeId = heads[heads.length - 1].id;
      links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-target") === activeId); });
    }
    spy = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", spy, { passive: true });
    update();
  }

  /* Při aktivním hledání odskočí na první zvýrazněný výskyt (v dané sekci, pokud je zadaná) */
  function scrollToSection(id) {
    var target = id && document.getElementById(id);
    var hits = el.search.value.trim() ? el.main.querySelectorAll(".prose mark.hit") : [];
    for (var i = 0; i < hits.length; i++) {
      if (!target || (target.compareDocumentPosition(hits[i]) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        hits[i].scrollIntoView({ block: "center" });
        return true;
      }
    }
    if (!target) return false;
    target.scrollIntoView({ block: "start" });
    return true;
  }

  /* ---------- směrování ---------- */
  function parseHash() {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!parts.length) return { view: "home" };
    if (parts[0] === "zdroje") return { view: "sources" };
    var setId = parts[0].toLowerCase(), n = parseInt(parts[1], 10);
    if (!DATA[setId]) return { view: "notfound" };
    if (!parts[1]) return { view: "question", set: setId, n: DATA[setId].questions[0].n };
    var q = findQuestion(setId, n);
    return q ? { view: "question", set: setId, n: n, section: parts[2] ? decodeURIComponent(parts[2]) : null } : { view: "notfound", set: setId };
  }

  function route() {
    var r = parseHash();
    var sameQuestion = r.view === "question" && current.view === "question" && r.set === current.set && r.n === current.n;
    if (sameQuestion) { scrollToSection(r.section); return; }

    current = { view: r.view, set: r.set || current.set, n: r.n || null };
    store.set("set", current.set);

    if (r.view === "question") {
      renderQuestion(r.set, findQuestion(r.set, r.n));
      store.set("last", r.set + "/" + r.n);
      store.set("last:" + r.set, String(r.n));
    } else if (r.view === "home") {
      renderHome();
    } else if (r.view === "sources") {
      renderSources();
    } else {
      renderNotFound();
    }
    renderTabs();
    renderSidebar();

    if (!scrollToSection(r.section)) window.scrollTo(0, 0);
    el.main.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", route);
  route();
})();
