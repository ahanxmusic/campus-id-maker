import { useRef, useState } from 'react';
import { RotateCw, Download, FileText, Printer, Columns2, Layers, Loader2 } from 'lucide-react';
import { IDCardFront, IDCardBack } from './IDCardRenderer';
import { exportCardAsPng, exportCardAsPdf } from '../utils/exportCard';
import { CR80_DIMENSIONS } from '../utils/cardDefaults';

export default function LiveIDCardPreview({
  card,
  showExportControls = true,
  compact = false,
}) {
  const [side, setSide] = useState('front'); // 'front' | 'back'
  const [viewMode, setViewMode] = useState('flip'); // 'flip' | 'both'
  const [exporting, setExporting] = useState('');
  const [exportError, setExportError] = useState('');

  const frontExportRef = useRef(null);
  const backExportRef = useRef(null);

  const handlePngExport = async (targetSide) => {
    try {
      setExportError('');
      setExporting(`png-${targetSide}`);
      await exportCardAsPng(
        frontExportRef.current,
        backExportRef.current,
        card?.fullName || 'student-id',
        targetSide
      );
    } catch (err) {
      setExportError(err.message || 'PNG export failed.');
    } finally {
      setExporting('');
    }
  };

  const handlePdfExport = async () => {
    try {
      setExportError('');
      setExporting('pdf');
      await exportCardAsPdf(
        frontExportRef.current,
        backExportRef.current,
        card?.fullName || 'student-id'
      );
    } catch (err) {
      setExportError(err.message || 'PDF export failed.');
    } finally {
      setExporting('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isFlipped = side === 'back';

  return (
    <div className="w-full">
      {/* Controls Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setViewMode('flip');
              setSide('front');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              viewMode === 'flip' && side === 'front'
                ? 'bg-white text-[#0F2557] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Front Side
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('flip');
              setSide('back');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              viewMode === 'flip' && side === 'back'
                ? 'bg-white text-[#0F2557] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Back Side
          </button>
          {!compact && (
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'both' ? 'flip' : 'both')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'both'
                  ? 'bg-white text-[#0F2557] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              Both
            </button>
          )}
        </div>

        {viewMode === 'flip' && (
          <button
            type="button"
            onClick={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Flip Card
          </button>
        )}
      </div>

      {/* Interactive Preview Stage */}
      <div className="no-print flex flex-col items-center justify-center">
        {viewMode === 'flip' ? (
          <div className="w-full flex justify-center overflow-x-auto py-2">
            <div
              className="perspective-1200 shrink-0 origin-top transition-transform duration-300"
              style={{
                width: `${CR80_DIMENSIONS.canvasWidth}px`,
                height: `${CR80_DIMENSIONS.canvasHeight}px`,
              }}
            >
              <div
                onClick={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
                title="Click card to flip"
                className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-out cursor-pointer drop-shadow-xl ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="absolute inset-0 backface-hidden">
                  <IDCardFront card={card} />
                </div>
                <div className="absolute inset-0 backface-hidden rotate-y-180">
                  <IDCardBack card={card} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-4 overflow-x-auto py-2">
            <div className="drop-shadow-lg shrink-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5 text-center">
                Front Side (CR80: 85.60 × 53.98 mm)
              </div>
              <IDCardFront card={card} />
            </div>
            <div className="drop-shadow-lg shrink-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5 text-center">
                Back Side (QR Verification)
              </div>
              <IDCardBack card={card} />
            </div>
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          <span>Standard CR80 Size: 85.60 × 53.98 mm • Click card to flip</span>
        </div>
      </div>

      {/* Export Buttons */}
      {showExportControls && (
        <div className="no-print mt-5 pt-4 border-t border-slate-200 space-y-2.5">
          {exportError && (
            <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {exportError}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              disabled={Boolean(exporting)}
              onClick={() => handlePngExport('front')}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-blue-300 transition-all cursor-pointer disabled:opacity-50"
            >
              {exporting === 'png-front' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-blue-600" />
              )}
              Front PNG
            </button>

            <button
              type="button"
              disabled={Boolean(exporting)}
              onClick={() => handlePngExport('both')}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-blue-50 border border-blue-200 text-blue-800 hover:bg-blue-100 transition-all cursor-pointer disabled:opacity-50"
            >
              {exporting === 'png-both' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-blue-700" />
              )}
              Full PNG
            </button>

            <button
              type="button"
              disabled={Boolean(exporting)}
              onClick={handlePdfExport}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#0F2557] text-white hover:bg-[#1E3A8A] shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {exporting === 'pdf' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileText className="w-3.5 h-3.5" />
              )}
              CR80 PDF
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-blue-300 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-slate-700" />
              Print Card
            </button>
          </div>
        </div>
      )}

      {/* Off-screen un-transformed nodes used strictly for crisp high-DPI PNG & PDF export */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] pointer-events-none opacity-100"
      >
        <div ref={frontExportRef}>
          <IDCardFront card={card} />
        </div>
        <div ref={backExportRef}>
          <IDCardBack card={card} />
        </div>
      </div>

      {/* Print-only CR80 physical sheet */}
      <div className="hidden print-only-sheet">
        <div className="cr80-print-card">
          <IDCardFront card={card} />
        </div>
        <div className="cr80-print-card">
          <IDCardBack card={card} />
        </div>
      </div>
    </div>
  );
}
