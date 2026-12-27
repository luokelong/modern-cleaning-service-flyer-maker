import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Plus, X } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  CleaningFlyerCanvas,
  THEME_OPTIONS,
  type CleaningFlyerData,
} from './components/CleaningFlyerCanvas';
import type { HostContext, HostTier, PaperSize, ThemeId, ToastNotice } from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends CleaningFlyerData, Record<string, unknown> {
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'modern-cleaning-service-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MIN_SERVICES = 1;
const MAX_SERVICES = 8;

const DEFAULT_FORM_STATE: FlyerFormState = {
  businessName: 'BrightSpace Cleaning Co.',
  eyebrow: 'PROFESSIONAL',
  headlineLine1: 'CLEANING',
  headlineLine2: 'SERVICE',
  tagline: 'Reliable, thorough, and affordable cleaning solutions for homes and businesses',
  servicesHeading: 'OUR SERVICES',
  services: [
    'Home cleaning service',
    'Office and workspace cleaning',
    'Deep cleaning service',
    'Floor and carpet cleaning',
    'Bathroom and kitchen cleaning',
    'Daily or weekly cleaning service',
  ],
  ctaLabel: 'BOOK NOW',
  phone: '(555) 234-5678',
  social: '@brightspaceclean',
  email: 'hello@brightspaceclean.com',
  address: '123 Maple Ave, Suite 200',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  return typeof value === 'string' ? value.slice(0, maxLen) : fallback;
}

function sanitizeServices(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) {
    return [...fallback];
  }
  const cleaned = raw
    .filter((entry): entry is string => typeof entry === 'string')
    .slice(0, MAX_SERVICES)
    .map((entry) => entry.slice(0, 46));
  return cleaned.length >= MIN_SERVICES ? cleaned : [...fallback];
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    businessName: sanitizeString(raw.businessName, defaults.businessName, 40),
    eyebrow: sanitizeString(raw.eyebrow, defaults.eyebrow, 28),
    headlineLine1: sanitizeString(raw.headlineLine1, defaults.headlineLine1, 18),
    headlineLine2: sanitizeString(raw.headlineLine2, defaults.headlineLine2, 18),
    tagline: sanitizeString(raw.tagline, defaults.tagline, 120),
    servicesHeading: sanitizeString(raw.servicesHeading, defaults.servicesHeading, 28),
    services: sanitizeServices(raw.services, defaults.services),
    ctaLabel: sanitizeString(raw.ctaLabel, defaults.ctaLabel, 22),
    phone: sanitizeString(raw.phone, defaults.phone, 30),
    social: sanitizeString(raw.social, defaults.social, 40),
    email: sanitizeString(raw.email, defaults.email, 48),
    address: sanitizeString(raw.address, defaults.address, 52),
    paperSize,
    themeId,
  };
}

