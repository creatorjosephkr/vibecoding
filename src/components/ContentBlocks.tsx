import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  Info,
  Lightbulb,
  Maximize2,
  X
} from 'lucide-react';
import { ContentBlock, InteractiveWidgetId } from '../types/curriculum';
import { HtmlGamePlayground } from './interactive/HtmlGamePlayground';
import { ModelRecommender } from './interactive/ModelRecommender';
import { GlossaryExplorer } from './interactive/GlossaryExplorer';
import { AppTypeChooser } from './interactive/AppTypeChooser';
import { MarkdownPlayground } from './interactive/MarkdownPlayground';
import { DeployPathFinder } from './interactive/DeployPathFinder';
import { CreatorAppsShowcase } from './interactive/CreatorAppsShowcase';
import { MotionGraphicsPlayground } from './interactive/MotionGraphicsPlayground';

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
    case 'motion-graphics-studio':
      return <MotionGraphicsPlayground mode="voice" />;
    case 'motion-logo-studio':
      return <MotionGraphicsPlayground mode="logo" />;
  }
}

interface ZoomImageState {
  src: string;
  alt: string;
  caption: string;
  url?: string;
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  const [zoomImage, setZoomImage] = useState<ZoomImageState | null>(null);

  useEffect(() => {
    if (!zoomImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImage]);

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

          case 'links':
            return (
              <div
                key={index}
                className={`lesson-links-grid ${block.items.length === 1 ? 'is-single' : ''}`}
              >
                {block.items.map((item, lIdx) => (
                  <div
                    key={lIdx}
                    className={`lesson-link-card ${item.highlight ? 'is-highlight' : ''}`}
                  >
                    <div className="lesson-link-top">
                      {item.badge && (
                        <span className="lesson-link-badge">{item.badge}</span>
                      )}
                      <h3 className="lesson-link-title">{item.title}</h3>
                      <p className="lesson-link-desc">{item.description}</p>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`lesson-link-btn ${item.highlight ? 'is-highlight' : ''}`}
                    >
                      <span>{item.buttonLabel}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                ))}
              </div>
            );

          case 'image':
            return (
              <figure key={index} className="lesson-figure">
                <button
                  type="button"
                  className="lesson-figure-btn"
                  onClick={() =>
                    setZoomImage({
                      src: block.src,
                      alt: block.alt,
                      caption: block.caption,
                      url: block.url
                    })
                  }
                  aria-label={`${block.alt} 크게 보기`}
                  title="클릭하면 큰 화면으로 볼 수 있습니다"
                >
                  <img src={block.src} alt={block.alt} loading="lazy" />
                </button>
                <figcaption className="lesson-figcaption">
                  <span className="lesson-figcaption-text">{block.caption}</span>
                  <div className="lesson-fig-actions">
                    <button
                      type="button"
                      className="qr-mini-btn"
                      onClick={() =>
                        setZoomImage({
                          src: block.src,
                          alt: block.alt,
                          caption: block.caption,
                          url: block.url
                        })
                      }
                    >
                      <Maximize2 size={13} />
                      <span>크게 보기</span>
                    </button>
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
                  </div>
                </figcaption>
              </figure>
            );

          case 'imageGrid':
            return (
              <div key={index} className="lesson-image-grid">
                {block.items.map((item, gIdx) => (
                  <figure key={gIdx} className="lesson-figure lesson-grid-figure">
                    {item.badge && (
                      <div className="lesson-grid-badge-row">
                        <span className="lesson-grid-badge">{item.badge}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      className="lesson-figure-btn lesson-grid-stage"
                      onClick={() =>
                        setZoomImage({
                          src: item.src,
                          alt: item.alt,
                          caption: item.caption,
                          url: item.url
                        })
                      }
                      aria-label={`${item.alt} 크게 보기`}
                      title="클릭하면 큰 화면으로 볼 수 있습니다"
                    >
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </button>
                    <figcaption className="lesson-figcaption">
                      <span className="lesson-figcaption-text">{item.caption}</span>
                      <div className="lesson-fig-actions">
                        <button
                          type="button"
                          className="qr-mini-btn"
                          onClick={() =>
                            setZoomImage({
                              src: item.src,
                              alt: item.alt,
                              caption: item.caption,
                              url: item.url
                            })
                          }
                        >
                          <Maximize2 size={13} />
                          <span>크게 보기</span>
                        </button>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            );
        }
      })}

      {zoomImage && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="이미지 크게 보기"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomImage(null);
          }}
        >
          <div className="webtoon-modal-panel">
            <div className="qr-modal-header">
              <div className="qr-modal-title">
                <Maximize2 size={17} color="#2563eb" />
                <span>이미지 크게 보기</span>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => setZoomImage(null)}
                aria-label="이미지 확대 창 닫기"
              >
                <X size={15} />
                <span>닫기</span>
              </button>
            </div>
            <img
              src={zoomImage.src}
              alt={zoomImage.alt}
              className="webtoon-modal-img"
            />
            <div className="lesson-zoom-caption">
              <span>{zoomImage.caption}</span>
              {zoomImage.url && (
                <a
                  href={zoomImage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lesson-fig-link"
                >
                  <span>공식 사이트 열기</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
