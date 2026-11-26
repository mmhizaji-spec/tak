import React, { useState } from 'react';
import {
  Check,
  KeyRound,
  LogIn,
  LogOut,
  Monitor,
  Moon,
  Package,
  Plus,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Users,
} from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import {
  BackendAppSettings,
  FamilyMemberSize,
  OrderRecord,
  ThemePreference,
  UserProfile,
} from '../types/taksize';
import { formatToman, toPersianDigits } from '../utils/formatters';

interface ProfileViewProps {
  profile: UserProfile;
  orders: OrderRecord[];
  backendSettings: BackendAppSettings;
  themePreference: ThemePreference;
  isDarkTheme: boolean;
  onRequestLogin: (reason: string, afterLogin?: () => void) => void;
  onLogout: () => void;
  onUpdateProfile: (next: Partial<UserProfile>) => void;
  onClaimDailyKey: () => void;
  onChangeTheme: (pref: ThemePreference) => void;
  onUpdateBackendSettings: (next: Partial<BackendAppSettings>) => void;
  onGoVault: () => void;
}

const SHOE_SIZES = ['۳۶', '۳۷', '۳۸', '۳۹', '۴۰', '۴۱', '۴۲', '۴۳', '۴۴'];
const CLOTHING_SIZES = ['XS', 'S', 'M (۳۸)', 'L (۴۰)', 'XL', 'XXL'];
const COLOR_OPTIONS = [
  'آبی آسمانی',
  'قرمز یاقوتی',
  'سبز زمردی',
  'زرد کهربایی',
  'سفید و مشکی',
  'بنفش دودی',
];
const FAMILY_RELATIONS = ['همسر', 'فرزند', 'مادر', 'پدر', 'خواهر / برادر'];

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  orders,
  backendSettings,
  themePreference,
  isDarkTheme,
  onRequestLogin,
  onLogout,
  onUpdateProfile,
  onClaimDailyKey,
  onChangeTheme,
  onUpdateBackendSettings,
  onGoVault,
}) => {
  const [sizeSavedToast, setSizeSavedToast] = useState(false);
  const [addingFamily, setAddingFamily] = useState(false);
  const [newRelation, setNewRelation] = useState('همسر');
  const [newShoe, setNewShoe] = useState('۴۱');
  const [newClothing, setNewClothing] = useState('L (۴۰)');

  const toggleColor = (color: string) => {
    const exists = profile.favoriteColors.includes(color);
    const next = exists
      ? profile.favoriteColors.filter((c) => c !== color)
      : [...profile.favoriteColors, color];
    onUpdateProfile({ favoriteColors: next });
  };

  const handleCompleteShowcase = () => {
    if (!profile.isLoggedIn) {
      onRequestLogin(
        'برای تکمیل ویترین شخصی، ذخیره دائمی سایزها و دریافت پیشنهادهای اختصاصی، شماره موبایل خود را وارد کنید.',
        () => {
          setSizeSavedToast(true);
          setTimeout(() => setSizeSavedToast(false), 2400);
        }
      );
      return;
    }
    setSizeSavedToast(true);
    setTimeout(() => setSizeSavedToast(false), 2400);
  };

  const handleStartAddFamily = () => {
    if (!profile.isLoggedIn) {
      onRequestLogin(
        'برای اضافه کردن سایزهای خانواده به ویترین تک‌سایز، ابتدا با شماره موبایل وارد شوید.',
        () => setAddingFamily(true)
      );
      return;
    }
    setAddingFamily(true);
  };

  const handleSaveFamilyMember = () => {
    const member: FamilyMemberSize = {
      id: `fam-${Date.now()}`,
      relation: newRelation,
      shoeSize: newShoe,
      clothingSize: newClothing,
    };
    onUpdateProfile({ familySizes: [...profile.familySizes, member] });
    setAddingFamily(false);
  };

  const handleRemoveFamilyMember = (id: string) => {
    onUpdateProfile({
      familySizes: profile.familySizes.filter((f) => f.id !== id),
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8 pb-24 lg:pb-16 space-y-6">
      {/* Top Passport Hero Card */}
      <section className="rounded-3xl p-6 lg:p-8 bg-[#141627] text-white border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
            alt="پاسپورت تک‌سایز"
            referrerPolicy="no-referrer"
            className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl object-cover shadow-lg"
          />
          <div>
            <div className="text-xs font-semibold text-amber-400 mb-1">
              {profile.isLoggedIn ? 'پاسپورت تاییدشده تک‌سایز' : 'حالت گشت‌زنی مهمان'}
            </div>
            <h1 className="text-xl lg:text-2xl font-extrabold">
              {profile.isLoggedIn ? profile.name : 'شکارچی مهمان'}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              {profile.isLoggedIn ? (
                <span dir="ltr" className="font-mono">
                  {profile.phone}
                </span>
              ) : (
                'بدون نیاز به ورود می‌توانید بگردید؛ برای خرید یا تکمیل ویترین وارد شوید'
              )}{' '}
              · سایز {profile.shoeSize} / {profile.clothingSize}
            </p>
          </div>
        </div>

        {/* Auth & Vault Actions */}
        <div className="w-full md:w-auto flex flex-wrap sm:flex-nowrap items-center gap-3">
          {!profile.isLoggedIn ? (
            <button
              type="button"
              onClick={() =>
                onRequestLogin('برای ذخیره ویترین، اضافه کردن خانواده و ثبت سفارش با موبایل وارد شوید.')
              }
              className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-[#F0142F] hover:bg-[#d81129] text-white text-xs font-extrabold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>ورود با شماره موبایل</span>
            </button>
          ) : (
            <>
              <div className="flex-1 sm:flex-initial px-4 py-3 rounded-2xl bg-white/8 border border-white/10">
                <div className="text-[11px] text-slate-400">کلیدهای گاوصندوق</div>
                <div className="text-lg font-extrabold text-amber-400 flex items-center gap-1.5 tabular-nums">
                  <KeyRound className="w-4 h-4" />
                  <span>{toPersianDigits(profile.vaultKeys)} کلید</span>
                </div>
              </div>

              <button
                type="button"
                disabled={profile.dailyKeyClaimed}
                onClick={onClaimDailyKey}
                className={`flex-1 sm:flex-initial px-4 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors ${
                  profile.dailyKeyClaimed
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default'
                    : 'bg-[#F59E0B] hover:bg-amber-400 text-[#11121F] cursor-pointer'
                }`}
              >
                {profile.dailyKeyClaimed ? 'کلید امروز دریافت شد' : 'دریافت +۱ کلید روزانه'}
              </button>

              <button
                type="button"
                onClick={onLogout}
                title="خروج از حساب"
                className="p-3 rounded-2xl bg-white/8 hover:bg-white/15 text-slate-300 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onGoVault}
            className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
          >
            ورود به گاوصندوق
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Size Showcase & Family Sizes */}
        <section
          className={`lg:col-span-7 rounded-3xl p-6 border space-y-6 ${
            isDarkTheme ? 'bg-[#181A2C] border-white/10 text-white' : 'bg-white border-slate-200 text-[#141625]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ruler className="w-5 h-5 text-[#F0142F]" />
              <h2 className="text-lg font-extrabold">ویترین سایز من و خانواده</h2>
            </div>
            {sizeSavedToast && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                <Check className="w-3.5 h-3.5" />
                ویترین ذخیره شد
              </span>
            )}
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold opacity-75 mb-2.5">سایز کفش من</label>
              <div className="flex flex-wrap gap-2">
                {SHOE_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onUpdateProfile({ shoeSize: s })}
                    className={`min-w-[44px] h-10 px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      profile.shoeSize === s
                        ? 'bg-[#F0142F] text-white'
                        : isDarkTheme
                          ? 'bg-white/8 text-slate-300 hover:bg-white/15'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold opacity-75 mb-2.5">سایز لباس و کت من</label>
              <div className="flex flex-wrap gap-2">
                {CLOTHING_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onUpdateProfile({ clothingSize: s })}
                    className={`h-10 px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      profile.clothingSize === s
                        ? 'bg-[#F0142F] text-white'
                        : isDarkTheme
                          ? 'bg-white/8 text-slate-300 hover:bg-white/15'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold opacity-75 mb-2.5">رنگ‌های مورد علاقه</label>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((c) => {
                  const selected = profile.favoriteColors.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleColor(c)}
                      className={`h-9 px-3.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        selected
                          ? isDarkTheme
                            ? 'bg-white text-[#141625]'
                            : 'bg-[#141625] text-white'
                          : isDarkTheme
                            ? 'bg-white/8 text-slate-300 hover:bg-white/15'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Family Sizes Section — triggers Login on add if guest */}
            <div className="pt-4 border-t border-current/10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  <Users className="w-4 h-4 text-[#F0142F]" />
                  <span>سایزهای خانواده ({toPersianDigits(profile.familySizes.length)})</span>
                </div>
                <button
                  type="button"
                  onClick={handleStartAddFamily}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F0142F]/12 text-[#F0142F] text-xs font-bold cursor-pointer hover:bg-[#F0142F] hover:text-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>افزودن عضو خانواده</span>
                </button>
              </div>

              {addingFamily && (
                <div
                  className={`rounded-2xl p-4 mb-3 border space-y-3 ${
                    isDarkTheme ? 'bg-[#11121F] border-white/15' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={newRelation}
                      onChange={(e) => setNewRelation(e.target.value)}
                      className="px-2.5 py-2 rounded-xl border border-current/15 bg-transparent text-xs font-semibold"
                    >
                      {FAMILY_RELATIONS.map((r) => (
                        <option key={r} value={r} className="text-slate-900">
                          {r}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newShoe}
                      onChange={(e) => setNewShoe(e.target.value)}
                      className="px-2.5 py-2 rounded-xl border border-current/15 bg-transparent text-xs font-semibold"
                    >
                      {SHOE_SIZES.map((s) => (
                        <option key={s} value={s} className="text-slate-900">
                          کفش {s}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newClothing}
                      onChange={(e) => setNewClothing(e.target.value)}
                      className="px-2.5 py-2 rounded-xl border border-current/15 bg-transparent text-xs font-semibold"
                    >
                      {CLOTHING_SIZES.map((s) => (
                        <option key={s} value={s} className="text-slate-900">
                          لباس {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingFamily(false)}
                      className="px-3 py-1.5 rounded-lg text-xs opacity-70 cursor-pointer"
                    >
                      انصراف
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveFamilyMember}
                      className="px-4 py-1.5 rounded-lg bg-[#F0142F] text-white text-xs font-bold cursor-pointer"
                    >
                      ثبت سایز خانواده
                    </button>
                  </div>
                </div>
              )}

              {profile.familySizes.length === 0 ? (
                <p className="text-xs opacity-65">
                  هنوز سایز خانواده اضافه نکرده‌اید تا تک‌سایزهای مناسب آن‌ها را هم شکار کنید.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {profile.familySizes.map((fam) => (
                    <div
                      key={fam.id}
                      className={`rounded-2xl px-3.5 py-2.5 border flex items-center justify-between text-xs ${
                        isDarkTheme ? 'bg-[#11121F] border-white/10' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <span className="font-extrabold">{fam.relation}</span>
                        <span className="opacity-70 mr-2">
                          کفش {fam.shoeSize} · لباس {fam.clothingSize}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFamilyMember(fam.id)}
                        className="text-slate-400 hover:text-[#F0142F] cursor-pointer p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleCompleteShowcase}
              className="w-full py-3 rounded-xl bg-[#141625] dark:bg-[#F0142F] text-white text-xs font-extrabold cursor-pointer transition-colors"
            >
              {profile.isLoggedIn ? 'ذخیره و به‌روزرسانی ویترین' : 'تکمیل ویترین و تایید شماره موبایل'}
            </button>
          </div>
        </section>

        {/* Right Column: Theme + Backend Config + About TakSize */}
        <div className="lg:col-span-5 space-y-6">
          {/* Theme Switcher */}
          <section
            className={`rounded-3xl p-6 border ${
              isDarkTheme ? 'bg-[#181A2C] border-white/10 text-white' : 'bg-white border-slate-200 text-[#141625]'
            }`}
          >
            <h2 className="text-base font-extrabold mb-1">حالت نمایش اپلیکیشن</h2>
            <p className="text-xs opacity-70 mb-4">
              در حالت هوشمند، دیوار کشف روشن و گاوصندوق و بنتوی موضوع‌ها تاریک نمایش داده می‌شوند.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'adaptive' as ThemePreference, label: 'هوشمند', icon: Sparkles },
                { id: 'dark' as ThemePreference, label: 'تاریک', icon: Moon },
                { id: 'light' as ThemePreference, label: 'روشن', icon: Sun },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = themePreference === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTheme(opt.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#F0142F] text-white'
                        : isDarkTheme
                          ? 'bg-white/8 text-slate-300 hover:bg-white/15'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Backend Settings Inspector (SMS Health-Check Fallback & Story 20s Setting) */}
          <section
            className={`rounded-3xl p-6 border space-y-3 ${
              isDarkTheme ? 'bg-[#181A2C] border-white/10 text-white' : 'bg-white border-slate-200 text-[#141625]'
            }`}
          >
            <h2 className="text-sm font-extrabold">تنظیمات درگاه پیامک و استوری (بکند)</h2>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="opacity-75">هلث‌چک سرویس پیامک OTP</span>
              <button
                type="button"
                onClick={() =>
                  onUpdateBackendSettings({ smsGatewayHealthy: !backendSettings.smsGatewayHealthy })
                }
                className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
                  backendSettings.smsGatewayHealthy
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-amber-500/15 text-amber-500'
                }`}
              >
                {backendSettings.smsGatewayHealthy ? 'سالم (پیامک فعال)' : 'اختلال (فالبک بله فعال)'}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="opacity-75">زمان هر استوری برند (از تنظیمات)</span>
              <span className="font-bold tabular-nums">
                {toPersianDigits(backendSettings.brandStoryDurationSeconds)} ثانیه
              </span>
            </div>
          </section>

          {/* About TakSize */}
          <section
            className={`rounded-3xl p-6 border ${
              isDarkTheme ? 'bg-[#181A2C] border-white/10 text-white' : 'bg-white border-slate-200 text-[#141625]'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                alt="درباره تک‌سایز"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div>
                <h2 className="text-base font-extrabold">درباره تک‌سایز</h2>
                <span className="text-[11px] opacity-70">شکار فرصت‌های تک‌نسخه‌ای</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed opacity-80">
              تک‌سایز پلتفرم کشف، مجله و گاوصندوق قطعاتی‌ست که از هر مدل فقط یک عدد یا یک جفت باقی
              مانده است.
            </p>
            <div className="mt-4 pt-3 border-t border-current/10 flex items-center gap-4 text-[11px] opacity-75">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                ضمانت اصالت
              </span>
              <span className="inline-flex items-center gap-1">
                <Monitor className="w-3.5 h-3.5 text-[#F0142F]" />
                نسخه وب و موبایل
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Orders History */}
      <section
        className={`rounded-3xl p-6 border ${
          isDarkTheme ? 'bg-[#181A2C] border-white/10 text-white' : 'bg-white border-slate-200 text-[#141625]'
        }`}
      >
        <div className="flex items-center gap-2 mb-5">
          <Package className="w-5 h-5 text-[#F0142F]" />
          <h2 className="text-lg font-extrabold">سفارش‌های من ({toPersianDigits(orders.length)})</h2>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className={`rounded-2xl p-4 border ${
                isDarkTheme ? 'bg-[#11121F] border-white/10' : 'bg-slate-50 border-slate-200/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-current/10 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold">سفارش #{order.orderNumber}</span>
                  <span className="opacity-65">{order.dateLabel}</span>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    order.status === 'تحویل داده شده'
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'bg-amber-500/15 text-amber-500'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-2.5">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-slate-200">
                        <FashionIllustration
                          kind={item.illustration}
                          primaryColor={item.primaryColor}
                          secondaryColor={item.secondaryColor}
                          accentColor={item.accentColor}
                          className="w-9 h-9"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold">{item.title}</div>
                        <div className="text-[11px] opacity-70">
                          {item.brand} · {item.size}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-left">
                  <div className="text-xs opacity-70">{order.paymentMethod}</div>
                  <div className="text-sm font-extrabold tabular-nums">
                    {formatToman(order.totalToman)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
