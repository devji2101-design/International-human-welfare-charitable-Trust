import {useEffect} from 'react';
import {X, FileCheck2} from 'lucide-react';
import {TRUST_CORE, TRUST_TEXT, type BilingualReport, type Lang} from '../data/translations';

interface ReportModalProps {
  lang: Lang;
  report: BilingualReport | null;
  onClose: () => void;
}

export function ReportModal({lang, report, onClose}: ReportModalProps) {
  const t = TRUST_TEXT[lang];

  useEffect(() => {
    if (!report) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [report, onClose]);

  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181B18]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2DFD7] pb-5">
          <div>
            <p className="text-xs text-[#525752]">
              {t.reportModalKicker} · {report.year}
            </p>
            <h3
              id="report-modal-title"
              className="mt-1 font-display text-2xl font-normal text-[#181B18]"
            >
              {report.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E2DFD7] text-[#181B18] transition-colors hover:bg-[#14532D] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#E2DFD7] pb-6">
          <div>
            <dt className="text-xs text-[#525752]">{t.reportStatus}</dt>
            <dd className="mt-1 font-mono text-base font-medium text-[#181B18]">
              {report.status[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#525752]">{t.reportTaxDue}</dt>
            <dd className="mt-1 font-mono text-base font-medium text-[#14532D] tabular-nums">
              {report.taxDue[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#525752]">{t.reportFiledDate}</dt>
            <dd className="mt-1 text-base font-medium text-[#181B18] tabular-nums">
              {report.filedDate[lang]}
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-[#181B18]">{t.reportHighlights}</h4>
          <ul className="mt-3 space-y-2.5">
            {report.highlights[lang].map((item, idx) => (
              <li key={idx} className="flex items-baseline gap-3 text-sm text-[#3A3F3A]">
                <span className="font-mono text-xs text-[#785328] tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-start gap-3 bg-[#F2F0EB] p-4 text-xs leading-relaxed text-[#3A3F3A]">
          <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
          <div>
            <p className="font-medium text-[#181B18]">{report.auditorNote[lang]}</p>
            <p className="mt-1">
              {t.name} · PAN: {TRUST_CORE.panNumber}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] border border-[#181B18] px-5 py-2 text-sm font-medium text-[#181B18] transition-colors hover:bg-[#181B18] hover:text-white cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
