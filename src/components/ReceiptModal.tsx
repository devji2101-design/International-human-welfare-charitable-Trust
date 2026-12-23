import {useEffect, useState} from 'react';
import {X, Printer, Check, Copy} from 'lucide-react';
import type {DonationRecord} from '../data/trustData';
import {TRUST_CORE, TRUST_TEXT, type Lang} from '../data/translations';

interface ReceiptModalProps {
  lang: Lang;
  record: DonationRecord | null;
  onClose: () => void;
}

export function ReceiptModal({lang, record, onClose}: ReceiptModalProps) {
  const [copied, setCopied] = useState(false);
  const t = TRUST_TEXT[lang];

  useEffect(() => {
    if (!record) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [record, onClose]);

  if (!record) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(record.receiptNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored quietly
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181B18]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
      onClick={onClose}
    >
      <div
        id="printable-receipt"
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print absolute right-4 top-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-10 w-10 items-center justify-center border border-[#E2DFD7] text-[#181B18] transition-colors hover:bg-[#14532D] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Receipt Header */}
        <div className="flex flex-col items-center border-b border-[#E2DFD7] pb-6 text-center">
          <img
            src={TRUST_CORE.logo}
            alt={t.emblemAlt}
            referrerPolicy="no-referrer"
            className="h-20 w-20 rounded-full object-cover"
          />
          <h3
            id="receipt-modal-title"
            className="mt-3 font-display text-2xl font-normal text-[#181B18]"
          >
            {t.receiptTitle}
          </h3>
          <p className="text-xs text-[#525752]">{t.altName}</p>
          <p className="mt-1 text-xs text-[#525752]">
            PAN: {TRUST_CORE.panNumber} · 80G: {TRUST_CORE.section80G}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 bg-[#ECF3EE] px-4 py-3 text-sm">
          <span className="font-medium text-[#14532D]">{t.receiptRecorded}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="no-print inline-flex items-center gap-1.5 font-mono text-xs text-[#14532D] hover:underline cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t.copied : record.receiptNo}
          </button>
        </div>

        <dl className="mt-6 divide-y divide-[#E2DFD7] text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#525752]">{t.receiptNo}</dt>
            <dd className="font-mono font-medium text-[#181B18] tabular-nums">{record.receiptNo}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#525752]">{t.receiptDate}</dt>
            <dd className="text-[#181B18] tabular-nums">{record.date}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#525752]">{t.receiptDonor}</dt>
            <dd className="font-medium text-[#181B18]">{record.donorName}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#525752]">{t.receiptCause}</dt>
            <dd className="text-[#181B18]">{record.cause}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#525752]">{t.receiptType}</dt>
            <dd className="text-[#181B18]">
              {record.frequency} · {record.paymentMode}
            </dd>
          </div>
          {record.pan && (
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#525752]">{t.receiptPan}</dt>
              <dd className="font-mono text-[#181B18]">{record.pan}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 py-4">
            <dt className="font-semibold text-[#181B18]">{t.receiptTotal}</dt>
            <dd className="font-mono text-xl font-medium text-[#14532D] tabular-nums">
              ₹{record.amount.toLocaleString('en-IN')}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-[#525752]">{t.receiptNote}</p>

        <div className="no-print mt-6 flex flex-col gap-3 border-t border-[#E2DFD7] pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {t.receiptPrint}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] border border-[#E2DFD7] px-5 py-2 text-sm font-medium text-[#181B18] transition-colors hover:bg-[#F2F0EB] cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
