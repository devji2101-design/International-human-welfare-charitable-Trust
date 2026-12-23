import {useEffect, useState} from 'react';
import {Copy, Check, ReceiptText, UserCheck} from 'lucide-react';
import type {DonationRecord, VolunteerRecord} from '../data/trustData';
import {
  BILINGUAL_PROGRAMS,
  PRESET_AMOUNTS,
  TRUST_CORE,
  TRUST_TEXT,
  type Lang,
} from '../data/translations';

interface SupportSectionProps {
  lang: Lang;
  selectedCauseId: string;
  suggestedAmount: number;
  activeTab: 'donate' | 'volunteer';
  onTabChange: (tab: 'donate' | 'volunteer') => void;
  onReceiptCreated: (record: DonationRecord) => void;
  savedDonations: DonationRecord[];
  onViewReceipt: (record: DonationRecord) => void;
  savedVolunteers: VolunteerRecord[];
  onVolunteerRegistered: (record: VolunteerRecord) => void;
}

export function SupportSection({
  lang,
  selectedCauseId,
  suggestedAmount,
  activeTab,
  onTabChange,
  onReceiptCreated,
  savedDonations,
  onViewReceipt,
  savedVolunteers,
  onVolunteerRegistered,
}: SupportSectionProps) {
  const t = TRUST_TEXT[lang];

  const [frequencyKey, setFrequencyKey] = useState<'oneTime' | 'monthly'>('oneTime');
  const [causeId, setCauseId] = useState<string>(selectedCauseId);
  const [amount, setAmount] = useState<number>(suggestedAmount);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pan, setPan] = useState('');
  const [paymentModeIdx, setPaymentModeIdx] = useState<number>(0);
  const [donationError, setDonationError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Volunteer form state
  const [volName, setVolName] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volCity, setVolCity] = useState('');
  const [volInterestIdx, setVolInterestIdx] = useState(0);
  const [volAvailIdx, setVolAvailIdx] = useState(0);
  const [volError, setVolError] = useState('');
  const [volSuccessMsg, setVolSuccessMsg] = useState('');

  useEffect(() => {
    setCauseId(selectedCauseId);
  }, [selectedCauseId]);

  useEffect(() => {
    if (PRESET_AMOUNTS.includes(suggestedAmount)) {
      setAmount(suggestedAmount);
      setCustomAmount('');
    } else {
      setCustomAmount(String(suggestedAmount));
      setAmount(suggestedAmount);
    }
  }, [suggestedAmount]);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Quiet fallback
    }
  };

  const resolveCauseLabel = (id: string) => {
    if (id === 'general') return t.causeGeneral;
    const match = BILINGUAL_PROGRAMS.find((p) => p.id === id);
    return match ? match.title[lang] : t.causeGeneral;
  };

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDonationError('');

    if (!effectiveAmount || effectiveAmount < 100) {
      setDonationError(t.errMinAmount);
      return;
    }
    if (!donorName.trim()) {
      setDonationError(t.errDonorName);
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      setDonationError(t.errPhone);
      return;
    }
    if (pan.trim() && !/^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$/.test(pan.trim())) {
      setDonationError(t.errPan);
      return;
    }

    const receiptNo = `IHWCT-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    const dateStr = new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const newRecord: DonationRecord = {
      receiptNo,
      date: dateStr,
      donorName: donorName.trim(),
      email: email.trim() || '—',
      phone: phone.trim(),
      pan: pan.trim() ? pan.trim().toUpperCase() : undefined,
      amount: effectiveAmount,
      frequency: frequencyKey === 'oneTime' ? t.freqOneTime : t.freqMonthly,
      cause: resolveCauseLabel(causeId),
      paymentMode: t.payModes[paymentModeIdx]?.label || 'UPI',
    };

    onReceiptCreated(newRecord);
    setDonorName('');
    setEmail('');
    setPhone('');
    setPan('');
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolError('');
    setVolSuccessMsg('');

    if (!volName.trim()) {
      setVolError(t.errVolName);
      return;
    }
    if (!volPhone.trim() || volPhone.trim().length < 10) {
      setVolError(t.errPhone);
      return;
    }
    if (!volCity.trim()) {
      setVolError(t.errVolCity);
      return;
    }

    const newVol: VolunteerRecord = {
      id: `VOL-${String(Math.floor(100 + Math.random() * 900))}`,
      date: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      name: volName.trim(),
      phone: volPhone.trim(),
      email: volEmail.trim() || '—',
      city: volCity.trim(),
      interest: t.volInterests[volInterestIdx] || t.volInterests[0],
      availability: t.volAvails[volAvailIdx] || t.volAvails[0],
    };

    onVolunteerRegistered(newVol);
    setVolSuccessMsg(t.volSuccess(newVol.name, newVol.id));
    setVolName('');
    setVolPhone('');
    setVolEmail('');
    setVolCity('');
  };

  return (
    <section
      id="donate"
      className="scroll-mt-20 border-t border-[#E2DFD7] bg-[#F2F0EB]/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs text-[#525752]">{t.supportKicker}</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#181B18]">
              {t.supportTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A4F4A]">{t.supportDesc}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.tabAria}
            className="inline-flex w-full sm:w-auto items-center bg-[#E5E2D9] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'donate'}
              onClick={() => onTabChange('donate')}
              className={`min-h-[40px] flex-1 sm:flex-none whitespace-nowrap px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'donate'
                  ? 'bg-[#FFFFFF] text-[#14532D] shadow-sm'
                  : 'text-[#4A4F4A] hover:text-[#181B18]'
              }`}
            >
              {t.tabDonate}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'volunteer'}
              onClick={() => onTabChange('volunteer')}
              className={`min-h-[40px] flex-1 sm:flex-none whitespace-nowrap px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'volunteer'
                  ? 'bg-[#FFFFFF] text-[#14532D] shadow-sm'
                  : 'text-[#4A4F4A] hover:text-[#181B18]'
              }`}
            >
              {t.tabVolunteer}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left 7 cols: Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8">
            {activeTab === 'donate' ? (
              <form onSubmit={handleDonationSubmit} className="space-y-6" noValidate>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-5">
                  <div>
                    <h3 className="text-lg font-semibold text-[#181B18]">{t.donateFormTitle}</h3>
                    <p className="text-xs text-[#525752]">{t.donateFormSub}</p>
                  </div>
                  <div className="inline-flex bg-[#F2F0EB] p-1">
                    {(['oneTime', 'monthly'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFrequencyKey(key)}
                        className={`min-h-[36px] whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          frequencyKey === key
                            ? 'bg-[#14532D] text-white'
                            : 'text-[#4A4F4A] hover:text-[#181B18]'
                        }`}
                      >
                        {key === 'oneTime' ? t.freqOneTime : t.freqMonthly}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="cause-select" className="block text-sm font-medium text-[#181B18]">
                    {t.causeLabel}
                  </label>
                  <select
                    id="cause-select"
                    value={causeId}
                    onChange={(e) => setCauseId(e.target.value)}
                    className="mt-2 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                  >
                    <option value="general">{t.causeGeneral}</option>
                    {BILINGUAL_PROGRAMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title[lang]} ({p.category[lang]})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#181B18]">{t.amountLabel}</span>
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {PRESET_AMOUNTS.map((val) => {
                      const active = !customAmount && amount === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount('');
                          }}
                          className={`min-h-[44px] border px-2 text-sm font-mono tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'border-[#14532D] bg-[#14532D] text-white'
                              : 'border-[#D4D0C7] bg-[#FFFFFF] text-[#181B18] hover:border-[#14532D]'
                          }`}
                        >
                          ₹{val.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3">
                    <input
                      type="number"
                      min={100}
                      inputMode="numeric"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder={t.customAmountPlaceholder}
                      className="min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] placeholder:text-[#767A76] focus:border-[#14532D] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="donor-name" className="block text-sm font-medium text-[#181B18]">
                      {t.nameLabel} <span className="text-[#9A3412]">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-phone" className="block text-sm font-medium text-[#181B18]">
                      {t.phoneLabel} <span className="text-[#9A3412]">*</span>
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] tabular-nums focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-sm font-medium text-[#181B18]">
                      {t.emailLabel}
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-pan" className="block text-sm font-medium text-[#181B18]">
                      {t.panLabel}
                    </label>
                    <input
                      id="donor-pan"
                      type="text"
                      maxLength={10}
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                      placeholder="ABCDE1234F"
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 font-mono text-sm uppercase text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#181B18]">{t.payModeLabel}</span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {t.payModes.map((mode, idx) => (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => setPaymentModeIdx(idx)}
                        className={`min-h-[42px] border px-3 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                          paymentModeIdx === idx
                            ? 'border-[#14532D] bg-[#ECF3EE] font-medium text-[#14532D]'
                            : 'border-[#D4D0C7] text-[#4A4F4A] hover:border-[#14532D]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {donationError && (
                  <p role="alert" className="bg-[#FDF2F2] px-4 py-3 text-sm text-[#991B1B]">
                    {donationError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center bg-[#14532D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer"
                >
                  {lang === 'hi'
                    ? `₹${Number.isFinite(effectiveAmount) ? effectiveAmount.toLocaleString('en-IN') : '0'} ${t.submitDonatePrefix}`
                    : `${t.submitDonatePrefix} ₹${Number.isFinite(effectiveAmount) ? effectiveAmount.toLocaleString('en-IN') : '0'}`}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-5" noValidate>
                <div className="border-b border-[#E2DFD7] pb-4">
                  <h3 className="text-lg font-semibold text-[#181B18]">{t.volFormTitle}</h3>
                  <p className="text-xs text-[#525752]">{t.volFormSub}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vol-name" className="block text-sm font-medium text-[#181B18]">
                      {t.nameLabel} <span className="text-[#9A3412]">*</span>
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      required
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder={t.volNamePlaceholder}
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-phone" className="block text-sm font-medium text-[#181B18]">
                      {t.phoneLabel} <span className="text-[#9A3412]">*</span>
                    </label>
                    <input
                      id="vol-phone"
                      type="tel"
                      required
                      value={volPhone}
                      onChange={(e) => setVolPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] tabular-nums focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-email" className="block text-sm font-medium text-[#181B18]">
                      {t.emailLabel}
                    </label>
                    <input
                      id="vol-email"
                      type="email"
                      value={volEmail}
                      onChange={(e) => setVolEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="vol-city" className="block text-sm font-medium text-[#181B18]">
                      {t.volCityLabel} <span className="text-[#9A3412]">*</span>
                    </label>
                    <input
                      id="vol-city"
                      type="text"
                      required
                      value={volCity}
                      onChange={(e) => setVolCity(e.target.value)}
                      placeholder={t.volCityPlaceholder}
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vol-interest" className="block text-sm font-medium text-[#181B18]">
                      {t.volInterestLabel}
                    </label>
                    <select
                      id="vol-interest"
                      value={volInterestIdx}
                      onChange={(e) => setVolInterestIdx(Number(e.target.value))}
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    >
                      {t.volInterests.map((item, idx) => (
                        <option key={idx} value={idx}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="vol-availability"
                      className="block text-sm font-medium text-[#181B18]"
                    >
                      {t.volAvailLabel}
                    </label>
                    <select
                      id="vol-availability"
                      value={volAvailIdx}
                      onChange={(e) => setVolAvailIdx(Number(e.target.value))}
                      className="mt-1.5 min-h-[44px] w-full border border-[#D4D0C7] bg-[#FAF9F6] px-3.5 text-sm text-[#181B18] focus:border-[#14532D] focus:outline-none"
                    >
                      {t.volAvails.map((item, idx) => (
                        <option key={idx} value={idx}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {volError && (
                  <p role="alert" className="bg-[#FDF2F2] px-4 py-3 text-sm text-[#991B1B]">
                    {volError}
                  </p>
                )}

                {volSuccessMsg && (
                  <div className="flex items-start gap-2.5 bg-[#ECF3EE] px-4 py-3 text-sm text-[#14532D]">
                    <UserCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{volSuccessMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center bg-[#14532D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer"
                >
                  {t.volSubmit}
                </button>
              </form>
            )}
          </div>

          {/* Right 5 cols: Official PNB UPI QR Code + Saved local history */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6">
              <h3 className="text-base font-semibold text-[#181B18]">{t.upiCardTitle}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#525752]">{t.upiCardDesc}</p>

              <div className="mt-4 overflow-hidden border border-[#E2DFD7] bg-[#FAF9F6] p-3">
                <img
                  src={TRUST_CORE.upiQrImage}
                  alt={t.upiQrAlt}
                  referrerPolicy="no-referrer"
                  className="mx-auto w-full max-w-[290px] object-contain"
                />
              </div>

              <dl className="mt-5 divide-y divide-[#E2DFD7] text-sm">
                <div className="py-3">
                  <dt className="text-xs text-[#525752]">{t.merchantLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#181B18]">{TRUST_CORE.accountName}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#525752]">{t.bankLabel}</dt>
                  <dd className="mt-0.5 text-[#181B18]">{t.bankName}</dd>
                </div>
                <div className="flex items-center justify-between gap-2 py-3">
                  <div>
                    <dt className="text-xs text-[#525752]">{t.upiIdLabel}</dt>
                    <dd className="mt-0.5 font-mono font-medium text-[#14532D]">
                      {TRUST_CORE.upiId}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('upi', TRUST_CORE.upiId)}
                    className="inline-flex min-h-[36px] items-center gap-1 border border-[#E2DFD7] px-2.5 text-xs text-[#181B18] hover:border-[#14532D] cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'upi' ? (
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
              </dl>

              <p className="mt-4 bg-[#ECF3EE] p-3 text-xs leading-relaxed text-[#14532D]">
                {t.verifiedNote}
              </p>
            </div>

            {activeTab === 'donate' && savedDonations.length > 0 && (
              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6">
                <h4 className="text-sm font-semibold text-[#181B18]">{t.savedReceiptsTitle}</h4>
                <ul className="mt-3 divide-y divide-[#E2DFD7]">
                  {savedDonations.slice(0, 4).map((item) => (
                    <li key={item.receiptNo} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#181B18]">
                          {item.donorName} · ₹{item.amount.toLocaleString('en-IN')}
                        </p>
                        <p className="font-mono text-xs text-[#525752] tabular-nums">
                          {item.receiptNo} · {item.date}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onViewReceipt(item)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <ReceiptText className="h-3.5 w-3.5" />
                        {t.viewBtn}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'volunteer' && savedVolunteers.length > 0 && (
              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6">
                <h4 className="text-sm font-semibold text-[#181B18]">{t.savedVolsTitle}</h4>
                <ul className="mt-3 divide-y divide-[#E2DFD7]">
                  {savedVolunteers.slice(0, 3).map((v) => (
                    <li key={v.id} className="py-3 text-sm">
                      <p className="font-medium text-[#181B18]">
                        {v.name} <span className="font-mono text-xs text-[#525752]">({v.id})</span>
                      </p>
                      <p className="text-xs text-[#525752]">
                        {v.interest} · {v.city} · {v.availability}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
