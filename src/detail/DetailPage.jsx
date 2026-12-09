import React, {
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef
} from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaExpandAlt,
  FaTimes,
  FaCalendarAlt,
  FaAward,
  FaChevronLeft,
  FaChevronRight,
  FaImages,
  FaShareAlt,
  FaCheck,
  FaStepBackward,
  FaStepForward,
  FaLayerGroup,
  FaCode,
  FaShieldAlt,
  FaBullseye,
  FaTasks,
  FaLightbulb,
  FaChartLine,
  FaInfoCircle,
  FaListUl,
  FaCheckCircle
} from 'react-icons/fa';
import { DarkModeContext } from '../DarkModeContext/DarkModeContext';
import { LanguageContext } from '../LanguageContext/LanguageContext';
import { projects, certificates } from '../data';
import './detail.css';
import './detail-case-study.css';

/* =========================================
   LOCALIZATION HELPERS
========================================= */

function getLocalized(value, ar, fallback = '') {
  if (value === null || value === undefined) return fallback;

  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }

  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'object') {
    if (ar) return value.ar ?? value.en ?? fallback;
    return value.en ?? value.ar ?? fallback;
  }

  return fallback;
}

function normalizeMediaList(item, fallbackTitle, ar) {
  if (!item) return [];

  const rawList = [];

  if (item.image) rawList.push(item.image);
  if (Array.isArray(item.gallery)) rawList.push(...item.gallery);
  if (Array.isArray(item.images)) rawList.push(...item.images);

  const seen = new Set();
  const normalized = [];

  rawList.forEach((entry, index) => {
    if (!entry) return;

    const isObj = typeof entry === 'object';
    const src = isObj ? (entry.src || entry.url || entry.image) : entry;
    if (!src || seen.has(src)) return;

    seen.add(src);

    const caption = isObj
      ? (
          (ar
            ? (entry.captionAr || entry.caption || entry.alt)
            : (entry.caption || entry.alt || entry.captionAr)) ||
          `${fallbackTitle} (${index + 1})`
        )
      : `${fallbackTitle} (${index + 1})`;

    normalized.push({ src, caption });
  });

  return normalized;
}

/* =========================================
   REUSABLE CASE-STUDY SECTIONS
========================================= */

