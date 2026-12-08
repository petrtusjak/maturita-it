/*
 * Malý převodník Markdownu → HTML pro zápisky.
 * Podporuje: ## a ### nadpisy, odstavce, odrážky (- / *), číslované seznamy (1.),
 * vnořené seznamy (odsazení 2 mezerami), **tučně**, *kurzívu*, `kód`, [odkaz](url),
 * tabulky (| a | b |), kódové bloky ~~~ (nebo ```), poznámky (> text), čáru (---)
 * obrázky na samostatném řádku: ![Popis](img/pss/01-nazev.svg)
 * a malé obrázky (značky) uvnitř textu nebo buňky tabulky stejným zápisem.
 */
(function () {
  "use strict";

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return text
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "sekce";
  }

  function inline(text) {
    return text.split(/(`[^`]+`)/).map(function (part) {
      if (part.length > 1 && part[0] === "`" && part[part.length - 1] === "`") {
        return "<code>" + escapeHtml(part.slice(1, -1)) + "</code>";
      }
      var t = escapeHtml(part);
      /* malý obrázek uvnitř řádku (např. značka v tabulce) – jen soubory ze složky img/ */
      t = t.replace(/!\[([^\]]*)\]\((img\/[\w.\/-]+)\)/g, function (_, alt, src) {
        return '<img class="inline-img" src="' + src + '" alt="' + alt + '" title="' + alt + '" loading="lazy" decoding="async">';
      });
      t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      t = t.replace(/(^|[^*\w])\*([^*\s](?:[^*]*?[^*\s])?)\*(?!\w)/g, "$1<em>$2</em>");
      t = t.replace(/\[([^\]]+)\]\(((?:https?:\/\/|#)[^)\s]+)\)/g, function (_, label, url) {
        var external = /^https?:/.test(url);
        return '<a href="' + url + '"' + (external ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a>";
      });
      return t;
    }).join("");
  }

  var LIST_RE = /^(\s*)([-*]|\d+[.)])\s+(.*)$/;
  var FENCE_RE = /^\s*(~~~|```)\s*([\w+-]*)\s*$/;
  var HEADING_RE = /^(#{2,4})\s+(.*)$/;
  /* Jen lokální obrázky ze složky img/ */
  var IMAGE_RE = /^\s*!\[([^\]]*)\]\((img\/[\w.\/-]+)\)\s*$/;

  function isTableSep(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
  }
  function splitRow(line) {
    var s = line.trim();
    if (s[0] === "|") s = s.slice(1);
    if (s[s.length - 1] === "|") s = s.slice(0, -1);
    return s.split("|").map(function (c) { return c.trim(); });
  }

  function renderList(items) {
    var i = 0;
    function rec(base) {
      var ordered = items[i].ordered;
      var start = ordered && items[i].num !== 1 ? ' start="' + items[i].num + '"' : "";
      var html = ordered ? "<ol" + start + ">" : "<ul>";
      while (i < items.length && items[i].indent >= base) {
        if (items[i].indent === base && items[i].ordered !== ordered) break;
        if (items[i].indent > base) {
          html = html.replace(/<\/li>$/, "") + rec(items[i].indent) + "</li>";
          continue;
        }
        var it = items[i++];
        var li = "<li>" + inline(it.text);
        if (i < items.length && items[i].indent > base) li += rec(items[i].indent);
        html += li + "</li>";
      }
      return html + (ordered ? "</ol>" : "</ul>");
    }
    var out = "";
    while (i < items.length) out += rec(items[i].indent);
    return out;
  }

  /* Vrací { html, headings: [{ level, text, id }] } */
  function render(src) {
    var lines = String(src || "").replace(/\r\n?/g, "\n").split("\n");
    var out = [];
    var headings = [];
    var used = {};
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];

      if (!line.trim()) { i++; continue; }

      var fence = line.match(FENCE_RE);
      if (fence) {
        var marker = fence[1], lang = fence[2], code = [];
        i++;
        while (i < lines.length && lines[i].trim() !== marker) code.push(lines[i++]);
        i++;
        out.push('<div class="code-block">' +
          (lang ? '<div class="code-lang">' + escapeHtml(lang) + "</div>" : "") +
          "<pre><code>" + escapeHtml(code.join("\n")) + "</code></pre></div>");
        continue;
      }

      var h = line.match(HEADING_RE);
      if (h) {
        var level = h[1].length, text = h[2].trim();
        var id = slugify(text), base = id, k = 2;
        while (used[id]) id = base + "-" + k++;
        used[id] = true;
        headings.push({ level: level, text: text.replace(/\*\*|`/g, ""), id: id });
        out.push("<h" + level + ' id="' + id + '">' + inline(text) + "</h" + level + ">");
        i++;
        continue;
      }

      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { out.push("<hr>"); i++; continue; }

      var img = line.match(IMAGE_RE);
      if (img) {
        var alt = escapeHtml(img[1]), src = escapeHtml(img[2]);
        i++;
        /* vysvětlení k obrázku: řádek „: text“ hned pod obrázkem */
        var note = "";
        if (i < lines.length && /^:\s+\S/.test(lines[i])) note = lines[i++].replace(/^:\s+/, "");
        out.push('<figure class="figure"><a href="' + src + '" target="_blank" rel="noopener">' +
          '<img src="' + src + '" alt="' + alt + '" loading="lazy" decoding="async"></a>' +
          (alt ? "<figcaption>" + alt + "</figcaption>" : "") +
          (note ? '<div class="figure-note"><strong>Co je na obrázku:</strong> ' + inline(note) + "</div>" : "") +
          "</figure>");
        continue;
      }

      if (line.trim()[0] === "|" && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        var head = splitRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim()[0] === "|") rows.push(splitRow(lines[i++]));
        out.push('<div class="table-wrap"><table><thead><tr>' +
          head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") +
          "</tr></thead><tbody>" +
          rows.map(function (r) {
            return "<tr>" + head.map(function (_, ci) { return "<td>" + inline(r[ci] || "") + "</td>"; }).join("") + "</tr>";
          }).join("") +
          "</tbody></table></div>");
        continue;
      }

      if (/^\s*>/.test(line)) {
        var quote = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) quote.push(lines[i++].replace(/^\s*>\s?/, ""));
        out.push('<div class="note">' + render(quote.join("\n")).html + "</div>");
        continue;
      }

      if (LIST_RE.test(line)) {
        var items = [];
        while (i < lines.length) {
          var m = lines[i].match(LIST_RE);
          if (m) {
            items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), num: parseInt(m[2], 10) || 1, text: m[3] });
            i++;
          } else if (lines[i].trim() && /^\s+/.test(lines[i]) && items.length) {
            items[items.length - 1].text += " " + lines[i].trim();
            i++;
          } else break;
        }
        out.push(renderList(items));
        continue;
      }

      var para = [];
      while (i < lines.length && lines[i].trim() && !FENCE_RE.test(lines[i]) && !HEADING_RE.test(lines[i]) &&
             !LIST_RE.test(lines[i]) && !IMAGE_RE.test(lines[i]) && !/^\s*>/.test(lines[i]) && lines[i].trim()[0] !== "|") {
        para.push(lines[i++].trim());
      }
      if (para.length) out.push("<p>" + inline(para.join(" ")) + "</p>");
      else i++;
    }

    return { html: out.join("\n"), headings: headings };
  }

  /* Prostý text pro vyhledávání */
  function plain(src) {
    return String(src || "").replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*`|>~]+/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
  }

  window.Markdown = { render: render, plain: plain, slugify: slugify, escapeHtml: escapeHtml };
})();
