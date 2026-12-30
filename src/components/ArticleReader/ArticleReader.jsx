'use client';
import { useRef } from 'react';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { Button } from '../Button/Button';
import { CheckIcon, CloseIcon } from '../Icons';
import './ArticleReader.css';

/**
 * Accessible slide-over technical article reader with focus trapping,
 * keyboard Esc, backdrop dismiss, body scroll lock, and enquiry prefill.
 */
export function ArticleReader({ article, onClose, onEnquire }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useDialogA11y(Boolean(article), dialogRef, onClose, {
    initialFocusRef: closeBtnRef,
  });

  if (!article) return null;

  return (
    <div
      className="reader-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-article-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="reader-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="reader-dialog__topbar">
          <div className="reader-dialog__meta">
            {article.readTime && (
              <span className="reader-dialog__time">{article.readTime}</span>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="reader-dialog__close"
            onClick={onClose}
            aria-label="Close technical guide"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="reader-dialog__scroll">
          {article.image?.src && (
            <div className="reader-dialog__media">
              <img
                src={article.image.src}
                alt={article.image.alt}
                width={article.image.width}
                height={article.image.height}
                decoding="async"
                className="reader-dialog__img"
              />
            </div>
          )}

          <h2 id="reader-article-title" className="reader-dialog__title">
            {article.title}
          </h2>

          <p className="reader-dialog__lead">{article.summary}</p>

          <div className="reader-dialog__prose">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {Array.isArray(article.takeaways) && article.takeaways.length > 0 && (
            <div className="reader-dialog__takeaways">
              <h3 className="reader-dialog__subhead">Key Engineering Takeaways</h3>
              <ul className="reader-dialog__list">
                {article.takeaways.map((point) => (
                  <li key={point} className="reader-dialog__item">
                    <span className="reader-dialog__check" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(article.recommendedProducts) &&
            article.recommendedProducts.length > 0 && (
              <div className="reader-dialog__related">
                <span className="reader-dialog__related-label">
                  Related SERAC Systems
                </span>
                <div className="reader-dialog__chips">
                  {article.recommendedProducts.map((prod) => (
                    <span key={prod} className="reader-dialog__chip">
                      {prod}
                    </span>
                  ))}
                </div>
              </div>
            )}
        </div>

        <div className="reader-dialog__footer">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Back to Guides
          </Button>

          <Button
            variant="primary"
            size="sm"
            showArrow
            onClick={(event) => {
              onClose();
              onEnquire(
                event,
                article.enquiryProduct || '',
                `Technical Guide Enquiry: ${article.title}`
              );
            }}
          >
            Discuss With Engineering
          </Button>
        </div>
      </div>
    </div>
  );
}
