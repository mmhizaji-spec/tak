import React, { useState } from 'react';
import { BellRing, Check, KeyRound, Lock, Sparkles, Unlock } from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { ProductItem, RarityTier, VaultItem } from '../types/taksize';
import { formatCountdown, formatToman, getRarityLabel, toPersianDigits } from '../utils/formatters';

interface VaultViewProps {
  vaultItems: VaultItem[];
  vaultTimers: Record<string, number>;
  unlockedVaultIds: string[];
  remindedVaultIds: string[];
  products: ProductItem[];
  vaultKeys: number;
  isLoggedIn: boolean;
  isDarkTheme: boolean;
  onRequestLogin: (reason: string, afterLogin?: () => void) => void;
  onToggleReminder: (vaultId: string) => void;
  onOpenProduct: (product: ProductItem) => void;
}

const RARITY_FILTERS: { id: 'all' | RarityTier; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'rare', label: 'نادر' },
  { id: 'rarer', label: 'نادرتر' },
  { id: 'legendary', label: 'افسانه‌ای' },
];

export const VaultView: React.FC<VaultViewProps> = ({
  vaultItems,
  vaultTimers,
  unlockedVaultIds,
  remindedVaultIds,
  products,
  vaultKeys,
  isLoggedIn,
  isDarkTheme,
  onRequestLogin,
  onToggleReminder,
  onOpenProduct,
}) => {
  const [rarityFilter, setRarityFilter] = useState<'all' | RarityTier>('all');
  const [selectedLockedItem, setSelectedLockedItem] = useState<VaultItem | null>(null);

  const filteredVault = vaultItems.filter(
    (v) => rarityFilter === 'all' || v.rarity === rarityFilter
  );

  const getTierStyles = (rarity: RarityTier) => {
    switch (rarity) {
      case 'legendary':
        return {
          glowClass: 'vault-glow-legendary',
          badgeBg: 'bg-[#F59E0B] text-[#11121F]',
          radialBg: 'radial-gradient(circle at 50% 42%, rgba(245,158,11,0.22), transparent 65%)',
          ringText: 'text-amber-400',
        };
      case 'rarer':
        return {
          glowClass: 'vault-glow-rarer',
          badgeBg: 'bg-[#8B5CF6] text-white',
          radialBg: 'radial-gradient(circle at 50% 42%, rgba(139,92,246,0.24), transparent 65%)',
          ringText: 'text-violet-400',
        };
      case 'rare':
        return {
          glowClass: 'vault-glow-rare',
          badgeBg: 'bg-[#14B8A6] text-[#11121F]',
          radialBg: 'radial-gradient(circle at 50% 42%, rgba(20,184,166,0.22), transparent 65%)',
          ringText: 'text-teal-400',
        };
    }
  };

  const handleLockedCardClick = (vItem: VaultItem) => {
    if (!isLoggedIn) {
      onRequestLogin(
        'برای مشاهده وضعیت قفل‌های گاوصندوق و ثبت یادآور باز شدن، ابتدا با شماره موبایل وارد شوید.',
        () => setSelectedLockedItem(vItem)
      );
      return;
    }
    setSelectedLockedItem(vItem);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8 pb-24 lg:pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1
            className={`text-2xl lg:text-3xl font-extrabold tracking-tight ${
              isDarkTheme ? 'text-white' : 'text-[#141625]'
            }`}
          >
            گاوصندوق
          </h1>
          <p className={`text-sm mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>
            هر ساعت یه قفل باز می‌شه · امروز {toPersianDigits(vaultKeys)} کلید داری
          </p>
        </div>

        <div
          className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tabular-nums ${
            isDarkTheme
              ? 'bg-[#1B1E32] text-amber-400 border border-amber-500/30'
              : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>موجودی کلید امروز: {toPersianDigits(vaultKeys)} کلید</span>
        </div>
      </div>

      {/* Rarity Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
        {RARITY_FILTERS.map((f) => {
          const isActive = rarityFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setRarityFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                isActive
                  ? 'bg-[#F0142F] text-white'
                  : isDarkTheme
                    ? 'bg-[#1D2034] text-slate-300 hover:bg-[#272B44]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:text-[#141625]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Vault Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-6">
        {filteredVault.map((vItem) => {
          const product = products.find((p) => p.id === vItem.productId);
          if (!product) return null;

          const secondsLeft = vaultTimers[vItem.id] ?? 0;
          const isUnlocked = unlockedVaultIds.includes(vItem.id) || secondsLeft <= 0;
          const isReminded = remindedVaultIds.includes(vItem.id);
          const tierStyle = getTierStyles(vItem.rarity);

          return (
            <article
              key={vItem.id}
              onClick={() => {
                if (isUnlocked) {
                  onOpenProduct(product);
                } else {
                  handleLockedCardClick(vItem);
                }
              }}
              style={{
                backgroundImage: tierStyle.radialBg,
              }}
              className={`group relative rounded-3xl p-4 lg:p-6 min-h-[225px] lg:min-h-[275px] flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 ${
                tierStyle.glowClass
              } ${isDarkTheme ? 'bg-[#141627]' : 'bg-[#171A2E] text-white'}`}
            >
              {/* Top Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                  {isUnlocked ? (
                    <>
                      <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300 font-medium">باز شده</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>قفل</span>
                    </>
                  )}
                </span>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${tierStyle.badgeBg}`}
                >
                  {getRarityLabel(vItem.rarity)}
                </span>
              </div>

              {/* Center Visual */}
              <div className="relative flex-1 flex items-center justify-center my-2">
                <FashionIllustration
                  kind={isUnlocked ? product.illustration : vItem.blurredCategory}
                  primaryColor={isUnlocked ? product.primaryColor : '#94A3B8'}
                  secondaryColor={isUnlocked ? product.secondaryColor : '#334155'}
                  accentColor={isUnlocked ? product.accentColor : '#64748B'}
                  blurred={!isUnlocked}
                  className="w-24 h-24 lg:w-32 lg:h-32 group-hover:scale-105"
                />
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                      <Lock className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Info */}
              {isUnlocked ? (
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-sm lg:text-base font-bold text-white truncate">
                      {product.title}
                    </h2>
                    <p className="text-[11px] text-slate-300 mt-0.5 tabular-nums">
                      {product.size} · {formatToman(product.priceToman)}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-400 whitespace-nowrap">
                    مشاهده ←
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-300 font-medium tabular-nums">
                    باز می‌شه {formatCountdown(secondsLeft)}
                  </span>
                  <span className={`font-semibold whitespace-nowrap ${tierStyle.ringText}`}>
                    {isReminded ? 'یادآور فعال' : 'باز کردن زودتر'}
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Curiosity-Locked Modal (After Login: Honest phase-1 curiosity lock + Unlock Reminder) */}
      {selectedLockedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedLockedItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#16192B] border border-white/15 p-6 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                  alt="مهر تک‌سایز"
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-lg object-cover"
                />
                <span className="text-xs font-bold text-amber-400">
                  گاوصندوق {getRarityLabel(selectedLockedItem.rarity)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLockedItem(null)}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                بستن
              </button>
            </div>

            <h3 className="text-xl font-extrabold mb-2">{selectedLockedItem.hintTitle}</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              این قفل تا{' '}
              <span className="text-white font-bold tabular-nums">
                {formatCountdown(vaultTimers[selectedLockedItem.id] ?? 0)}
              </span>{' '}
              دیگر به صورت خودکار برای همه باز می‌شود.
            </p>

            {/* Honest curiosity explanation */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 text-xs text-amber-100 leading-relaxed mb-5 space-y-1.5">
              <div className="font-extrabold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>قفل کنجکاوی در نسخه شروع</span>
              </div>
              <p>
                در نسخه فعلی تک‌سایز، باز کردن زودتر با پرداخت هزینه یا کلید فعلاً بسته است تا همه
                شکارچی‌ها شانس برابر برای لحظه باز شدن داشته باشند. می‌توانید یادآور لحظه باز شدن را
                فعال کنید!
              </p>
            </div>

            {(() => {
              const reminded = remindedVaultIds.includes(selectedLockedItem.id);
              return (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleReminder(selectedLockedItem.id)}
                    className={`flex-1 py-3 px-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                      reminded
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-[#F59E0B] hover:bg-amber-400 text-[#11121F]'
                    }`}
                  >
                    {reminded ? <Check className="w-4 h-4" /> : <BellRing className="w-4 h-4" />}
                    <span>{reminded ? 'یادآور فعال شد' : 'خبرم کن تا باز شد'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLockedItem(null)}
                    className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    باشه
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
