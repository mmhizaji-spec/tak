import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { checkSmsGatewayHealth } from '../services/appConfigService';
import { extractIranianMobileSuffix, toEnglishDigits, toPersianDigits } from '../utils/formatters';

interface MobileOtpLoginModalProps {
  reasonText: string;
  smsGatewayHealthy: boolean;
  onToggleSmsHealthForTest: (healthy: boolean) => void;
  onClose: () => void;
  onVerified: (fullPhone: string) => void;
}

type Step = 'phone' | 'bale-question' | 'otp';

export const MobileOtpLoginModal: React.FC<MobileOtpLoginModalProps> = ({
  reasonText,
  smsGatewayHealthy,
  onToggleSmsHealthForTest,
  onClose,
  onVerified,
}) => {
  const [step, setStep] = useState<Step>('phone');
  const [suffix, setSuffix] = useState<string>(''); // 9 digits after "09"
  const [channel, setChannel] = useState<'sms' | 'bale'>('sms');
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '']);
  const [generatedCode, setGeneratedCode] = useState<string>('4829');
  const [error, setError] = useState<string | null>(null);
  const [baleHelpExpanded, setBaleHelpExpanded] = useState(false);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const fullDisplayPhone = `09${suffix}`;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const val = e.target.value;
    // Always extract 9 digits after 09 cleanly, even if user pastes 09... or +98...
    if (val.length > 9 || val.startsWith('09') || val.startsWith('+98') || val.startsWith('۹')) {
      setSuffix(extractIranianMobileSuffix(val));
    } else {
      setSuffix(toEnglishDigits(val).replace(/\D/g, '').slice(0, 9));
    }
  };

  const handlePhonePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    setError(null);
    setSuffix(extractIranianMobileSuffix(pasted));
  };

  const startOtpFlow = async () => {
    if (suffix.length !== 9) {
      setError('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثال: ۰۹۱۹۶۰۷۰۷۱۸).');
      return;
    }

    setError(null);
    setCheckingHealth(true);
    const health = await checkSmsGatewayHealth(smsGatewayHealthy);
    setCheckingHealth(false);

    const newCode = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedCode(newCode);
    setOtpDigits(['', '', '', '']);

    if (health.healthy) {
      setChannel('sms');
      setStep('otp');
    } else {
      // Health check failed -> Activate Bale fallback question
      setChannel('bale');
      setStep('bale-question');
    }
  };

  const handleOtpInput = (idx: number, raw: string) => {
    setError(null);
    const digit = toEnglishDigits(raw).replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);

    if (digit && idx < 3) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length !== 4) {
      setError('لطفاً هر ۴ رقم کد تایید را وارد کنید.');
      return;
    }
    if (entered !== generatedCode) {
      setError(`کد وارد شده صحیح نیست. (کد آزمایشی فعلی: ${toPersianDigits(generatedCode)})`);
      return;
    }
    onVerified(`09${suffix}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#16192B] text-[#141625] dark:text-white border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
      >
        {/* Modal Top Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
              alt="ورود به تک‌سایز"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-base font-extrabold">ورود سریع با موبایل</h2>
              <p className="text-[11px] opacity-65">فقط شماره‌های ایران (شروع با ۰۹)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره ورود"
            className="w-9 h-9 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Context Reason */}
        <div className="mb-5 rounded-2xl bg-slate-100 dark:bg-white/8 px-3.5 py-2.5 text-xs leading-relaxed">
          {reasonText}
        </div>

        {/* STEP 1: IRANIAN MOBILE INPUT (09 LOCKED) */}
        {step === 'phone' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-2">شماره موبایل</label>
              <div
                dir="ltr"
                className="flex items-center rounded-2xl border-2 border-slate-200 dark:border-white/15 focus-within:border-[#F0142F] bg-slate-50 dark:bg-[#11121F] px-3.5 h-12 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                <span className="font-mono text-base font-extrabold text-[#F0142F] select-none pr-1">
                  09
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoFocus
                  value={suffix}
                  onChange={handlePhoneChange}
                  onPaste={handlePhonePaste}
                  placeholder="196070718"
                  className="flex-1 bg-transparent font-mono text-base font-bold tracking-wider focus:outline-none text-[#141625] dark:text-white placeholder:text-slate-400/60"
                />
              </div>
              <p className="text-[11px] opacity-65 mt-1.5">
                شروع شماره با «۰۹» ثابت است؛ حتی اگر شماره با +۹۸ یا ۰۹ پیست کنید خودکار تنظیم می‌شود.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-[#F0142F]/12 text-[#F0142F] text-xs font-semibold">
                {error}
              </div>
            )}

            <button
              type="button"
              disabled={checkingHealth}
              onClick={startOtpFlow}
              className="w-full h-12 rounded-xl bg-[#F0142F] hover:bg-[#d81129] disabled:opacity-60 text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>{checkingHealth ? 'در حال بررسی سرویس ارسال کد...' : 'ارسال کد تایید ۴ رقمی'}</span>
            </button>

            {/* Gateway Health Simulator Toggle for Testing Both SMS & Bale Fallback */}
            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px]">
              <span className="opacity-70">وضعیت هلث‌چک درگاه پیامک:</span>
              <button
                type="button"
                onClick={() => onToggleSmsHealthForTest(!smsGatewayHealthy)}
                className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-colors ${
                  smsGatewayHealthy
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                }`}
              >
                {smsGatewayHealthy ? 'سالم (حالت پیامک)' : 'از کار افتاده (فالبک بله)'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: BALE FALLBACK QUESTION WHEN SMS HEALTH CHECK FAILS */}
        {step === 'bale-question' && (
          <div className="space-y-4">
            <div className="rounded-2xl p-4 bg-amber-500/12 border border-amber-500/30 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <div className="font-extrabold text-amber-600 dark:text-amber-400 mb-1">
                  اختلال موقت در سرویس پیامک
                </div>
                <p className="opacity-85">
                  هلث‌چک درگاه پیامک پاسخ نداد؛ برای اینکه معطل نشوید، ارسال کد رایگان از طریق{' '}
                  <strong>پیام‌رسان بله</strong> فعال شده است.
                </p>
              </div>
            </div>

            <div className="text-center py-2">
              <h3 className="text-base font-extrabold mb-1">آیا پیام‌رسان «بله» روی گوشی داری؟</h3>
              <p className="text-xs opacity-70">
                کد ۴ رقمی برای شماره <span dir="ltr" className="font-mono font-bold">{fullDisplayPhone}</span> در بله ارسال می‌شود.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setChannel('bale');
                  setStep('otp');
                }}
                className="h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer transition-colors"
              >
                بله، دارم (دریافت در بله)
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleSmsHealthForTest(true);
                  setChannel('sms');
                  setStep('otp');
                }}
                className="h-12 rounded-xl border border-slate-300 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold cursor-pointer transition-colors"
              >
                ندارم (تلاش مجدد با پیامک)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStep('phone')}
              className="w-full text-xs text-slate-400 hover:text-[#F0142F] cursor-pointer pt-1"
            >
              تغییر شماره موبایل
            </button>
          </div>
        )}

        {/* STEP 3: 4-DIGIT OTP INPUT (SMS OR BALE GUIDE) */}
        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="inline-flex items-center gap-1 text-slate-400 hover:text-[#F0142F] cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>اصلاح شماره</span>
              </button>
              <span dir="ltr" className="font-mono font-bold">
                {fullDisplayPhone}
              </span>
            </div>

            {channel === 'bale' ? (
              /* Bale Messenger Visual Guide Card */
              <div className="rounded-2xl p-4 bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    <MessageSquare className="w-4 h-4" />
                    <span>راهنمای خواندن کد در پیام‌رسان بله</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setBaleHelpExpanded((v) => !v)}
                    className="text-[11px] font-bold underline cursor-pointer"
                  >
                    {baleHelpExpanded ? 'بستن تصویر راهنما' : 'نمایش تصویر نمونه'}
                  </button>
                </div>

                <p className="text-xs leading-relaxed opacity-85">
                  پیام‌رسان <strong>بله</strong> را باز کنید؛ پیامی شبیه کادر زیر از بازوی رسمی{' '}
                  <strong>تک‌سایز</strong> آمده است. کد ۴ رقمی آن را اینجا وارد کنید:
                </p>

                {/* Simulated Bale Message Preview ("یک چیزی شبیه این عکس میبینی") */}
                <div className="rounded-xl bg-white dark:bg-[#11121F] border border-emerald-500/25 p-3 text-xs shadow-sm">
                  <div className="flex items-center justify-between mb-1.5 pb-1.5 border-b border-current/10">
                    <div className="flex items-center gap-2">
                      <img
                        src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                        alt="تک‌سایز در بله"
                        referrerPolicy="no-referrer"
                        className="w-5 h-5 rounded object-cover"
                      />
                      <span className="font-extrabold">تک‌سایز · تایید هویت</span>
                    </div>
                    <span className="text-[10px] text-emerald-500 font-bold">پیام‌رسان بله</span>
                  </div>
                  <p className="opacity-85">
                    کد ورود ۴ رقمی شما به تک‌سایز:{' '}
                    <span className="font-mono font-extrabold text-sm text-[#F0142F] mx-1">
                      {toPersianDigits(generatedCode)}
                    </span>
                  </p>
                  {baleHelpExpanded && (
                    <p className="text-[11px] opacity-65 mt-1.5">
                      در بخش گفتگوهای بله، پیام «تایید هویت تک‌سایز» همیشه در بالاترین گفتگو قرار می‌گیرد.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              /* Standard SMS Sent Notice */
              <div className="rounded-2xl p-3.5 bg-slate-100 dark:bg-white/8 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>کد ۴ رقمی پیامک شد</span>
                </div>
                <span className="font-mono font-bold text-[#F0142F]">
                  کد نمونه: {toPersianDigits(generatedCode)}
                </span>
              </div>
            )}

            {/* 4-Digit OTP Boxes */}
            <div>
              <label className="block text-xs font-bold mb-2 text-center">
                کد تایید ۴ رقمی را وارد کنید
              </label>
              <div dir="ltr" className="grid grid-cols-4 gap-3 max-w-[260px] mx-auto">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    autoFocus={idx === 0}
                    value={digit}
                    onChange={(e) => handleOtpInput(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="h-14 rounded-2xl border-2 border-slate-200 dark:border-white/15 focus:border-[#F0142F] bg-slate-50 dark:bg-[#11121F] text-center font-mono text-xl font-extrabold focus:outline-none"
                  />
                ))}
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-[#F0142F]/12 text-[#F0142F] text-xs font-semibold text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>تایید و ادامه</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
