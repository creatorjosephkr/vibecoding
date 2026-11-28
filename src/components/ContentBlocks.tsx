import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  Info,
  Lightbulb
} from 'lucide-react';
import { ContentBlock, InteractiveWidgetId } from '../types/curriculum';
import { HtmlGamePlayground } from './interactive/HtmlGamePlayground';
import { ModelRecommender } from './interactive/ModelRecommender';
import { GlossaryExplorer } from './interactive/GlossaryExplorer';
import { AppTypeChooser } from './interactive/AppTypeChooser';
import { MarkdownPlayground } from './interactive/MarkdownPlayground';
import { DeployPathFinder } from './interactive/DeployPathFinder';
import { CreatorAppsShowcase } from './interactive/CreatorAppsShowcase';

function CopyableCodeBlock({ label, code }: { label: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span className="code-block-label">{label}</span>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? '복사됨!' : '복사하기'}</span>
        </button>
      </div>
      <pre className="code-pre">{code}</pre>
    </div>
  );
}

function renderInteractive(widgetId: InteractiveWidgetId) {
  switch (widgetId) {
    case 'html-game':
      return <HtmlGamePlayground />;
    case 'model-recommender':
      return <ModelRecommender />;
    case 'glossary':
      return <GlossaryExplorer />;
    case 'app-type-chooser':
      return <AppTypeChooser />;
    case 'markdown-playground':
      return <MarkdownPlayground />;
    case 'deploy-path-finder':
      return <DeployPathFinder />;
    case 'creator-apps-showcase':
      return <CreatorAppsShowcase />;
  }
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="lesson-blocks">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return block.level === 2 ? (
              <h2 key={index} className="block-heading-2">
                {block.text}
              </h2>
            ) : (
              <h3 key={index} className="block-heading-3">
                {block.text}
              </h3>
            );

          case 'paragraph':
            return (
              <p key={index} className="block-paragraph">
                {block.text}
              </p>
            );

          case 'callout': {
            const Icon =
              block.variant === 'tip'
                ? Lightbulb
                : block.variant === 'warning'
                ? AlertTriangle
                : block.variant === 'mission'
                ? Compass
                : Info;
            return (
              <div key={index} className={`callout-box callout-${block.variant}`}>
                <div className="callout-title">
                  <Icon size={17} />
                  <span>{block.title}</span>
                </div>
                <p className="callout-body">{block.text}</p>
              </div>
            );
          }

          case 'comparison':
            return (
              <div key={index} className="comparison-grid">
                {[block.left, block.right].map((col, colIdx) => (
                  <div
                    key={colIdx}
                    className={`comparison-col ${col.highlight ? 'is-highlight' : ''}`}
                  >
                    <span className="comparison-badge">{col.badge}</span>
                    <h3 className="comparison-title">{col.title}</h3>
                    <ul className="comparison-list">
                      {col.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );

          case 'steps':
            return (
              <div key={index} className="steps-list">
                {block.items.map((step, stepIdx) => (
                  <div key={stepIdx} className="step-card">
                    <div className="step-number">{stepIdx + 1}</div>
                    <div>
                      <h3 className="step-title">{step.title}</h3>
                      <p className="step-desc">{step.description}</p>
                      {step.tip && <div className="step-tip">{step.tip}</div>}
                    </div>
                  </div>
                ))}
              </div>
            );

          case 'table':
            return (
              <div key={index} className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'code':
            return <CopyableCodeBlock key={index} label={block.label} code={block.code} />;

          case 'cards':
            return (
              <div
                key={index}
                className={`cards-grid ${block.columns === 3 ? 'cols-3' : ''}`}
              >
                {block.items.map((card, cIdx) => (
                  <div key={cIdx} className="info-card">
                    {card.tag && <span className="info-card-tag">{card.tag}</span>}
                    <h3 className="info-card-title">{card.title}</h3>
                    <p className="info-card-desc">{card.description}</p>
                  </div>
                ))}
              </div>
            );

          case 'diagram':
            return (
              <div key={index} className="diagram-box">
                <div className="diagram-caption">{block.caption}</div>
                <div className="diagram-nodes">
                  {block.nodes.map((node, nIdx) => (
                    <div key={nIdx} className="diagram-node-wrap">
                      <div className="diagram-node">
                        <div className="diagram-node-title">{node.title}</div>
                        <div className="diagram-node-sub">{node.sub}</div>
                      </div>
                      {nIdx < block.nodes.length - 1 && (
                        <span className="diagram-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'checklist':
            return (
              <div key={index} className="checklist-box">
                <h3 className="checklist-title">{block.title}</h3>
                <ul className="checklist-items">
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx} className="checklist-item">
                      <CheckCircle2
                        size={17}
                        color="#059669"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'interactive':
            return <div key={index}>{renderInteractive(block.widgetId)}</div>;

          case 'image':
            return (
              <figure key={index} className="lesson-figure">
                <img src={block.src} alt={block.alt} loading="lazy" />
                <figcaption className="lesson-figcaption">
                  <span>{block.caption}</span>
                  {block.url && (
                    <a
                      href={block.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lesson-fig-link"
                    >
                      <span>공식 사이트 열기</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}
