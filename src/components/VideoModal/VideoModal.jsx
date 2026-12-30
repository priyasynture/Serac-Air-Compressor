'use client';
import { useEffect, useRef, useState } from 'react';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { Button } from '../Button/Button';
import { CheckIcon, CloseIcon, PlayIcon } from '../Icons';
import './VideoModal.css';

/**
 * Accessible media modal supporting MP4 playback, interactive visual reels,
 * and high-res photo lightbox previews with focus trapping and Escape dismissal.
 */
export function VideoModal({ video, onClose, onEnquire }) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveChapterIdx(0);
  }, [video?.id]);

  useDialogA11y(Boolean(video), modalRef, onClose, {
    initialFocusRef: closeBtnRef,
  });

  if (!video) return null;

  const isPhotoOnly = Boolean(video.isPhotoPreview);
  const hasMp4 = Boolean(video.videoUrl);
  const chapters = Array.isArray(video.chapters) ? video.chapters : [];

  return (
    <div
      className="video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="video-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="video-modal__topbar">
          <div className="video-modal__meta">
            {video.category && <span className="video-modal__badge">{video.category}</span>}
            {video.duration && <span className="video-modal__duration">{video.duration}</span>}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="video-modal__close"
            onClick={onClose}
            aria-label="Close media viewer"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="video-modal__body">
          <div className={`video-modal__stage ${isPhotoOnly ? 'video-modal__stage--photo' : ''}`}>
            {hasMp4 ? (
              <video
                className="video-modal__player"
                src={video.videoUrl}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            ) : isPhotoOnly ? (
              <img
                src={video.poster}
                alt={video.alt || video.title}
                width={1280}
                height={800}
                className="video-modal__photo"
              />
            ) : (
              <div className="video-modal__reel">
                <img
                  src={video.poster}
                  alt={video.title}
                  width={1280}
                  height={800}
                  className="video-modal__reel-img"
                />
                <div className="video-modal__reel-scrim" aria-hidden="true" />

                <div className="video-modal__reel-overlay">
                  <span className="video-modal__reel-pill">
                    <PlayIcon />
                    <span>Visual Equipment Reel Preview</span>
                  </span>

                  {chapters[activeChapterIdx] && (
                    <p className="video-modal__reel-caption">{chapters[activeChapterIdx]}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="video-modal__details">
            <h2 id="video-modal-title" className="video-modal__title">
              {video.title}
            </h2>

            {video.summary && <p className="video-modal__summary">{video.summary}</p>}

            {chapters.length > 0 && (
              <div className="video-modal__chapters">
                <span className="video-modal__chapters-label">Featured Highlights</span>
                <ul className="video-modal__chapter-list">
                  {chapters.map((chapter, idx) => {
                    const isSelected = idx === activeChapterIdx;
                    return (
                      <li key={chapter}>
                        <button
                          type="button"
                          className={`video-modal__chapter-btn ${
                            isSelected ? 'video-modal__chapter-btn--active' : ''
                          }`}
                          onClick={() => setActiveChapterIdx(idx)}
                        >
                          <span className="video-modal__chapter-icon" aria-hidden="true">
                            <CheckIcon />
                          </span>
                          <span>{chapter}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="video-modal__actions">
              <Button
                variant="primary"
                size="sm"
                showArrow
                onClick={(event) => {
                  onClose();
                  onEnquire(event, video.enquiryProduct || '', `Enquiry after viewing: ${video.title}`);
                }}
              >
                Enquire About This System
              </Button>
              <Button variant="secondary" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