function toSafeFilename(businessName: string, headline1: string, headline2: string): string {
  const source = businessName.trim() || `${headline1} ${headline2}`.trim();
  const slug = source
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug ? `${slug}-flyer` : TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    businessName,
    eyebrow,
    headlineLine1,
    headlineLine2,
    tagline,
    servicesHeading,
    services,
    ctaLabel,
    phone,
    social,
    email,
    address,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleUpdateService = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        const nextServices = [...prev.services];
        nextServices[index] = value.slice(0, 46);
        return { ...prev, services: nextServices };
      });
    },
    [setFormState]
  );

  const handleAddService = useCallback(() => {
    setFormState((prev) => {
      if (prev.services.length >= MAX_SERVICES) {
        return prev;
      }
      return {
        ...prev,
        services: [...prev.services, 'Move-in / move-out cleaning'],
      };
    });
  }, [setFormState]);

  const handleRemoveService = useCallback(
    (index: number) => {
      setFormState((prev) => {
        if (prev.services.length <= MIN_SERVICES) {
          return prev;
        }
        return {
          ...prev,
          services: prev.services.filter((_, idx) => idx !== index),
        };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      services: [...DEFAULT_FORM_STATE.services],
    });
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default sample copy, US Letter paper size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const flyerData: CleaningFlyerData = useMemo(
    () => ({
      businessName,
      eyebrow,
      headlineLine1,
      headlineLine2,
      tagline,
      servicesHeading,
      services,
      ctaLabel,
      phone,
      social,
      email,
      address,
    }),
    [
      businessName,
      eyebrow,
      headlineLine1,
      headlineLine2,
      tagline,
      servicesHeading,
      services,
      ctaLabel,
      phone,
      social,
      email,
      address,
    ]
  );

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(businessName, headlineLine1, headlineLine2);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector flyer for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Flyer Header */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Flyer Header
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-business" className="text-xs font-medium text-slate-700">
              Business Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {businessName.length}/40
            </span>
          </div>
          <input
            id="flyer-business"
            type="text"
            value={businessName}
            maxLength={40}
            onChange={(e) => updateFormField('businessName', e.target.value)}
            placeholder="BrightSpace Cleaning Co."
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-eyebrow" className="text-xs font-medium text-slate-700">
              Eyebrow Label
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eyebrow.length}/28
            </span>
          </div>
          <input
            id="flyer-eyebrow"
            type="text"
            value={eyebrow}
            maxLength={28}
            onChange={(e) => updateFormField('eyebrow', e.target.value)}
            placeholder="PROFESSIONAL"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-headline-1" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineLine1.length}/18
              </span>
            </div>
            <input
              id="flyer-headline-1"
              type="text"
              value={headlineLine1}
              maxLength={18}
              onChange={(e) => updateFormField('headlineLine1', e.target.value)}
              placeholder="CLEANING"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-headline-2" className="text-xs font-medium text-slate-700">
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineLine2.length}/18
              </span>
            </div>
            <input
              id="flyer-headline-2"
              type="text"
              value={headlineLine2}
              maxLength={18}
              onChange={(e) => updateFormField('headlineLine2', e.target.value)}
              placeholder="SERVICE"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-tagline" className="text-xs font-medium text-slate-700">
              Tagline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {tagline.length}/120
            </span>
          </div>
          <textarea
            id="flyer-tagline"
            rows={2}
            value={tagline}
            maxLength={120}
            onChange={(e) => updateFormField('tagline', e.target.value)}
            placeholder="Reliable, thorough, and affordable cleaning solutions for homes and businesses"
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-none leading-snug"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Services List */}
      <section aria-labelledby="section-services" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-services" className="text-xs font-semibold text-slate-900">
            2. Services List
          </h2>
          <span className="text-[11px] text-slate-400 font-mono font-tabular">
            {services.length}/{MAX_SERVICES} items
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="services-heading" className="text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {servicesHeading.length}/28
            </span>
          </div>
          <input
            id="services-heading"
            type="text"
            value={servicesHeading}
            maxLength={28}
            onChange={(e) => updateFormField('servicesHeading', e.target.value)}
            placeholder="OUR SERVICES"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          {services.map((service, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={service}
                maxLength={46}
                aria-label={`Service item ${index + 1}`}
                onChange={(e) => handleUpdateService(index, e.target.value)}
                placeholder={`Service ${index + 1}`}
                className={INPUT_CLASS}
              />
              <button
                type="button"
                onClick={() => handleRemoveService(index)}
                disabled={services.length <= MIN_SERVICES}
                aria-label={`Remove service item ${index + 1}`}
                className="w-10 h-10 shrink-0 rounded-xl border border-slate-200 bg-white text-slate-400 hover:text-slate-900 hover:border-slate-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}

          {services.length < MAX_SERVICES ? (
            <button
              type="button"
              onClick={handleAddService}
              className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-dashed border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Service</span>
            </button>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Booking & Contact */}
      <section aria-labelledby="section-contact" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-contact" className="text-xs font-semibold text-slate-900">
            3. Booking &amp; Contact
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Blank fields auto-hide
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-cta" className="text-xs font-medium text-slate-700">
              Call-to-Action Badge
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {ctaLabel.length}/22
            </span>
          </div>
          <input
            id="contact-cta"
            type="text"
            value={ctaLabel}
            maxLength={22}
            onChange={(e) => updateFormField('ctaLabel', e.target.value)}
            placeholder="BOOK NOW"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="contact-phone" className="text-xs font-medium text-slate-700 block">
              Phone Number
            </label>
            <input
              id="contact-phone"
              type="text"
              value={phone}
              maxLength={30}
              onChange={(e) => updateFormField('phone', e.target.value)}
              placeholder="(555) 234-5678"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-social" className="text-xs font-medium text-slate-700 block">
              Social or Website
            </label>
            <input
              id="contact-social"
              type="text"
              value={social}
              maxLength={40}
              onChange={(e) => updateFormField('social', e.target.value)}
              placeholder="@brightspaceclean"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-slate-700 block">
            Email Address
          </label>
          <input
            id="contact-email"
            type="text"
            value={email}
            maxLength={48}
            onChange={(e) => updateFormField('email', e.target.value)}
            placeholder="hello@brightspaceclean.com"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-address" className="text-xs font-medium text-slate-700 block">
            Service Area or Address
          </label>
          <input
            id="contact-address"
            type="text"
            value={address}
            maxLength={52}
            onChange={(e) => updateFormField('address', e.target.value)}
            placeholder="123 Maple Ave, Suite 200"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–32 lb (105–120 gsm) flyer paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          flyer proportions, wave sweeps, and text spacing stay exact.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Paper Weight &amp; Finish
          </strong>
          Use 28–32 lb bright white or matte presentation paper for rich color themes, or standard
          20–24 lb copy paper for low-ink black &amp; white flyers.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. 36 pt Text Safe Margin
          </strong>
          All headlines, services, and contact details sit safely inside a 0.5 in (12.7 mm) margin
          to prevent clipping on home, office, or copy-shop printers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Modern Cleaning Service Flyer Maker"
      toolSubtitle="Customize headlines, services, contact info & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <CleaningFlyerCanvas
          data={flyerData}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
