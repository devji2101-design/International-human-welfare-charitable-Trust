import {useEffect} from 'react';
import {X, MapPin, Users, Calendar, ArrowRight} from 'lucide-react';
import {TRUST_TEXT, type BilingualProgram, type Lang} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface ProgramModalProps {
  lang: Lang;
  program: BilingualProgram | null;
  onClose: () => void;
  onSupportProgram: (program: BilingualProgram) => void;
}

export function ProgramModal({lang, program, onClose, onSupportProgram}: ProgramModalProps) {
  const t = TRUST_TEXT[lang];

  useEffect(() => {
    if (!program) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181B18]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[#FFFFFF] border border-[#E2DFD7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2F0EB]">
          <ResilientImage
            src={program.image}
            alt={program.imageAlt[lang]}
            className="h-full w-full object-cover"
            fallbackLabel={program.title[lang]}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-[#FFFFFF]/95 text-[#181B18] border border-[#E2DFD7] transition-colors hover:bg-[#14532D] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525752]">
            <span>
              {program.index}. {t.modalProgramLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{program.category[lang]}</span>
          </div>

          <h3
            id="program-modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#181B18]"
          >
            {program.title[lang]}
          </h3>
          <p className="mt-1 text-sm text-[#525752]">{program.subtitle[lang]}</p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E2DFD7] py-4 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#525752]">{t.modalLocation}</dt>
                <dd className="text-sm font-medium text-[#181B18]">{program.location[lang]}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#525752]">{t.modalBeneficiaries}</dt>
                <dd className="text-sm font-medium text-[#181B18] tabular-nums">
                  {program.beneficiaries[lang]}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#525752]">{t.modalSchedule}</dt>
                <dd className="text-sm font-medium text-[#181B18]">{program.schedule[lang]}</dd>
              </div>
            </div>
          </dl>

          <p className="mt-6 text-[15px] leading-relaxed text-[#2D312D]">
            {program.fullDescription[lang]}
          </p>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#181B18]">{t.modalObjectives}</h4>
            <ul className="mt-3 space-y-2.5">
              {program.objectives[lang].map((item, idx) => (
                <li key={idx} className="flex items-baseline gap-3 text-sm text-[#3A3F3A]">
                  <span className="font-mono text-xs text-[#785328] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#E2DFD7] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-[#525752]">{t.modalSuggestedAmount}</p>
              <p className="font-mono text-lg font-medium text-[#181B18] tabular-nums">
                ₹{program.suggestedAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSupportProgram(program)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer whitespace-nowrap"
            >
              {t.modalSupportBtn}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
