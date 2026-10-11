import { useEffect, useId, useState, type ReactNode } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'dark', fontFamily: 'Manrope' });

function MermaidDiagram({ content }: { content: string }) {
  const renderId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');
  const [renderError, setRenderError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setSvg('');
    setRenderError(false);

    void mermaid.render(`markdown-mermaid-${renderId}`, content)
      .then((result) => {
        if (isMounted) setSvg(result.svg);
      })
      .catch(() => {
        if (isMounted) setRenderError(true);
      });

    return () => {
      isMounted = false;
    };
  }, [content, renderId]);

  if (renderError) {
    return (
      <div className="markdown-mermaid markdown-mermaid-error" role="group" aria-label="Mermaid diagram source">
        <p>Unable to render Mermaid diagram. Source:</p>
        <pre><code>{content}</code></pre>
      </div>
    );
  }

  return (
    <div className="markdown-mermaid" role="img" aria-label="Mermaid diagram">
      {svg ? <div className="markdown-mermaid-output" dangerouslySetInnerHTML={{ __html: svg }} /> : <p aria-live="polite">Rendering diagram...</p>}
    </div>
  );
}

function renderMarkdownInline(value: string): ReactNode[] {
  const tokens = value.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);

  return tokens.filter(Boolean).map((token, index) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={index}>{token.slice(2, -2)}</strong>;
    }

    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={index}>{token.slice(1, -1)}</em>;
    }

    if (token.startsWith('`') && token.endsWith('`')) {
      return <code key={index}>{token.slice(1, -1)}</code>;
    }

    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return <a key={index} href={linkMatch[2]} target="_blank" rel="noreferrer">{linkMatch[1]}</a>;
    }

    return <span key={index}>{token}</span>;
  });
}

function normalizeCollapsedTableRows(content: string): string[] {
  const sourceLines = content.split(/\r?\n/);
  const lines: string[] = [];
  let inCodeBlock = false;

  for (const line of sourceLines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      lines.push(line);
      continue;
    }

    if (!inCodeBlock && /\|\s*:?-{3,}:?\s*\|/.test(line) && /\|[ \t]+\|/.test(line)) {
      lines.push(...line.replace(/\|[ \t]+\|/g, '|\n|').split(/\r?\n/));
      continue;
    }

    lines.push(line);
  }

  return lines;
}

function parseTableCells(line: string): string[] {
  let normalized = line.trim();
  if (normalized.startsWith('|')) normalized = normalized.slice(1);
  if (normalized.endsWith('|')) normalized = normalized.slice(0, -1);
  return normalized.split('|').map((cell) => cell.trim().replace(/\\\|/g, '|'));
}

function isTableSeparator(line: string): boolean {
  const cells = parseTableCells(line);
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

export default function MarkdownViewer({ content }: { content: string }) {
  const lines = normalizeCollapsedTableRows(content);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let code: string[] = [];
  let codeLanguage = '';
  let inCodeBlock = false;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push(<p key={`paragraph-${blocks.length}`}>{renderMarkdownInline(paragraph.join(' '))}</p>);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length > 0) {
      blocks.push(<ul key={`list-${blocks.length}`}>{list.map((item, index) => <li key={index}>{renderMarkdownInline(item)}</li>)}</ul>);
      list = [];
    }
  };

  for (let lineIndex = 0; lineIndex < lines.length;) {
    const line = lines[lineIndex];
    if (line.trim().startsWith('```')) {
      flushParagraph();
      flushList();
      if (inCodeBlock) {
        if (codeLanguage === 'mermaid') {
          blocks.push(<MermaidDiagram key={`mermaid-${blocks.length}`} content={code.join('\n')} />);
        } else {
          blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>);
        }
        code = [];
        codeLanguage = '';
      } else {
        codeLanguage = line.trim().slice(3).trim().split(/\s+/, 1)[0]?.toLowerCase() ?? '';
      }
      inCodeBlock = !inCodeBlock;
      lineIndex += 1;
      continue;
    }

    if (inCodeBlock) {
      code.push(line);
      lineIndex += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const Heading = `h${headingMatch[1].length}` as 'h1' | 'h2' | 'h3' | 'h4';
      blocks.push(<Heading key={`heading-${blocks.length}`}>{renderMarkdownInline(headingMatch[2])}</Heading>);
      lineIndex += 1;
      continue;
    }

    if (lineIndex + 1 < lines.length && line.includes('|') && isTableSeparator(lines[lineIndex + 1])) {
      flushParagraph();
      flushList();
      const headers = parseTableCells(line);
      const alignments = parseTableCells(lines[lineIndex + 1]).map((cell) => {
        if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
        if (cell.endsWith(':')) return 'right';
        return 'left';
      });
      const rows: string[][] = [];
      lineIndex += 2;
      while (lineIndex < lines.length && lines[lineIndex].includes('|') && lines[lineIndex].trim()) {
        rows.push(parseTableCells(lines[lineIndex]));
        lineIndex += 1;
      }

      blocks.push(
        <div className="adapt-response-table-wrap" key={`table-${blocks.length}`} role="region" aria-label="Markdown table" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {headers.map((header, index) => (
                  <th key={index} scope="col" style={{ textAlign: alignments[index] ?? 'left' }}>
                    {renderMarkdownInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {headers.map((_, cellIndex) => (
                    <td key={cellIndex} style={{ textAlign: alignments[cellIndex] ?? 'left' }}>
                      {renderMarkdownInline(row[cellIndex] ?? '')}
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

    const listMatch = line.match(/^\s*[-*]\s+(.+)$/);
    if (listMatch) {
      flushParagraph();
      list.push(listMatch[1]);
      lineIndex += 1;
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      lineIndex += 1;
      continue;
    }

    paragraph.push(line.trim());
    lineIndex += 1;
  }

  flushParagraph();
  flushList();
  if (inCodeBlock && code.length > 0) {
    if (codeLanguage === 'mermaid') {
      blocks.push(<MermaidDiagram key={`mermaid-${blocks.length}`} content={code.join('\n')} />);
    } else {
      blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>);
    }
  }

  return <div className="adapt-response-markdown">{blocks}</div>;
}
