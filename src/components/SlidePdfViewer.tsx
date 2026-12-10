import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  RotateCcw,
  ZoomIn,
  ZoomOut
} from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface SlidePdfViewerProps {
  url: string;
  title: string;
}

export function SlidePdfViewer({ url, title }: SlidePdfViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [docLoading, setDocLoading] = useState(true);
  const [pageRendering, setPageRendering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  // 'fit' automatically matches container width; numeric scale multiplies CSS width relative to fit
  const [zoomFactor, setZoomFactor] = useState(1);
  const [containerWidth, setContainerWidth] = useState(840);

  // Observe available viewer width so slides auto-fit smoothly across desktop & mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.max(260, el.clientWidth - 24);
      setContainerWidth(next);
    };

    updateWidth();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Load PDF document metadata + chunks lazily (1 slide at a time; never pre-downloads all pages)
  useEffect(() => {
    let cancelled = false;
    let loadedDoc: PDFDocumentProxy | null = null;

    setDocLoading(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setNumPages(0);
    setPageNum(1);
    setZoomFactor(1);

    const loadingTask = pdfjsLib.getDocument({
      url,
      disableAutoFetch: true,
      disableStream: false,
      rangeChunkSize: 65536
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void doc.cleanup();
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setPageNum(1);
        setDocLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : 'Unable to load lecture slides PDF.';
        setErrorMsg(msg);
        setDocLoading(false);
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
      if (loadedDoc) {
        void loadedDoc.cleanup();
      }
    };
  }, [url, retryToken]);

  // Render ONLY the active slide page onto the canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let cancelled = false;
    let activeRenderTask: RenderTask | null = null;

    setPageRendering(true);

    pdfDoc
      .getPage(pageNum)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(2.2, containerWidth / baseViewport.width);
        const cssScale = Math.max(0.35, fitScale * zoomFactor);
        const cssViewport = page.getViewport({ scale: cssScale });

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setPageRendering(false);
          return;
        }

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        activeRenderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport: renderViewport
        });

        return activeRenderTask.promise;
      })
      .then(() => {
        if (!cancelled) {
          setPageRendering(false);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err && typeof err === 'object' && 'name' in err && err.name === 'RenderingCancelledException') {
          return;
        }
        setPageRendering(false);
      });

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        activeRenderTask.cancel();
      }
    };
  }, [pdfDoc, pageNum, zoomFactor, containerWidth]);

  // Keyboard arrow navigation inside the slide modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (numPages <= 1) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPageNum((p) => Math.max(1, p - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPageNum((p) => Math.min(numPages, p + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [numPages]);

  const handleZoomOut = () => setZoomFactor((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))));
  const handleZoomIn = () => setZoomFactor((z) => Math.min(2.4, Number((z + 0.2).toFixed(2))));
  const handleZoomFit = () => setZoomFactor(1);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-slate-100 dark:bg-slate-950">
      {/* Slide Toolbar: 1-by-1 Slide Navigation + Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900 sm:px-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={docLoading || pageNum <= 1}
            onClick={() => setPageNum((p) => Math.max(1, p - 1))}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev Slide</span>
          </button>

          <div className="flex items-center gap-1.5 px-1">
            <label htmlFor="slide-jump-select" className="sr-only">
              Jump to slide
            </label>
            <select
              id="slide-jump-select"
              disabled={docLoading || numPages === 0}
              value={pageNum}
              onChange={(e) => setPageNum(Number(e.target.value))}
              className="min-h-[38px] rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-xs font-semibold text-slate-800 focus:border-sky-500 focus:outline-hidden disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {numPages > 0 ? (
                Array.from({ length: numPages }, (_, idx) => idx + 1).map((n) => (
                  <option key={n} value={n}>
                    Slide {n} / {numPages}
                  </option>
                ))
              ) : (
                <option value={1}>Loading...</option>
              )}
            </select>
          </div>

          <button
            type="button"
            disabled={docLoading || numPages === 0 || pageNum >= numPages}
            onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next Slide</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={docLoading || zoomFactor <= 0.6}
            aria-label="Zoom out"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleZoomFit}
            disabled={docLoading}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>{zoomFactor === 1 ? 'Fit' : `${Math.round(zoomFactor * 100)}%`}</span>
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={docLoading || zoomFactor >= 2.4}
            aria-label="Zoom in"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Single-Slide Canvas Stage */}
      <div
        ref={containerRef}
        className="relative flex flex-1 items-start justify-center overflow-auto p-3 sm:p-5"
      >
        {errorMsg ? (
          <div className="my-auto max-w-md rounded-2xl border border-rose-200 bg-white p-5 text-center shadow-sm dark:border-rose-900/60 dark:bg-slate-900">
            <AlertCircle className="mx-auto h-7 w-7 text-rose-600 dark:text-rose-400" />
            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              Could not load slide viewer
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setRetryToken((n) => n + 1)}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry Slide Load
            </button>
          </div>
        ) : (
          <div className="relative my-auto flex items-center justify-center">
            <canvas
              ref={canvasRef}
              aria-label={`${title} — Slide ${pageNum} of ${numPages || '?'}`}
              className="rounded-lg border border-slate-300 bg-white shadow-md dark:border-slate-700"
            />

            {(docLoading || pageRendering) && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg bg-slate-100/75 text-slate-700 backdrop-blur-[1px] dark:bg-slate-950/75 dark:text-slate-200">
                <Loader2 className="h-6 w-6 animate-spin text-sky-600 dark:text-sky-400" />
                <p className="font-mono text-xs font-semibold">
                  {docLoading ? 'Opening slide deck...' : `Loading slide ${pageNum} of ${numPages}...`}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subtle footer hint */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-1.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <span>Loads 1 slide at a time to stay fast on mobile &amp; slow connections</span>
        <span className="hidden font-mono sm:inline">Tip: Use ← / → arrow keys to flip slides</span>
      </div>
    </div>
  );
}
