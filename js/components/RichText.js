// ==========================================
// RichText Component & Helpers
// Renders Markdown headings, lists, bold text, and KaTeX equations ($...$ and $$...$$)
// ==========================================

window.RichText = (function () {
  function renderKatexString(latex, displayMode) {
    if (typeof katex !== 'undefined') {
      try {
        return katex.renderToString(latex.trim(), {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  // Parse inline tokens: $$...$$, $...$, **...**, `...`
  function renderInline(text, keyPrefix) {
    if (text === null || text === undefined) return null;
    const str = String(text);
    const prefix = keyPrefix || 'rt';

    // Match display math $$...$$, inline math $...$, bold **...**, or inline code `...`
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    let idx = 0;

    while ((match = tokenRegex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(str.slice(lastIndex, match.index));
      }

      const token = match[0];
      const key = `${prefix}-${idx++}`;

      if (token.startsWith('$$') && token.endsWith('$$')) {
        const latex = token.slice(2, -2);
        const html = renderKatexString(latex, true);
        if (html) {
          parts.push(React.createElement('span', {
            key,
            className: 'block my-2 overflow-x-auto',
            dangerouslySetInnerHTML: { __html: html }
          }));
        } else {
          parts.push(React.createElement('code', { key, className: 'font-mono text-sm' }, latex));
        }
      } else if (token.startsWith('$') && token.endsWith('$')) {
        const latex = token.slice(1, -1);
        const html = renderKatexString(latex, false);
        if (html) {
          parts.push(React.createElement('span', {
            key,
            className: 'inline-katex mx-0.5 align-baseline',
            dangerouslySetInnerHTML: { __html: html }
          }));
        } else {
          parts.push(React.createElement('code', { key, className: 'font-mono text-xs px-1 rounded bg-slate-100 dark:bg-slate-800' }, latex));
        }
      } else if (token.startsWith('**') && token.endsWith('**')) {
        const inner = token.slice(2, -2);
        parts.push(React.createElement('strong', {
          key,
          className: 'font-semibold text-slate-900 dark:text-white'
        }, renderInline(inner, `${key}-b`)));
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(React.createElement('code', {
          key,
          className: 'font-mono text-xs px-1.5 py-0.5 rounded bg-pink-50 dark:bg-slate-800 text-pink-700 dark:text-sky-300 border border-pink-200/60 dark:border-slate-700'
        }, token.slice(1, -1)));
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < str.length) {
      parts.push(str.slice(lastIndex));
    }

    return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts;
  }

  // Render full multi-line keyContent with headings, lists, and multi-line $$...$$ blocks
  function renderContent(text) {
    if (!text) return null;

    // Split out multi-line $$...$$ display math blocks first
    const segments = String(text).split(/(\$\$[\s\S]+?\$\$)/g);
    const elements = [];
    let blockIdx = 0;

    segments.forEach((seg) => {
      if (!seg) return;

      if (seg.startsWith('$$') && seg.endsWith('$$')) {
        const latex = seg.slice(2, -2).trim();
        const html = renderKatexString(latex, true);
        const key = `math-block-${blockIdx++}`;
        if (html) {
          elements.push(React.createElement('div', {
            key,
            className: 'my-3',
            dangerouslySetInnerHTML: { __html: html }
          }));
        } else {
          elements.push(React.createElement('pre', {
            key,
            className: 'p-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs overflow-x-auto my-3'
          }, latex));
        }
        return;
      }

      // Process normal markdown lines
      const lines = seg.split('\n');
      lines.forEach((rawLine, lineIdx) => {
        const line = rawLine.trimEnd();
        const trimmed = line.trim();
        const key = `line-${blockIdx++}-${lineIdx}`;

        if (!trimmed) {
          return;
        }

        // ### Subheading
        if (trimmed.startsWith('### ')) {
          elements.push(React.createElement('h4', {
            key,
            className: 'font-heading font-bold text-base sm:text-lg text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-sky-600 dark:from-pink-400 dark:to-sky-400 mt-5 mb-2 pt-2 border-t border-pink-100 dark:border-slate-700/70 first:mt-0 first:pt-0 first:border-t-0 flex items-center gap-2'
          }, [
            React.createElement('span', {
              key: `${key}-bar`,
              className: 'w-1.5 h-5 rounded-full bg-gradient-to-b from-pink-500 to-sky-500 flex-shrink-0'
            }),
            React.createElement('span', { key: `${key}-txt` }, renderInline(trimmed.slice(4), key))
          ]));
          return;
        }

        // ## Heading
        if (trimmed.startsWith('## ')) {
          elements.push(React.createElement('h3', {
            key,
            className: 'font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white mt-5 mb-2'
          }, renderInline(trimmed.slice(3), key)));
          return;
        }

        // Nested bullet (starts with spaces + -)
        const nestedBullet = line.match(/^\s{2,}[-*]\s+(.*)$/);
        if (nestedBullet) {
          elements.push(React.createElement('div', {
            key,
            className: 'flex items-start gap-2.5 pl-6 sm:pl-8 my-1 text-sm sm:text-base text-slate-700 dark:text-slate-300'
          }, [
            React.createElement('span', {
              key: `${key}-dot`,
              className: 'w-1.5 h-1.5 rounded-full bg-sky-400 dark:bg-sky-400 mt-2.5 flex-shrink-0'
            }),
            React.createElement('div', { key: `${key}-body`, className: 'flex-1 leading-relaxed' }, renderInline(nestedBullet[1], key))
          ]));
          return;
        }

        // Top-level bullet (- or *)
        const topBullet = trimmed.match(/^[-*]\s+(.*)$/);
        if (topBullet) {
          elements.push(React.createElement('div', {
            key,
            className: 'flex items-start gap-2.5 pl-1 sm:pl-2 my-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300'
          }, [
            React.createElement('span', {
              key: `${key}-dot`,
              className: 'w-2 h-2 rounded-full bg-gradient-to-tr from-pink-500 to-sky-500 mt-2 flex-shrink-0'
            }),
            React.createElement('div', { key: `${key}-body`, className: 'flex-1 leading-relaxed' }, renderInline(topBullet[1], key))
          ]));
          return;
        }

        // Numbered list item (e.g. "1. ...")
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numMatch) {
          elements.push(React.createElement('div', {
            key,
            className: 'flex items-start gap-2.5 pl-1 sm:pl-2 my-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300'
          }, [
            React.createElement('span', {
              key: `${key}-num`,
              className: 'min-w-[1.5rem] h-6 px-1.5 rounded-md bg-gradient-to-r from-pink-500/15 to-sky-500/15 text-pink-700 dark:text-sky-300 font-mono text-xs font-bold flex items-center justify-center mt-0.5 flex-shrink-0'
            }, numMatch[1]),
            React.createElement('div', { key: `${key}-body`, className: 'flex-1 leading-relaxed' }, renderInline(numMatch[2], key))
          ]));
          return;
        }

        // Regular paragraph
        elements.push(React.createElement('p', {
          key,
          className: 'my-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed'
        }, renderInline(trimmed, key)));
      });
    });

    return React.createElement('div', { className: 'space-y-1' }, elements);
  }

  return {
    inline: renderInline,
    block: renderContent
  };
})();
