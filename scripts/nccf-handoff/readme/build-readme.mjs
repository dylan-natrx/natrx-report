// Builds README.html from README.md, then proves the visible words match.
// Usage: node build-readme.mjs          (writes README.html, runs the check)
//        node build-readme.mjs --check  (checks the README.html already on disk)
// No dependencies. It understands only the Markdown this README uses.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const mdPath = join(dir, 'README.md');
const htmlPath = join(dir, 'README.html');
const md = readFileSync(mdPath, 'utf8');

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Inline text: `code`, **bold**, bare web addresses and emails.
function inline(s) {
  return s.split(/(\*\*.+?\*\*)/).map(part => {
    const bold = part.startsWith('**') && part.endsWith('**') && part.length > 4;
    const html = plain(bold ? part.slice(2, -2) : part);
    return bold ? `<strong>${html}</strong>` : html;
  }).join('');
}
function plain(s) {
  return s.split(/(`[^`]+`)/).map(part => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return `<code${part.length <= 30 ? ' class="s"' : ''}>${esc(part.slice(1, -1))}</code>`;
    return esc(part)
      .replace(/\bhttps?:\/\/[^\s<)]*[^\s<).,]/g, m => `<a href="${m}">${m}</a>`)
      .replace(/\b[\w.]+@[\w.]+\.[a-z]{2,}\b/g, m => `<a href="mailto:${m}">${m}</a>`);
  }).join('');
}

const cells = line => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

function blocks(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = line.match(/^(#{1,3}) (.*)$/))) {
      out.push({ t: 'h', level: m[1].length, text: m[2] }); i++; continue;
    }
    if (line.startsWith('```')) {
      const code = []; i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++; out.push({ t: 'code', code: code.join('\n') }); continue;
    }
    if (line.startsWith('>')) {
      const inner = [];
      while (i < lines.length && lines[i].startsWith('>')) inner.push(lines[i++].replace(/^> ?/, ''));
      out.push({ t: 'box', children: blocks(inner) }); continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(cells(lines[i++]));
      out.push({ t: 'table', head: rows[0], rows: rows.slice(2) }); continue;
    }
    if (/^(\d+\.|-) /.test(line)) {
      const ordered = /^\d/.test(line);
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const im = l.match(/^(?:\d+\.|-) (.*)$/);
        if (im) { items.push({ text: im[1], extra: [] }); i++; }
        else if (/^ {3}\S/.test(l) && items.length) { items[items.length - 1].extra.push(l.slice(3)); i++; }
        else if (!l.trim() && i + 1 < lines.length && (/^ {3}\S/.test(lines[i + 1]) || (ordered ? /^\d+\. / : /^- /).test(lines[i + 1]))) { items[items.length - 1].extra.push(''); i++; }
        else break;
      }
      out.push({ t: 'list', ordered, items: items.map(it => ({ text: it.text, children: blocks(it.extra) })) });
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |```|>|\||\d+\. |- )/.test(lines[i])) para.push(lines[i++]);
    out.push({ t: 'p', text: para.join(' ') });
  }
  return out;
}

function render(bs) {
  return bs.map(b => {
    if (b.t === 'h') return `<h${b.level}>${inline(b.text)}</h${b.level}>`;
    if (b.t === 'p') return `<p>${inline(b.text)}</p>`;
    if (b.t === 'code') return `<pre><code>${esc(b.code)}</code></pre>`;
    if (b.t === 'box') return `<div class="start">\n${render(b.children)}\n</div>`;
    if (b.t === 'table') return `<div class="tw"><table>\n<thead><tr>${b.head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead>\n<tbody>\n${b.rows.map(r => `<tr>${r.map((c, k) => `<td data-label="${esc(b.head[k].replace(/`/g, ''))}">${inline(c)}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table></div>`;
    if (b.t === 'list') {
      const tag = b.ordered ? 'ol' : 'ul';
      return `<${tag}>\n${b.items.map(it => `<li>${inline(it.text)}${it.children.length ? '\n' + render(it.children) + '\n' : ''}</li>`).join('\n')}\n</${tag}>`;
    }
    return '';
  }).join('\n');
}

// Group the document into sections so step 2 and Optional can be styled and paged.
function page(bs) {
  const title = bs.find(b => b.t === 'h' && b.level === 1);
  const parts = []; let cur = { cls: 'intro', bs: [] };
  for (const b of bs) {
    if (b.t === 'h' && b.level === 2) {
      parts.push(cur);
      const n = (b.text.match(/^(\d+)\./) || [])[1];
      cur = { cls: n ? `step step-${n}` : 'optional', bs: [] };
    }
    cur.bs.push(b);
  }
  parts.push(cur);
  const body = parts.map(p => `<section class="${p.cls}">\n${render(p.bs)}\n</section>`).join('\n\n');
  return TEMPLATE.replace('{{TITLE}}', esc(title ? title.text : 'README')).replace('{{BODY}}', () => body);
}

const TEMPLATE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{TITLE}}</title>
<style>
:root{--ink:#1b2230;--soft:#586174;--line:#d9dde5;--wash:#f4f5f8;--mark:#b4380f;--mark-wash:#fff5ee;--page:#fff}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--wash);color:var(--ink);font:18px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;overflow-wrap:break-word}
main{max-width:800px;margin:0 auto;padding:56px 48px 80px;background:var(--page);min-height:100vh}
h1{font-size:34px;line-height:1.15;letter-spacing:-.01em;margin:0 0 24px}
h2{font-size:24px;line-height:1.25;margin:0 0 14px}
h3{font-size:19px;line-height:1.3;margin:30px 0 10px}
section.step,section.optional{margin-top:44px;padding-top:26px;border-top:1px solid var(--line)}
p{margin:0 0 14px}
ol,ul{margin:0 0 14px;padding-left:26px}
li{margin:0 0 8px;padding-left:4px}
ol>li::marker{font-weight:700}
a{color:inherit;text-underline-offset:2px}
code{font:.86em/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;background:var(--wash);border:1px solid var(--line);border-radius:4px;padding:1px 5px;overflow-wrap:anywhere}
code.s{white-space:nowrap}
pre{margin:10px 0 14px;padding:14px 16px;background:var(--wash);border:1px solid var(--line);border-left:4px solid var(--ink);border-radius:4px;overflow-x:auto;-webkit-user-select:all;user-select:all}
pre code{display:block;background:none;border:0;padding:0;font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.tw{overflow-x:auto;margin:0 0 16px}
td:first-child code{white-space:nowrap}
table{border-collapse:collapse;width:100%;font-size:16px;line-height:1.45}
th,td{text-align:left;vertical-align:top;padding:9px 14px 9px 0;border-bottom:1px solid var(--line)}
th{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--soft);border-bottom:2px solid var(--ink)}
td:last-child,th:last-child{padding-right:0}
.start{border:2px solid var(--ink);border-radius:6px;padding:22px 26px 14px;margin:0 0 24px}
.start p{font-size:13px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px}
.start ul{list-style:none;padding:0;margin:0}
.start li{padding:9px 0;margin:0;border-top:1px solid var(--line)}
section.step-2{border:3px solid var(--mark);border-radius:6px;background:var(--mark-wash);padding:26px 28px 14px}
section.step-2 h2{color:var(--mark)}
section.step-2 code,section.step-2 pre{background:#fff}
section.optional>h2{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--soft);margin-bottom:0}
section.optional>h2+h3{margin-top:14px}
@media (max-width:640px){
  body{font-size:17px}
  main{padding:32px 20px 56px}
  h1{font-size:28px}
  h2{font-size:22px}
  .start{padding:18px 18px 10px}
  section.step-2{padding:20px 16px 8px}
  table{font-size:16px}
  thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  tr{display:block;padding:10px 0;border-bottom:1px solid var(--line)}
  tbody tr:first-child{border-top:2px solid var(--ink)}
  td{display:block;padding:2px 0;border:0}
  td:first-child{font-weight:600}
  td:not(:first-child)::before{content:attr(data-label) ": ";font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}
  pre code{font-size:12.5px;white-space:pre;overflow-wrap:normal}
}
@page{size:Letter;margin:.5in}
@media print{
  body{background:#fff;font-size:9.5pt;line-height:1.2}
  main{max-width:none;min-height:0;padding:0}
  h1{font-size:14.5pt;margin-bottom:4pt}
  h2{font-size:11pt;margin-bottom:2pt;break-after:avoid}
  h3{font-size:10pt;margin:2pt 0 1pt;break-after:avoid}
  section.step,section.optional{margin-top:3pt;padding-top:3pt}
  p{margin-bottom:2pt}
  ol,ul{margin-bottom:2pt;padding-left:15pt}
  li{margin-bottom:.5pt;padding-left:1pt}
  code{font-size:8.6pt;padding:0 1.5pt;border:0;background:#eef0f4}
  pre{margin:1pt 0 2pt;padding:1.5pt 6pt;border-left-width:2pt;overflow:visible}
  pre code{font-size:8.5pt;line-height:1.25;white-space:pre-wrap;overflow-wrap:anywhere;background:none}
  .tw{margin-bottom:2.5pt;overflow:visible}
  table{font-size:9.5pt;line-height:1.2}
  thead{position:static;width:auto;height:auto;clip-path:none}
  tr{display:table-row}
  td{display:table-cell;font-weight:400!important}
  td::before{content:none!important}
  th,td{padding:.8pt 8pt .8pt 0}
  th{font-size:7pt;border-bottom-width:1pt}
  .start{border-width:1.2pt;padding:3.5pt 9pt 1.5pt;margin-bottom:4pt}
  .start p{font-size:7.5pt;margin-bottom:1pt}
  .start li{padding:1pt 0}
  section.step-2{border-width:1.6pt;padding:4pt 9pt 1pt;margin-top:4pt}
  /* The two opening notes run on as one paragraph. */
  section.intro>p:nth-of-type(n+2){display:inline}
  section.intro>p:nth-of-type(1){margin-bottom:2.5pt}
  .start p{float:left;width:52pt;margin:2pt 0 0}
  .start ul{margin-left:56pt}
  .start li:first-child{border-top:0}
  section.step-1 thead{display:none}
  section.optional>h2+h3{margin-top:2pt}
  section.intro{margin-bottom:2pt}
  /* Step 1: the table and its note sit side by side. */
  section.step-1{display:flow-root}
  section.step-1 .tw{float:left;width:52%;margin-bottom:0}
  section.step-1 td:first-child{white-space:nowrap}
  section.step-1 p{margin-left:55%}
  section.step-2 code.s,section.step code.s{white-space:nowrap}
  /* Step 8 sits beside steps 9 and 10. */
  section.step-8{float:left;width:47%}
  section.step-9,section.step-10{margin-left:51%}
  /* Optional: the color example's lines sit beside its note. */
  section.optional>p:nth-of-type(2){float:left;width:66%}
  section.optional>pre:nth-of-type(2){margin-left:69%}
  section.optional>p:nth-of-type(3){clear:both}
  section.optional{clear:both}
  /* Page one ends with step 4: the three things that must be done. */
  section.step-5{break-before:page;border-top:0;margin-top:0;padding-top:0}
  pre,table,li,.start,h2+*,h3+*{break-inside:avoid}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
</style>
</head>
<body>
<main>
{{BODY}}
</main>
</body>
</html>
`;

// The check. Both sides are reduced to a plain list of words, by separate routes:
// the Markdown by stripping its markup, the HTML by stripping its tags.
function wordsFromMarkdown(src) {
  return src.split('\n')
    .filter(l => !/^\s*```/.test(l) && !/^\|[\s|:-]+\|$/.test(l.trim()))
    .map(l => l.replace(/^(> ?)+/, '').replace(/^\s*(#{1,3}|\d+\.|-) /, '').replace(/\|/g, ' ').replace(/\*\*/g, '').replace(/`/g, ''))
    .join(' ').split(/\s+/).filter(Boolean);
}
function wordsFromHtml(src) {
  const body = src.slice(src.indexOf('<main>') + 6, src.indexOf('</main>'));
  return body.replace(/<\/?(a|code|strong)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .split(/\s+/).filter(Boolean);
}
function check(html) {
  const a = wordsFromMarkdown(md), b = wordsFromHtml(html);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) {
      console.error(`MISMATCH at word ${i + 1}: README.md has "${a[i]}", README.html has "${b[i]}"`);
      console.error('  md:   ' + a.slice(Math.max(0, i - 5), i + 6).join(' '));
      console.error('  html: ' + b.slice(Math.max(0, i - 5), i + 6).join(' '));
      process.exit(1);
    }
  }
  if (/<script|<link|@import|url\(/i.test(html.replace(/<pre>[\s\S]*?<\/pre>/g, ''))) { console.error('README.html must stay self-contained'); process.exit(1); }
  console.log(`OK: README.md and README.html carry the same ${a.length} words, in the same order.`);
}

if (process.argv.includes('--check')) {
  check(readFileSync(htmlPath, 'utf8'));
} else {
  const html = page(blocks(md.split('\n')));
  writeFileSync(htmlPath, html);
  check(html);
}
