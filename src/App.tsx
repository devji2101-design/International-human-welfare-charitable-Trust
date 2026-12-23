import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Check, Copy, Download, FileText, MapPin, Phone, Clock} from 'lucide-react';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {ProgramModal} from './components/ProgramModal';
import {ReportModal} from './components/ReportModal';
import {ReceiptModal} from './components/ReceiptModal';
import {SupportSection} from './components/SupportSection';
import type {DonationRecord, VolunteerRecord} from './data/trustData';
import {
  BILINGUAL_PROGRAMS,
  BILINGUAL_REPORTS,
  BILINGUAL_TRUSTEES,
  TRUST_CORE,
  TRUST_TEXT,
  type BilingualProgram,
  type BilingualReport,
  type Lang,
} from './data/translations';

const DONATIONS_KEY = 'ihwct_saved_donations';
const VOLUNTEERS_KEY = 'ihwct_saved_volunteers';
const LANG_KEY = 'ihwct_lang';

type CategoryFilter = 'all' | 'education' | 'health' | 'food' | 'women';

function loadStored<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'hi';
    } catch {
      return 'hi';
    }
  });

  const t = TRUST_TEXT[lang];

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [activeProgram, setActiveProgram] = useState<BilingualProgram | null>(null);
  const [activeReport, setActiveReport] = useState<BilingualReport | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<DonationRecord | null>(null);
  const [supportTab, setSupportTab] = useState<'donate' | 'volunteer'>('donate');
  const [supportCauseId, setSupportCauseId] = useState<string>('general');
  const [suggestedAmount, setSuggestedAmount] = useState<number>(1100);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [savedDonations, setSavedDonations] = useState<DonationRecord[]>(() =>
    loadStored<DonationRecord>(DONATIONS_KEY)
  );
  const [savedVolunteers, setSavedVolunteers] = useState<VolunteerRecord[]>(() =>
    loadStored<VolunteerRecord>(VOLUNTEERS_KEY)
  );

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = lang;
    document.title = t.name;
  }, [lang, t.name]);

  useEffect(() => {
    try {
      localStorage.setItem(DONATIONS_KEY, JSON.stringify(savedDonations));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedDonations]);

  useEffect(() => {
    try {
      localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(savedVolunteers));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedVolunteers]);

  const categoryTabs: {key: CategoryFilter; label: string}[] = [
    {key: 'all', label: t.filterAll},
    {key: 'education', label: lang === 'hi' ? 'शिक्षा' : 'Education'},
    {key: 'health', label: lang === 'hi' ? 'स्वास्थ्य' : 'Health'},
    {key: 'food', label: lang === 'hi' ? 'अन्न सेवा' : 'Food Service'},
    {key: 'women', label: lang === 'hi' ? 'महिला स्वावलंबन' : 'Women Empowerment'},
  ];

  const filteredPrograms = useMemo(() => {
    if (selectedCategory === 'all') return BILINGUAL_PROGRAMS;
    return BILINGUAL_PROGRAMS.filter((p) => p.categoryKey === selectedCategory);
  }, [selectedCategory]);

  const scrollToDonate = (causeId = 'general', amount = 1100) => {
    setSupportTab('donate');
    setSupportCauseId(causeId);
    setSuggestedAmount(amount);
    document.getElementById('donate')?.scrollIntoView({behavior: 'smooth'});
  };

  const scrollToVolunteer = () => {
    setSupportTab('volunteer');
    document.getElementById('donate')?.scrollIntoView({behavior: 'smooth'});
  };

  const handleCopyReg = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const toggleLang = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#181B18]">
      <Header lang={lang} onToggleLang={toggleLang} onDonateClick={() => scrollToDonate()} />

      <main>
        {/* HERO SECTION */}
        <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#525752]">{t.heroKicker}</p>

              <h1 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.24] text-[#181B18]">
                {t.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-[16px] leading-[1.75] text-[#4A4F4A]">
                <strong className="font-semibold text-[#181B18]">{t.heroBodyPrefix}</strong>{' '}
                {t.heroBodySuffix}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToDonate()}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#14532D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer whitespace-nowrap"
                >
                  {t.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#programs"
                  className="inline-flex min-h-[46px] items-center px-2 text-sm font-medium text-[#181B18] underline decoration-[#B5AFA2] underline-offset-8 transition-colors hover:text-[#14532D] hover:decoration-[#14532D] whitespace-nowrap"
                >
                  {t.heroSecondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full overflow-hidden border border-[#E2DFD7] bg-[#F2F0EB]">
                <ResilientImage
                  src={TRUST_CORE.heroImage}
                  alt={t.heroImageAlt}
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                  fallbackLabel={t.name}
                />
              </figure>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[#E2DFD7] py-7 lg:mt-14 lg:grid-cols-4 lg:gap-8">
            {t.impactMetrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-2xl sm:text-3xl font-medium text-[#14532D] tabular-nums">
                  {metric.value}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#181B18]">{metric.label}</dd>
                <dd className="text-xs text-[#525752]">{metric.context}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* PROGRAMS / INITIATIVES SECTION */}
        <section id="programs" className="scroll-mt-20 py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs text-[#525752]">{t.programsKicker}</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#181B18]">
                  {t.programsTitle}
                </h2>
              </div>

              <div
                role="tablist"
                aria-label={t.filterAria}
                className="flex flex-wrap items-center gap-1 bg-[#F2F0EB] p-1"
              >
                {categoryTabs.map((cat) => {
                  const active = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FFFFFF] text-[#14532D] shadow-sm'
                          : 'text-[#4A4F4A] hover:text-[#181B18]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredPrograms.map((program) => (
                <article
                  key={program.id}
                  className="group flex flex-col border border-[#E2DFD7] bg-[#FFFFFF] transition-colors hover:border-[#B9C6BC]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F0EB]">
                    <ResilientImage
                      src={program.image}
                      alt={program.imageAlt[lang]}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      fallbackLabel={program.title[lang]}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-[#525752]">
                      <span className="font-mono tabular-nums">{program.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.category[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{program.beneficiaries[lang]}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-normal text-[#181B18]">
                      {program.title[lang]}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#4A4F4A]">
                      {program.summary[lang]}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E2DFD7] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveProgram(program)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#181B18] transition-colors hover:text-[#14532D] cursor-pointer whitespace-nowrap"
                      >
                        {t.readMore}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToDonate(program.id, program.suggestedAmount)}
                        className="min-h-[40px] text-sm font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 transition-colors hover:decoration-[#14532D] cursor-pointer whitespace-nowrap"
                      >
                        {t.supportShort}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT, ROUND EMBLEM, LEADERSHIP & TESTIMONIALS */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-[#E2DFD7] bg-[#FFFFFF] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <figure className="overflow-hidden border border-[#E2DFD7] bg-[#F2F0EB]">
              <ResilientImage
                src={TRUST_CORE.campusImage}
                alt={t.campusImageAlt}
                className="aspect-[16/9] w-full object-cover max-h-[520px]"
                fallbackLabel={t.name}
              />
              <figcaption className="border-t border-[#E2DFD7] bg-[#FAF9F6] px-4 py-2.5 text-xs text-[#525752]">
                {t.campusCaption}
              </figcaption>
            </figure>

            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs text-[#525752]">{t.aboutKicker}</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#181B18]">
                  {t.aboutTitle}
                </h2>
                <div className="mt-6 max-w-2xl space-y-4 text-[16px] leading-[1.8] text-[#353A35]">
                  <p>{t.aboutP1}</p>
                  <p>{t.aboutP2}</p>
                </div>

                <blockquote className="mt-8 border-y border-[#E2DFD7] py-6 font-display text-xl sm:text-2xl italic leading-relaxed text-[#181B18]">
                  {t.aboutQuote}
                </blockquote>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center border border-[#E2DFD7] bg-[#FAF9F6] p-8 text-center">
                <img
                  src={TRUST_CORE.logo}
                  alt={t.emblemAlt}
                  referrerPolicy="no-referrer"
                  className="h-44 w-44 rounded-full object-cover mix-blend-multiply"
                />
                <h3 className="mt-5 font-display text-xl font-normal text-[#181B18]">
                  {t.emblemTitle}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#525752]">
                  {t.emblemDesc}
                </p>
                <a
                  href={TRUST_CORE.logo}
                  download="IHWCT-Round-Logo.jpg"
                  className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#14532D] px-5 py-2 text-xs font-medium text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.emblemDownload}
                </a>
              </div>
            </div>

            {/* Leadership: President Spotlight + Secretary & Trustees */}
            <div className="mt-16 border-t border-[#E2DFD7] pt-12">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs text-[#525752]">{t.leadershipKicker}</p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-normal text-[#181B18]">
                    {t.leadershipTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={scrollToVolunteer}
                  className="self-start sm:self-auto text-sm font-medium text-[#14532D] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {t.volunteerLink}
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
                {BILINGUAL_TRUSTEES.slice(0, 1).map((president) => (
                  <div
                    key={president.name.en}
                    className="md:col-span-8 flex flex-col sm:flex-row sm:items-center gap-6 border border-[#E2DFD7] bg-[#FAF9F6] p-6 sm:p-8"
                  >
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-[#14532D]/20 bg-[#EFECE6]">
                      <ResilientImage
                        src={president.photo || TRUST_CORE.logo}
                        alt={`${president.name[lang]} — ${t.presidentLabel}`}
                        className="h-full w-full object-cover object-top"
                        fallbackLabel={president.name[lang]}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#14532D]">{president.role[lang]}</p>
                      <h4 className="mt-1 font-display text-2xl sm:text-3xl font-normal text-[#181B18]">
                        {president.name[lang]}
                      </h4>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A4F4A]">
                        {president.bio[lang]}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="md:col-span-4 flex flex-col justify-center border border-[#E2DFD7] bg-[#FFFFFF] p-6 text-sm text-[#4A4F4A]">
                  <p className="text-xs font-medium text-[#525752]">{t.officeHeading}</p>
                  <p className="mt-2 font-medium text-[#181B18]">{t.address}</p>
                  <p className="mt-2 text-xs text-[#525752]">{t.officePost}</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {BILINGUAL_TRUSTEES.slice(1).map((trustee, idx) => (
                  <div key={trustee.name.en} className="border-t border-[#E2DFD7] pt-5">
                    <p className="font-mono text-xs text-[#785328] tabular-nums">0{idx + 1}</p>
                    <h4 className="mt-2 font-display text-xl font-normal text-[#181B18]">
                      {trustee.name[lang]}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[#14532D]">
                      {trustee.role[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A4F4A]">
                      {trustee.bio[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2DFD7] pt-12 md:grid-cols-2">
              {t.testimonials.map((item) => (
                <figure key={item.name} className="bg-[#FAF9F6] border border-[#E2DFD7] p-6 sm:p-7">
                  <blockquote className="text-[15px] leading-relaxed text-[#292D29]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-[#E2DFD7] pt-4 text-xs">
                    <span className="font-semibold text-[#181B18]">{item.name}</span>
                    <span className="mx-2 text-[#9CA39C]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#525752]">{item.role}</span>
                    <span className="mx-2 text-[#9CA39C]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#525752]">{item.location}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSPARENCY & COMPLIANCE SECTION */}
        <section
          id="transparency"
          className="scroll-mt-20 border-t border-[#E2DFD7] bg-[#FAF9F6] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs text-[#525752]">{t.transKicker}</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#181B18]">
                {t.transTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A4F4A]">{t.transDesc}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-6 border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-8">
                <h3 className="text-base font-semibold text-[#181B18]">{t.regCardTitle}</h3>
                <dl className="mt-5 divide-y divide-[#E2DFD7] text-sm">
                  {t.regRows.map((row) => (
                    <div key={row.key} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="min-w-0">
                        <dt className="text-xs text-[#525752]">{row.label}</dt>
                        <dd className="mt-0.5 font-mono text-sm font-medium text-[#181B18] tabular-nums">
                          {row.val}
                        </dd>
                        <dd className="mt-0.5 text-[11px] text-[#525752]">{row.note}</dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyReg(row.key, row.val)}
                        aria-label={`${row.label} ${t.copy}`}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 border border-[#E2DFD7] px-2.5 text-xs text-[#4A4F4A] transition-colors hover:border-[#14532D] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#14532D]" /> {t.copied}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> {t.copy}
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#181B18]">{t.allocationTitle}</h3>
                    <span className="text-xs text-[#525752]">{t.allocationSub}</span>
                  </div>

                  <div
                    className="mt-5 flex h-4 w-full overflow-hidden bg-[#F2F0EB]"
                    aria-label={t.allocationAria}
                  >
                    {t.allocations.map((item) => (
                      <div
                        key={item.label}
                        className={item.colorClass}
                        style={{width: `${item.percent}%`}}
                        title={`${item.label}: ${item.percent}%`}
                      />
                    ))}
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                    {t.allocations.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-2">
                        <dt className="flex items-center gap-2 text-[#3A3F3A]">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 ${item.colorClass}`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </dt>
                        <dd className="font-mono font-medium text-[#181B18] tabular-nums">
                          {item.percent}%
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-8">
                  <h3 className="text-base font-semibold text-[#181B18]">{t.itrListTitle}</h3>
                  <ul className="mt-4 divide-y divide-[#E2DFD7]">
                    {BILINGUAL_REPORTS.map((report) => (
                      <li
                        key={report.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#181B18]">{report.title[lang]}</p>
                          <p className="text-xs text-[#525752] tabular-nums">
                            {t.itrDateLabel}: {report.filedDate[lang]} · {t.itrTaxLabel}:{' '}
                            {report.taxDue[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveReport(report)}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-[#E2DFD7] px-3.5 text-xs font-medium text-[#14532D] transition-colors hover:border-[#14532D] hover:bg-[#ECF3EE] cursor-pointer whitespace-nowrap"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.viewSummary}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DONATION & VOLUNTEER WORKSPACE */}
        <SupportSection
          lang={lang}
          selectedCauseId={supportCauseId}
          suggestedAmount={suggestedAmount}
          activeTab={supportTab}
          onTabChange={setSupportTab}
          onReceiptCreated={(record) => {
            setSavedDonations((prev) => [record, ...prev]);
            setActiveReceipt(record);
          }}
          savedDonations={savedDonations}
          onViewReceipt={setActiveReceipt}
          savedVolunteers={savedVolunteers}
          onVolunteerRegistered={(vol) => {
            setSavedVolunteers((prev) => [vol, ...prev]);
          }}
        />
      </main>

      {/* FOOTER */}
      <footer id="contact" className="scroll-mt-20 border-t border-[#E2DFD7] bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={TRUST_CORE.logo}
                  alt={t.emblemAlt}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-lg font-normal text-[#181B18]">{t.name}</p>
                  <p className="text-xs text-[#525752]">{t.altName}</p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4A4F4A]">{t.tagline}</p>
              <a
                href={TRUST_CORE.logo}
                download="IHWCT-Round-Logo.jpg"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t.footerDownloadLogo}
              </a>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-[#181B18]">{t.footerLinksTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4A4F4A]">
                <li>
                  <a href="#about" className="hover:text-[#14532D]">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-[#14532D]">
                    {t.nav.programs}
                  </a>
                </li>
                <li>
                  <a href="#transparency" className="hover:text-[#14532D]">
                    {t.nav.transparency}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToDonate()}
                    className="hover:text-[#14532D] cursor-pointer"
                  >
                    {t.footerDonateLink}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={scrollToVolunteer}
                    className="hover:text-[#14532D] cursor-pointer"
                  >
                    {t.footerVolunteerLink}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-[#181B18]">{t.footerContactTitle}</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#4A4F4A]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <span>{t.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <a
                    href={`tel:${TRUST_CORE.phone.replace(/\s+/g, '')}`}
                    className="tabular-nums hover:text-[#14532D]"
                  >
                    {TRUST_CORE.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <span>{t.officeHours}</span>
                </li>
                <li className="pt-1 text-xs text-[#525752]">
                  {t.presidentLabel}:{' '}
                  <span className="font-medium text-[#181B18]">{t.presidentName}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#E2DFD7] pt-6 text-xs text-[#525752] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {t.name} · {t.footerCopyright}
            </p>
            <p className="font-mono tabular-nums">{t.footerRegLine}</p>
          </div>
        </div>
      </footer>

      <ProgramModal
        lang={lang}
        program={activeProgram}
        onClose={() => setActiveProgram(null)}
        onSupportProgram={(prog) => {
          setActiveProgram(null);
          scrollToDonate(prog.id, prog.suggestedAmount);
        }}
      />
      <ReportModal lang={lang} report={activeReport} onClose={() => setActiveReport(null)} />
      <ReceiptModal lang={lang} record={activeReceipt} onClose={() => setActiveReceipt(null)} />
    </div>
  );
}