function CaseStudySection({
  icon: Icon,
  title,
  children,
  className = ''
}) {
  return (
    <section className={`case-study-section ${className}`}>
      <div className="case-study-section-heading">
        {Icon && (
          <span className="case-study-section-icon" aria-hidden="true">
            <Icon />
          </span>
        )}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function CaseStudyList({ items, className = '' }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <ul className={`case-study-list ${className}`}>
      {items.map((entry, index) => (
        <li key={`${String(entry)}-${index}`}>
          <span className="bullet-dot" aria-hidden="true" />
          <span>{entry}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================
   DETAIL PAGE
========================================= */

export default function DetailPage({ type }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { darkMode } = useContext(DarkModeContext);
  const { language } = useContext(LanguageContext);
  const ar = language === 'ar';

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // Return to the portfolio section when a navbar hash link is opened.
  useEffect(() => {
    if (location.hash) {
      navigate(`/${location.hash}`, { replace: true });
    }
  }, [location.hash, navigate]);

  const list = type === 'project' ? projects : certificates;

  const currentItemIndex = useMemo(
    () => list.findIndex((entry) => String(entry.id) === String(id)),
    [list, id]
  );

  const item = currentItemIndex !== -1 ? list[currentItemIndex] : null;

  const prevItem = useMemo(() => {
    if (!list.length || currentItemIndex === -1) return null;
    return list[(currentItemIndex - 1 + list.length) % list.length];
  }, [list, currentItemIndex]);

  const nextItem = useMemo(() => {
    if (!list.length || currentItemIndex === -1) return null;
    return list[(currentItemIndex + 1) % list.length];
  }, [list, currentItemIndex]);

  const title = item
    ? (ar ? (item.titleAr || item.title) : item.title)
    : '';

  const summary = item
    ? (
        ar
          ? (item.summaryAr || item.descriptionAr || item.summary || item.description)
          : (item.summary || item.description || item.summaryAr || item.descriptionAr)
      )
    : '';

  const mediaList = useMemo(
    () => normalizeMediaList(item, title, ar),
    [item, title, ar]
  );

  const hasMultiple = mediaList.length > 1;
  const currentMedia = mediaList[activeIndex] || mediaList[0] || null;

  const caseStudy = type === 'project' ? item?.caseStudy : null;

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    setCopied(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id, type, location.pathname]);

  const openLightboxAt = useCallback((index = 0) => {
    if (!mediaList.length) return;

    const safeIndex = ((index % mediaList.length) + mediaList.length) % mediaList.length;
    setActiveIndex(safeIndex);
    setLightboxOpen(true);
  }, [mediaList.length]);

  const showPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((previous) => (previous - 1 + mediaList.length) % mediaList.length);
  }, [hasMultiple, mediaList.length]);

  const showNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((previous) => (previous + 1) % mediaList.length);
  }, [hasMultiple, mediaList.length]);

  const goToItem = useCallback((targetItem) => {
    if (!targetItem) return;
    const basePath = type === 'project' ? '/projects' : '/certificates';
    navigate(`${basePath}/${targetItem.id}`);
  }, [navigate, type]);

  const handleShare = useCallback(async () => {
    const shareUrl = `${window.location.origin}${location.pathname}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: summary || title,
          url: shareUrl
        });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }, [title, summary, location.pathname]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        if (ar) showPrev();
        else showNext();
      } else if (event.key === 'ArrowLeft') {
        if (ar) showNext();
        else showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, ar, showNext, showPrev]);

  const handleTouchStart = (event) => {
    if (!event.touches || !event.touches.length) return;
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touch = event.changedTouches && event.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    const minSwipeDistance = 48;

    if (
      Math.abs(deltaX) > minSwipeDistance &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        if (ar) showPrev();
        else showNext();
      } else if (ar) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  if (!item) {
    return (
      <main className={`detail-page ${darkMode ? 'dark' : 'light'}`} dir={ar ? 'rtl' : 'ltr'}>
        <div className="detail-wrap">
          <div className="detail-card not-found-card animate-in">
            <span className="eyebrow">404</span>
            <h1>{ar ? 'العنصر غير موجود' : 'Item not found'}</h1>
            <p>
              {ar
                ? 'عذراً، لم نتمكن من العثور على الصفحة المطلوبة.'
                : 'Sorry, the requested item could not be found.'}
            </p>
            <div className="detail-actions">
              <Link to="/" className="btn-primary">
                {ar ? <FaArrowRight /> : <FaArrowLeft />}
                <span>{ar ? 'العودة للرئيسية' : 'Back home'}</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const features = ar
    ? (item.featuresAr || item.features || [])
    : (item.features || item.featuresAr || []);

  const tags = [...(item.stack || []), ...(item.skills || [])];

  const prevTitle = prevItem
    ? (ar ? (prevItem.titleAr || prevItem.title) : prevItem.title)
    : '';

  const nextTitle = nextItem
    ? (ar ? (nextItem.titleAr || nextItem.title) : nextItem.title)
    : '';

  const localized = (value, fallback = '') => getLocalized(value, ar, fallback);

  const modules = caseStudy ? localized(caseStudy.modules, []) : [];
  const security = caseStudy ? localized(caseStudy.security, []) : [];
  const outcomes = caseStudy ? localized(caseStudy.outcomes, []) : [];
  const notSpecified = caseStudy ? localized(caseStudy.notSpecified, []) : [];
  const technicalBreakdown = caseStudy?.technicalBreakdown || [];
  const challenges = caseStudy?.challengesAndSolutions || [];

  const curriculumList = ar
    ? (item.curriculumAr || item.curriculum || [])
    : (item.curriculum || item.curriculumAr || []);

  const highlightsList = ar
    ? (item.highlightsAr || item.highlights || [])
    : (item.highlights || item.highlightsAr || []);

  return (
    <main className={`detail-page ${darkMode ? 'dark' : 'light'}`} dir={ar ? 'rtl' : 'ltr'}>
      <div className="ambient-orb orb-1" aria-hidden="true" />
      <div className="ambient-orb orb-2" aria-hidden="true" />

      <div className="detail-wrap">
        <div className="top-bar animate-in" style={{ '--delay': '0.05s' }}>
          <Link className="back-link" to="/">
            {ar ? <FaArrowRight className="arrow-icon" /> : <FaArrowLeft className="arrow-icon" />}
            <span>{ar ? 'العودة للبورتفوليو' : 'Back to portfolio'}</span>
          </Link>

          <button
            type="button"
            className={`share-btn ${copied ? 'copied' : ''}`}
            onClick={handleShare}
            aria-live="polite"
          >
            {copied ? <FaCheck /> : <FaShareAlt />}
            <span>
              {copied
                ? (ar ? 'تم نسخ الرابط' : 'Link copied')
                : (ar ? 'مشاركة' : 'Share')}
            </span>
          </button>
        </div>

        <header className="detail-header animate-in" style={{ '--delay': '0.12s' }}>
          <span className="eyebrow">
            {type === 'project'
              ? (ar ? 'تفاصيل المشروع' : 'PROJECT DETAILS')
              : (ar ? 'تفاصيل الشهادة' : 'CERTIFICATE DETAILS')}
          </span>
          <h1 className="detail-title">{title}</h1>
          {summary && <p className="detail-lead">{summary}</p>}
        </header>

        {currentMedia && (
          <figure className="detail-cover-box animate-in" style={{ '--delay': '0.2s' }}>
            <div
              className="cover-frame"
              role="button"
              tabIndex={0}
              aria-label={ar ? 'فتح الصورة بالحجم الكامل' : 'Open image in full view'}
              onClick={() => openLightboxAt(activeIndex)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  openLightboxAt(activeIndex);
                }
              }}
            >
              <img
                className="detail-cover"
                src={currentMedia.src}
                alt={currentMedia.caption || title}
              />
              <div className="cover-overlay">
                {hasMultiple && (
                  <span className="gallery-counter-pill">
                    <FaImages />
                    <span>{`${activeIndex + 1} / ${mediaList.length}`}</span>
                  </span>
                )}
                <span className="zoom-pill">
                  <FaExpandAlt />
                  <span>{ar ? 'تكبير الصورة' : 'View Full Image'}</span>
                </span>
              </div>
            </div>

            {hasMultiple && (
              <div className="gallery-strip" role="region" aria-label={ar ? 'معرض الصور' : 'Image gallery'}>
                {mediaList.map((media, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={`${media.src}-${index}`}
                      type="button"
                      className={`gallery-thumb ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveIndex(index)}
                      onDoubleClick={() => openLightboxAt(index)}
                      aria-label={ar ? `عرض الصورة ${index + 1}` : `Select image ${index + 1}`}
                      aria-pressed={isActive}
                    >
                      <img src={media.src} alt={media.caption || `${title} ${index + 1}`} />
                    </button>
                  );
                })}
              </div>
            )}
          </figure>
        )}

        <section className="detail-card animate-in" style={{ '--delay': '0.28s' }}>
          {type === 'project' ? (
            <>
              {caseStudy ? (
                <div className="case-study">
                  {caseStudy.overview && (
                    <CaseStudySection
                      icon={FaInfoCircle}
                      title={ar ? 'نظرة عامة' : 'Overview'}
                    >
                      <p>{localized(caseStudy.overview)}</p>
                    </CaseStudySection>
                  )}

                  {caseStudy.scope && (
                    <CaseStudySection
                      icon={FaBullseye}
                      title={ar ? 'نطاق المشروع' : 'Project scope'}
                    >
                      <p>{localized(caseStudy.scope)}</p>
                    </CaseStudySection>
                  )}

                  {caseStudy.contributions && (
                    <CaseStudySection
                      icon={FaTasks}
                      title={ar ? 'المساهمة في المشروع' : 'My contributions'}
                    >
                      <p>{localized(caseStudy.contributions)}</p>
                    </CaseStudySection>
                  )}

                  {Array.isArray(modules) && modules.length > 0 && (
                    <CaseStudySection
                      icon={FaLayerGroup}
                      title={ar ? 'الأقسام والوظائف الرئيسية' : 'Main modules & workflows'}
                    >
                      <CaseStudyList items={modules} />
                    </CaseStudySection>
                  )}

                  {technicalBreakdown.length > 0 && (
                    <CaseStudySection
                      icon={FaCode}
                      title={ar ? 'التحليل التقني' : 'Technical breakdown'}
                    >
                      <div className="technical-breakdown-grid">
                        {technicalBreakdown.map((part, index) => (
                          <article className="technical-breakdown-card" key={`technical-${index}`}>
                            <h3>{localized(part.area)}</h3>
                            {Array.isArray(part.technologies) && part.technologies.length > 0 && (
                              <div className="detail-tags">
                                {part.technologies.map((technology, technologyIndex) => (
                                  <span
                                    className="tag-chip"
                                    key={`${technology}-${technologyIndex}`}
                                  >
                                    {technology}
                                  </span>
                                ))}
                              </div>
                            )}
                            {part.description && (
                              <p>{localized(part.description)}</p>
                            )}
                          </article>
                        ))}
                      </div>
                    </CaseStudySection>
                  )}

                  {Array.isArray(security) && security.length > 0 && (
                    <CaseStudySection
                      icon={FaShieldAlt}
                      title={ar ? 'الأمان والتحكم في الوصول' : 'Security & access control'}
                    >
                      <CaseStudyList items={security} />
                    </CaseStudySection>
                  )}

                  {challenges.length > 0 && (
                    <CaseStudySection
                      icon={FaLightbulb}
                      title={ar ? 'التحديات والحلول' : 'Challenges & solutions'}
                    >
                      <div className="challenge-list">
                        {challenges.map((entry, index) => (
                          <article className="challenge-card" key={`challenge-${index}`}>
                            <div>
                              <h3>{ar ? 'التحدي' : 'Challenge'}</h3>
                              <p>{localized(entry.challenge)}</p>
                            </div>
                            <div>
                              <h3>{ar ? 'الحل' : 'Solution'}</h3>
                              <p>{localized(entry.solution)}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </CaseStudySection>
                  )}

                  {Array.isArray(outcomes) && outcomes.length > 0 && (
                    <CaseStudySection
                      icon={FaChartLine}
                      title={ar ? 'النتائج والمخرجات' : 'Outcomes'}
                    >
                      <CaseStudyList items={outcomes} />
                    </CaseStudySection>
                  )}

                  {Array.isArray(notSpecified) && notSpecified.length > 0 && (
                    <CaseStudySection
                      icon={FaInfoCircle}
                      title={ar ? 'تفاصيل لم يتم تحديدها' : 'Details not specified'}
                      className="not-specified-section"
                    >
                      <p className="case-study-note">
                        {ar
                          ? 'لم يتم تضمين التفاصيل التالية ضمن المعلومات المتاحة عن المشروع.'
                          : 'The following details were not included in the available project information.'}
                      </p>
                      <CaseStudyList items={notSpecified} />
                    </CaseStudySection>
                  )}
                </div>
              ) : (
                <>
                  {(item.details || item.detailsAr) && (
                    <div className="detail-section">
                      <h2>{ar ? 'نظرة عامة' : 'Overview'}</h2>
                      <p>{ar ? (item.detailsAr || item.details) : (item.details || item.detailsAr)}</p>
                    </div>
                  )}

                  {features.length > 0 && (
                    <div className="detail-section">
                      <h2>{ar ? 'أهم المميزات' : 'Key features'}</h2>
                      <ul className="features-list">
                        {features.map((feature, index) => (
                          <li key={`${feature}-${index}`} style={{ '--i': index }}>
                            <span className="bullet-dot" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              <div className="detail-meta">
                {(item.issuer || item.issuerAr) && (
                  <div className="meta-item">
                    <FaAward className="meta-icon" />
                    <div>
                      <span className="meta-label">{ar ? 'الجهة المانحة' : 'Issuer'}</span>
                      <strong className="meta-value">
                        {ar ? (item.issuerAr || item.issuer) : (item.issuer || item.issuerAr)}
                      </strong>
                    </div>
                  </div>
                )}

                {(item.field || item.fieldAr) && (
                  <div className="meta-item">
                    <FaLayerGroup className="meta-icon" />
                    <div>
                      <span className="meta-label">{ar ? 'المسار / التخصص' : 'Track / Field'}</span>
                      <strong className="meta-value">
                        {ar ? (item.fieldAr || item.field) : (item.field || item.fieldAr)}
                      </strong>
                    </div>
                  </div>
                )}

                {(item.date || item.dateAr) && (
                  <div className="meta-item">
                    <FaCalendarAlt className="meta-icon" />
                    <div>
                      <span className="meta-label">{ar ? 'التاريخ' : 'Date'}</span>
                      <strong className="meta-value">
                        {ar ? (item.dateAr || item.date) : (item.date || item.dateAr)}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {(item.fullDescription || item.fullDescriptionAr || item.description || item.descriptionAr) && (
                <div className="detail-section">
                  <h2>{ar ? 'نبذة تفصيلية عن الشهادة' : 'Certificate Overview'}</h2>
                  <p>
                    {ar
                      ? (item.fullDescriptionAr || item.descriptionAr || item.fullDescription || item.description)
                      : (item.fullDescription || item.description || item.fullDescriptionAr || item.descriptionAr)}
                  </p>
                </div>
              )}

              {Array.isArray(curriculumList) && curriculumList.length > 0 && (
                <div className="detail-section">
                  <h2>
                    <FaListUl style={{ marginInlineEnd: '8px' }} />
                    {ar ? 'المحاور والمحتوى التدريبي' : 'Training Curriculum & Topics'}
                  </h2>
                  <ul className="features-list">
                    {curriculumList.map((topic, index) => (
                      <li key={`${topic}-${index}`} style={{ '--i': index }}>
                        <span className="bullet-dot" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(highlightsList) && highlightsList.length > 0 && (
                <div className="detail-section">
                  <h2>
                    <FaCheckCircle style={{ marginInlineEnd: '8px' }} />
                    {ar ? 'أبرز تفاصيل البرنامج' : 'Key Program Highlights'}
                  </h2>
                  <ul className="features-list">
                    {highlightsList.map((point, index) => (
                      <li key={`${point}-${index}`} style={{ '--i': index }}>
                        <span className="bullet-dot" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {tags.length > 0 && (
            <div className="detail-section">
              <h2>{ar ? 'التقنيات والمهارات' : 'Technologies & skills'}</h2>
              <div className="detail-tags">
                {tags.map((tag, index) => (
                  <span key={`${tag}-${index}`} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(item.live || item.github) && (
            <div className="detail-actions">
              {item.live && (
                <a
                  className="btn-primary"
                  href={item.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt />
                  <span>{ar ? 'معاينة مباشرة' : 'Live Demo'}</span>
                </a>
              )}

              {item.github && (
                <a
                  className="btn-secondary"
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}
        </section>

        {list.length > 1 && (prevItem || nextItem) && (
          <nav
            className="item-pager animate-in"
            style={{ '--delay': '0.35s' }}
            aria-label={ar ? 'التنقل بين العناصر' : 'Item navigation'}
          >
            {prevItem ? (
              <button
                type="button"
                className="pager-card pager-prev"
                onClick={() => goToItem(prevItem)}
              >
                <span className="pager-icon">
                  {ar ? <FaStepForward /> : <FaStepBackward />}
                </span>
                <span className="pager-text">
                  <small>{ar ? 'السابق' : 'Previous'}</small>
                  <strong>{prevTitle}</strong>
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextItem ? (
              <button
                type="button"
                className="pager-card pager-next"
                onClick={() => goToItem(nextItem)}
              >
                <span className="pager-text">
                  <small>{ar ? 'التالي' : 'Next'}</small>
                  <strong>{nextTitle}</strong>
                </span>
                <span className="pager-icon">
                  {ar ? <FaStepBackward /> : <FaStepForward />}
                </span>
              </button>
            ) : (
              <div />
            )}
          </nav>
        )}
      </div>

      {lightboxOpen && currentMedia && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={currentMedia.caption || title}
          onClick={() => setLightboxOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label={ar ? 'إغلاق الصورة' : 'Close image'}
            onClick={() => setLightboxOpen(false)}
          >
            <FaTimes />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label={ar ? 'الصورة السابقة' : 'Previous image'}
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
              >
                {ar ? <FaChevronRight /> : <FaChevronLeft />}
              </button>

              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label={ar ? 'الصورة التالية' : 'Next image'}
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
              >
                {ar ? <FaChevronLeft /> : <FaChevronRight />}
              </button>
            </>
          )}

          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img
              key={currentMedia.src}
              src={currentMedia.src}
              alt={currentMedia.caption || title}
              className="lightbox-img"
            />

            <div className="lightbox-footer">
              <span className="lightbox-caption">{currentMedia.caption || title}</span>
              {hasMultiple && (
                <span className="lightbox-index">
                  {`${activeIndex + 1} / ${mediaList.length}`}
                </span>
              )}
            </div>

            {hasMultiple && (
              <div className="lightbox-thumbs">
                {mediaList.map((media, index) => (
                  <button
                    key={`lb-${media.src}-${index}`}
                    type="button"
                    className={`lightbox-thumb ${index === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                    aria-label={ar ? `الانتقال إلى الصورة ${index + 1}` : `Go to image ${index + 1}`}
                  >
                    <img src={media.src} alt={media.caption || `${title} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {hasMultiple && (
              <p className="swipe-hint">
                {ar
                  ? 'اسحب يميناً أو يساراً للتنقل بين الصور'
                  : 'Swipe left or right to browse images'}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}