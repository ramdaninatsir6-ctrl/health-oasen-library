import React from 'react';
import { ExternalLink, Search } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

const LATEX_SYMBOLS: [RegExp, string][] = [
  [/\\rightleftharpoons\b/g, '⇌'],
  [/\\leftrightarrow\b/g, '↔'],
  [/\\Leftrightarrow\b/g, '⇔'],
  [/\\Rightarrow\b/g, '⇒'],
  [/\\rightarrow\b/g, '→'],
  [/\\leftarrow\b/g, '←'],
  [/\\to\b/g, '→'],
  [/\\uparrow\b/g, '↑'],
  [/\\downarrow\b/g, '↓'],
  [/\\geq\b|\\ge\b/g, '≥'],
  [/\\leq\b|\\le\b/g, '≤'],
  [/\\neq\b|\\ne\b/g, '≠'],
  [/\\approx\b/g, '≈'],
  [/\\equiv\b/g, '≡'],
  [/\\sim\b/g, '~'],
  [/\\pm\b/g, '±'],
  [/\\mp\b/g, '∓'],
  [/\\times\b/g, '×'],
  [/\\cdot\b/g, '·'],
  [/\\div\b/g, '÷'],
  [/\\infty\b/g, '∞'],
  [/\\degree\b|\\circ\b/g, '°'],
  [/\\alpha\b/g, 'α'],
  [/\\beta\b/g, 'β'],
  [/\\gamma\b/g, 'γ'],
  [/\\delta\b/g, 'δ'],
  [/\\Delta\b/g, 'Δ'],
  [/\\epsilon\b|\\varepsilon\b/g, 'ε'],
  [/\\theta\b/g, 'θ'],
  [/\\lambda\b/g, 'λ'],
  [/\\mu\b/g, 'µ'],
  [/\\pi\b/g, 'π'],
  [/\\sigma\b/g, 'σ'],
  [/\\Sigma\b/g, 'Σ'],
  [/\\omega\b/g, 'ω'],
  [/\\Omega\b/g, 'Ω'],
  [/\\left\s*/g, ''],
  [/\\right\s*/g, ''],
  [/\\,/g, ' '],
  [/\\;/g, ' '],
  [/\\:/g, ' '],
  [/\\!/g, ''],
  [/\\%/g, '%'],
];

function expandMhchem(expr: string): string {
  let out = expr
    .replace(/<=>/g, '⇌')
    .replace(/->/g, '→')
    .replace(/<-/g, '←');
  // Ion seperti Ca^2+ atau Fe^{3+} atau O2^- atau Na+ / Cl-
  out = out.replace(/([A-Za-z0-9)\]])\^(\d*[+-])/g, '$1^{$2}');
  out = out.replace(/([A-Za-z)\]])(\d+)([+-])(?![A-Za-z0-9])/g, '$1^{$2$3}');
  out = out.replace(/([A-Za-z)\]])([+-])(?=\s|$|[),.;:])/g, '$1^{$2}');
  // Angka stoikiometri setelah huruf/kurung tutup: CO2 -> CO_{2}, H2O -> H_{2}O
  out = out.replace(/([A-Za-z)\]])(\d+)/g, '$1_{$2}');
  return out;
}

function normalizeLatexToScripted(raw: string): string {
  let s = raw.trim();

  // Ekspansi \ce{...}
  s = s.replace(/\\ce\{([^{}]*)\}/g, (_, inner: string) => expandMhchem(inner));

  // Unwrap wrapper teks/font LaTeX (beberapa pass untuk nested ringan)
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(
      /\\(?:text|mathrm|mathbf|mathit|mathsf|mathtt|operatorname|rm|bf)\{([^{}]*)\}/g,
      '$1'
    );
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  }

  // Tangani ^{\circ} sebelum simbol umum
  s = s.replace(/\^\{\\circ\}|\^\\circ/g, '°');

  for (const [pattern, replacement] of LATEX_SYMBOLS) {
    s = s.replace(pattern, replacement);
  }

  // Hapus spasi ganda
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function renderScriptedNodes(expr: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /(_\{([^{}]+)\}|_([A-Za-z0-9α-ωΑ-Ω+-])|\^\{([^{}]+)\}|\^([A-Za-z0-9α-ωΑ-Ω+-]))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = regex.exec(expr)) !== null) {
    if (m.index > last) {
      nodes.push(expr.slice(last, m.index).replace(/[{}]/g, '').replace(/\\([A-Za-z]+)/g, '$1').replace(/\\/g, ''));
    }
    const subVal = m[2] ?? m[3];
    const supVal = m[4] ?? m[5];
    if (subVal !== undefined) {
      nodes.push(
        <sub key={`${keyPrefix}-sub-${idx++}`} className="text-[0.73em] leading-none font-normal">
          {subVal.replace(/[{}]/g, '')}
        </sub>
      );
    } else if (supVal !== undefined) {
      nodes.push(
        <sup key={`${keyPrefix}-sup-${idx++}`} className="text-[0.73em] leading-none font-normal">
          {supVal.replace(/[{}]/g, '')}
        </sup>
      );
    }
    last = regex.lastIndex;
  }

  if (last < expr.length) {
    nodes.push(
      expr
        .slice(last)
        .replace(/[{}]/g, '')
        .replace(/\\([A-Za-z]+)/g, '$1')
        .replace(/\\/g, '')
    );
  }

  return nodes;
}

function renderMathExpression(raw: string, keyPrefix: string): React.ReactNode {
  const normalized = normalizeLatexToScripted(raw);
  return (
    <span key={keyPrefix} className="font-medium tracking-[0.005em] text-[#0c3f38]">
      {renderScriptedNodes(normalized, keyPrefix)}
    </span>
  );
}

/**
 * Membersihkan teks polos leaf dari sisa tanda bintang/dolar mentah yang tidak berpasangan
 * dan merender subskrip/superskrip kimia umum yang mungkin ditulis tanpa tanda dolar (mis. O_2, H_2O, Ca^2+).
 */
function renderCleanPlainText(raw: string, keyPrefix: string): React.ReactNode {
  let text = raw
    // Escape literal \$ -> $
    .replace(/\\\$/g, '$')
    // Hapus tanda dolar yatim di dekat huruf/simbol (pertahankan mata uang seperti $50)
    .replace(/\$(?=[A-Za-z\\(])/g, '')
    .replace(/(?<=[A-Za-z0-9)\]}])\$/g, '')
    // Hapus tanda bintang mentah yang menggantung/tidak berpasangan
    .replace(/\*{2,}/g, '')
    .replace(/(^|[\s([{"'“‘])\*+(?=\S)/g, '$1')
    .replace(/(?<=\S)\*+(?=$|[\s.,;:!?)\]}"'”’])/g, '')
    .replace(/\s+\*\s+/g, ' ');

  // Cek apakah ada notasi kimia polos seperti O_2, CO_2, H_2O, HbA_1c, Ca^{2+}, Na^+, m^2, kg/m^2
  const chemPattern =
    /\b([A-Z][a-z]?(?:[A-Z][a-z]?)?|HbA|PGF|m|cm|mm)(_\{?[0-9A-Za-zα-ω+-]{1,4}\}?|\^\{?[0-9+-]{1,3}\}?)+/g;

  if (!chemPattern.test(text)) {
    return text;
  }

  chemPattern.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = chemPattern.exec(text)) !== null) {
    if (m.index > last) {
      parts.push(text.slice(last, m.index));
    }
    parts.push(
      <React.Fragment key={`${keyPrefix}-ch-${idx++}`}>
        {renderScriptedNodes(m[0], `${keyPrefix}-ch-${idx}`)}
      </React.Fragment>
    );
    last = chemPattern.lastIndex;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return parts;
}

function renderLinkNode(label: string, rawUrl: string, key: string): React.ReactNode {
  const safeUrl = rawUrl.trim().replace(/\s+/g, '+');
  const isPubMed = /pubmed\.ncbi\.nlm\.nih\.gov/i.test(safeUrl) || /pubmed/i.test(label);
  const isScholar = /scholar\.google\.com/i.test(safeUrl) || /google scholar/i.test(label);

  if (isPubMed || isScholar) {
    return (
      <a
        key={key}
        href={safeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1 mx-0.5 my-0.5 px-2 py-0.5 rounded-lg text-[11.5px] font-semibold border transition align-baseline no-underline ${
          isPubMed
            ? 'bg-teal-50 hover:bg-teal-100 text-teal-900 border-teal-700/25'
            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-700/25'
        }`}
      >
        <Search className="w-3 h-3 shrink-0" />
        <span>{label}</span>
        <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-70" />
      </a>
    );
  }

  return (
    <a
      key={key}
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-teal-700 underline decoration-teal-400/70 underline-offset-2 hover:text-teal-900 font-medium inline-flex items-center gap-0.5"
    >
      <span>{label}</span>
      <ExternalLink className="w-3 h-3 inline shrink-0 opacity-75" />
    </a>
  );
}

// Parser inline rekursif: mendukung **bold dengan *italic* dan $O_2$**, (*retract*), link, kode inline, LaTeX $...$ dan \(...\)
function renderInline(text: string, depth = 0, keyPrefix = 'in'): React.ReactNode[] {
  if (depth > 4) {
    return [renderCleanPlainText(text, keyPrefix)];
  }

  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\[([^\]]+)\]\((https?:\/\/[^)\n]+)\)|`([^`\n]+)`|\$\$([^$]+)\$\$|\$(?!\s)([^$\n]+?)(?<!\s)\$|\\\(([^)]+?)\\\)|\\\[([^\]]+?)\\\]|\*\*\*([^*\n]+?)\*\*\*|\*\*((?:(?!\*\*).)+?)\*\*|(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)|(?<![A-Za-z0-9])_(?!\s)([^_\n]+?)(?<!\s)_(?![A-Za-z0-9])|~~([^~\n]+?)~~)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
          {renderCleanPlainText(text.slice(lastIndex, match.index), `${keyPrefix}-t-${idx}`)}
        </React.Fragment>
      );
    }

    const [
      ,
      ,
      linkLabel,
      linkUrl,
      codeInner,
      blockMathInner,
      inlineMathInner,
      parenMathInner,
      bracketMathInner,
      boldItalicInner,
      boldInner,
      italicInner,
      underscoreItalicInner,
      strikeInner,
    ] = match;

    const k = `${keyPrefix}-${idx++}`;

    if (linkLabel !== undefined && linkUrl !== undefined) {
      nodes.push(renderLinkNode(linkLabel, linkUrl, k));
    } else if (codeInner !== undefined) {
      nodes.push(
        <code
          key={k}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-teal-900/8 text-teal-900 font-mono text-[0.84em]"
        >
          {codeInner}
        </code>
      );
    } else if (
      blockMathInner !== undefined ||
      inlineMathInner !== undefined ||
      parenMathInner !== undefined ||
      bracketMathInner !== undefined
    ) {
      const expr = blockMathInner ?? inlineMathInner ?? parenMathInner ?? bracketMathInner;
      // Hindari salah deteksi dua nominal mata uang dalam satu kalimat (mis. "$10 hingga $20")
      if (
        inlineMathInner !== undefined &&
        /^\d[\d.,]*\s+(?:hingga|sampai|to|dan|and|-|–)\s*$/i.test(inlineMathInner)
      ) {
        nodes.push(`$${inlineMathInner}$`);
      } else {
        nodes.push(renderMathExpression(expr, k));
      }
    } else if (boldItalicInner !== undefined) {
      nodes.push(
        <strong key={k} className="font-semibold italic text-[#0b3d36]">
          {renderInline(boldItalicInner, depth + 1, k)}
        </strong>
      );
    } else if (boldInner !== undefined) {
      nodes.push(
        <strong key={k} className="font-semibold text-[#0b3d36]">
          {renderInline(boldInner, depth + 1, k)}
        </strong>
      );
    } else if (italicInner !== undefined || underscoreItalicInner !== undefined) {
      const inner = italicInner ?? underscoreItalicInner;
      nodes.push(
        <em key={k} className="italic text-[#154c43]">
          {renderInline(inner, depth + 1, k)}
        </em>
      );
    } else if (strikeInner !== undefined) {
      nodes.push(
        <del key={k} className="line-through opacity-75">
          {renderInline(strikeInner, depth + 1, k)}
        </del>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-tail-${idx}`}>
        {renderCleanPlainText(text.slice(lastIndex), `${keyPrefix}-tail-${idx}`)}
      </React.Fragment>
    );
  }

  return nodes;
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').every((cell) => /^:?-{2,}:?$/.test(cell.trim()));
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let keyCounter = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i++;
      continue;
    }

    // Fenced code block ```...```
    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push(
        <pre
          key={keyCounter++}
          className="my-2.5 p-3 rounded-xl bg-[#0b3831] text-emerald-50 font-mono text-[12px] leading-relaxed overflow-x-auto oasen-scroll"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Block math $$...$$ (multi-baris atau satu baris)
    if (line.startsWith('$$')) {
      let mathText = '';
      if (line.endsWith('$$') && line.length > 4) {
        mathText = line.slice(2, -2);
        i++;
      } else {
        const mathLines: string[] = [line.slice(2)];
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          mathLines.push(lines[i].trim().slice(0, -2));
          i++;
        }
        mathText = mathLines.join(' ');
      }
      const k = `bm-${keyCounter++}`;
      blocks.push(
        <div
          key={k}
          className="my-2.5 px-4 py-2.5 rounded-xl bg-teal-50/85 border border-teal-800/12 text-center text-[14px]"
        >
          {renderMathExpression(mathText, k)}
        </div>
      );
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      blocks.push(<hr key={keyCounter++} className="my-2.5 border-teal-800/12" />);
      i++;
      continue;
    }

    // Headings (# - ######)
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cls =
        level <= 2
          ? 'text-[15.5px] font-bold text-[#0b433b] mt-3.5 mb-1.5'
          : 'text-[14px] font-bold text-[#0f5248] mt-2.5 mb-1';
      blocks.push(
        <h4 key={keyCounter++} className={cls}>
          {renderInline(headingMatch[2], 0, `h-${keyCounter}`)}
        </h4>
      );
      i++;
      continue;
    }

    // Blockquote (> ...)
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={keyCounter++}
          className="my-2 pl-3.5 py-1.5 border-l-3 border-teal-600/60 bg-teal-50/55 rounded-r-xl text-[13.5px] italic text-[#1a4d44]"
        >
          {renderInline(quoteLines.join(' '), 0, `bq-${keyCounter}`)}
        </blockquote>
      );
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && !lines[i].trim().startsWith('```')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const k = keyCounter++;
      blocks.push(
        <div key={k} className="my-2.5 overflow-x-auto rounded-xl border border-teal-800/14">
          <table className="w-full text-left text-[12.5px] border-collapse">
            <thead>
              <tr className="bg-teal-700/10 text-[#0b423a]">
                {headers.map((h, hi) => (
                  <th key={hi} className="px-3 py-2 font-bold border-b border-teal-800/12">
                    {renderInline(h, 0, `th-${k}-${hi}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} className="odd:bg-white even:bg-teal-50/35">
                  {headers.map((_, ci) => (
                    <td
                      key={ci}
                      className="px-3 py-2 border-b last:border-b-0 border-teal-800/8 text-[#154139] align-top"
                    >
                      {renderInline(r[ci] ?? '', 0, `td-${k}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list (mendukung indentasi bersarang)
    if (/^[-*+•]\s+/.test(line)) {
      const items: { text: string; indent: number }[] = [];
      while (i < lines.length && /^\s*[-*+•]\s+/.test(lines[i])) {
        const leadingSpaces = lines[i].match(/^(\s*)/)?.[1].replace(/\t/g, '  ').length ?? 0;
        items.push({
          text: lines[i].trim().replace(/^[-*+•]\s+/, ''),
          indent: leadingSpaces >= 2 ? 1 : 0,
        });
        i++;
      }
      const k = keyCounter++;
      blocks.push(
        <ul key={k} className="my-1.5 space-y-1.5 pl-1">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2 text-[14px] leading-relaxed ${
                item.indent > 0 ? 'pl-4' : ''
              }`}
            >
              <span
                className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                  item.indent > 0
                    ? 'border border-teal-600/80 bg-transparent'
                    : 'bg-teal-600/80'
                }`}
              />
              <span className="flex-1">{renderInline(item.text, 0, `ul-${k}-${idx}`)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (1. atau 1))
    if (/^\d+[.)]\s+/.test(line)) {
      const items: { num: string; text: string }[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        const m = lines[i].trim().match(/^(\d+)[.)]\s+(.*)$/);
        if (m) items.push({ num: m[1], text: m[2] });
        i++;
      }
      const k = keyCounter++;
      blocks.push(
        <ol key={k} className="my-1.5 space-y-1.5 pl-0.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[14px] leading-relaxed">
              <span className="mt-0.5 min-w-[1.25rem] h-5 px-1 rounded-full bg-teal-700/10 text-teal-800 font-semibold text-[11px] flex items-center justify-center shrink-0">
                {item.num}
              </span>
              <span className="flex-1">{renderInline(item.text, 0, `ol-${k}-${idx}`)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s+|[-*+•]\s+|\d+[.)]\s+|-{3,}|\*{3,}|_{3,}|```|\$\$|>)/.test(lines[i].trim())
    ) {
      if (lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        break;
      }
      paraLines.push(lines[i].trim());
      i++;
    }
    const k = keyCounter++;
    blocks.push(
      <p key={k} className="text-[14px] leading-[1.68] my-1.5 first:mt-0 last:mb-0">
        {renderInline(paraLines.join(' '), 0, `p-${k}`)}
      </p>
    );
  }

  return <div className="text-[#143d36] break-words">{blocks}</div>;
};
