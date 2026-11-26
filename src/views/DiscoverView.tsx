import React, { useMemo, useState } from 'react';
import { Heart, Play, Sparkles } from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { ProductItem, StoryItem } from '../types/taksize';
import { formatToman } from '../utils/formatters';

interface DiscoverViewProps {
  products: ProductItem[];
  stories: StoryItem[];
  savedIds: string[];
  userShoeSize: string;
  isDarkTheme: boolean;
  onToggleSave: (productId: string) => void;
  onOpenProduct: (product: ProductItem) => void;
  onOpenStory: (story: StoryItem) => void;
}

const FILTER_TABS = [
  'برای تو',
  'رنگ‌های عجیب',
  'برندها',
  'سایز ۳۸',
  'داستان‌ها',
  'فقط یکی',
  'سورپرایز',
];

type WallEntry =
  | { kind: 'product'; data: ProductItem; tall?: boolean }
  | { kind: 'story'; data: StoryItem; tall?: boolean };

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  products,
  stories,
  savedIds,
  userShoeSize,
  isDarkTheme,
  onToggleSave,
  onOpenProduct,
  onOpenStory,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('برای تو');
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);

  const wallEntries: WallEntry[] = useMemo(() => {
    const publicProducts = products.filter((p) => !p.rarityTier || p.id === 'prod-vault-rare-sneaker');
    const filteredProducts =
      activeFilter === 'برای تو'
        ? publicProducts
        : activeFilter === 'داستان‌ها'
          ? []
          : publicProducts.filter(
              (p) =>
                p.discoveryTags.includes(activeFilter) ||
                (activeFilter === 'سایز ۳۸' && p.size.includes('۳۸')) ||
                (activeFilter === 'سورپرایز' && (p.isSurprise || p.isOddColor))
            );

    const filteredStories =
      activeFilter === 'برای تو'
        ? stories
        : stories.filter((s) => s.discoveryTags.includes(activeFilter) || activeFilter === 'داستان‌ها');

    // Interleave products and stories in the exact curated editorial rhythm of Proposal 1
    const entries: WallEntry[] = [];
    if (activeFilter === 'برای تو') {
      const order: Array<{ type: 'p' | 's'; id: string; tall?: boolean }> = [
        { type: 's', id: 'story-one-time-brands' },
        { type: 'p', id: 'prod-blue-shirt' },
        { type: 's', id: 'reel-warehouse-day', tall: true },
        { type: 'p', id: 'prod-wool-coat', tall: true },
        { type: 'p', id: 'prod-leather-tote', tall: true },
        { type: 's', id: 'story-five-colors' },
        { type: 'p', id: 'prod-white-sneaker-38' },
        { type: 's', id: 'story-single-pair-shoes' },
        { type: 's', id: 'reel-today-discovery' },
        { type: 'p', id: 'prod-crimson-sneaker' },
        { type: 'p', id: 'prod-black-boot' },
        { type: 'p', id: 'prod-green-bag' },
      ];
      order.forEach((slot) => {
        if (slot.type === 'p') {
          const found = products.find((p) => p.id === slot.id);
          if (found) entries.push({ kind: 'product', data: found, tall: slot.tall });
        } else {
          const found = stories.find((s) => s.id === slot.id);
          if (found) entries.push({ kind: 'story', data: found, tall: slot.tall });
        }
      });
      return entries;
    }

    filteredProducts.forEach((p, idx) => entries.push({ kind: 'product', data: p, tall: idx % 4 === 1 }));
    filteredStories.forEach((s) => entries.push({ kind: 'story', data: s }));
    return entries;
  }, [activeFilter, products, stories]);

  const surpriseProduct = products.find((p) => p.id === 'prod-vault-legendary-bag') ?? products[0];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-24 lg:pb-16">
      {/* Page Title & Personalized Size Note */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h1
            className={`text-2xl lg:text-3xl font-extrabold tracking-tight ${
              isDarkTheme ? 'text-white' : 'text-[#141625]'
            }`}
          >
            دیوار کشف
          </h1>
          <p className={`text-sm mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
            جریان بی‌پایان کالاهای تک‌سایز و داستان‌های پشت صحنه · چیدمان‌شده برای سایز {userShoeSize}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSurpriseRevealed((v) => !v)}
          className={`self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isDarkTheme
              ? 'bg-white/10 hover:bg-white/15 text-white'
              : 'bg-[#141625] hover:bg-slate-800 text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>{surpriseRevealed ? 'بستن سورپرایز روز' : 'کشف شانسی امروز'}</span>
        </button>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="فیلترهای دیوار کشف"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[38px] ${
                isActive
                  ? isDarkTheme
                    ? 'bg-[#F0142F] text-white shadow-sm'
                    : 'bg-[#141625] text-white shadow-sm'
                  : isDarkTheme
                    ? 'bg-white/8 text-slate-300 hover:bg-white/14'
                    : 'bg-white text-slate-600 hover:text-[#141625] border border-slate-200/80'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Optional Interactive Surprise Card Reveal */}
      {surpriseRevealed && surpriseProduct && (
        <div
          className={`mb-6 rounded-3xl p-5 lg:p-6 border flex flex-col sm:flex-row items-center justify-between gap-5 transition-all ${
            isDarkTheme
              ? 'bg-[#181A2C] border-amber-500/40 text-white'
              : 'bg-white border-amber-400/60 text-[#141625] shadow-sm'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-[#141625] flex items-center justify-center shrink-0">
              <FashionIllustration
                kind={surpriseProduct.illustration}
                primaryColor={surpriseProduct.primaryColor}
                secondaryColor={surpriseProduct.secondaryColor}
                accentColor={surpriseProduct.accentColor}
                className="w-14 h-14"
              />
            </div>
            <div>
              <div className="text-xs font-semibold text-amber-500 mb-1">
                سورپرایز تصادفی امروز · {surpriseProduct.scarcityLabel}
              </div>
              <h2 className="text-lg font-bold">{surpriseProduct.title}</h2>
              <p className={`text-xs mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                {surpriseProduct.brand} · {surpriseProduct.size} · {formatToman(surpriseProduct.priceToman)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(surpriseProduct)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
          >
            مشاهده و شکار کالا
          </button>
        </div>
      )}

      {/* Bento / Masonry Discovery Stream */}
      {wallEntries.length === 0 ? (
        <div
          className={`rounded-3xl p-10 text-center border ${
            isDarkTheme ? 'bg-[#181A2C] border-white/10 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
          }`}
        >
          <p className="text-sm font-medium">در حال حاضر موردی با این فیلتر پیدا نشد.</p>
          <button
            type="button"
            onClick={() => setActiveFilter('برای تو')}
            className="mt-4 px-4 py-2 rounded-xl bg-[#F0142F] text-white text-xs font-semibold cursor-pointer"
          >
            بازگشت به جریان اصلی
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-5 auto-rows-[210px] lg:auto-rows-[235px]">
          {wallEntries.map((entry) => {
            if (entry.kind === 'product') {
              const p = entry.data;
              const isSaved = savedIds.includes(p.id);
              return (
                <article
                  key={p.id}
                  onClick={() => onOpenProduct(p)}
                  style={{ backgroundColor: p.cardBg }}
                  className={`group relative rounded-3xl p-4 lg:p-5 flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden ${
                    entry.tall ? 'row-span-2' : 'row-span-1'
                  }`}
                >
                  {/* Top Row: Clean Scarcity Label + Heart Save */}
                  <div className="flex items-center justify-between gap-2 z-10">
                    <button
                      type="button"
                      aria-label={isSaved ? 'حذف از گنجینه' : 'ذخیره در گنجینه'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(p.id);
                      }}
                      className="w-9 h-9 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#141625] transition-colors cursor-pointer shrink-0"
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? 'fill-[#F0142F] text-[#F0142F]' : 'text-slate-600'}`}
                      />
                    </button>

                    <span className="text-[11px] font-semibold text-[#141625]/75 bg-white/80 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {p.scarcityLabel}
                    </span>
                  </div>

                  {/* Center Product Visual */}
                  <div className="flex-1 flex items-center justify-center my-1">
                    <FashionIllustration
                      kind={p.illustration}
                      primaryColor={p.primaryColor}
                      secondaryColor={p.secondaryColor}
                      accentColor={p.accentColor}
                      className={`${
                        entry.tall ? 'w-32 h-32 lg:w-40 lg:h-40' : 'w-24 h-24 lg:w-28 lg:h-28'
                      } group-hover:scale-105`}
                    />
                  </div>

                  {/* Bottom Title & Price */}
                  <div className="flex items-end justify-between gap-2 z-10">
                    <div className="min-w-0">
                      <h3 className="text-sm lg:text-base font-bold text-[#141625] truncate">
                        {p.title}
                      </h3>
                      <p className="text-[11px] text-[#141625]/65 font-medium truncate">
                        {p.brand} · {formatToman(p.priceToman)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            }

            // Story or Video Reel Card
            const s = entry.data;
            const isReel = s.variant === 'reel';
            return (
              <article
                key={s.id}
                onClick={() => onOpenStory(s)}
                style={{ backgroundColor: s.cardBg }}
                className={`group relative rounded-3xl p-4 lg:p-6 flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden ${
                  entry.tall ? 'row-span-2' : 'row-span-1'
                }`}
              >
                {isReel ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#141625]/75">
                        {s.kicker}
                      </span>
                    </div>

                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-[#141625] text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
                        <Play className="w-5 h-5 fill-current mr-0.5" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm lg:text-base font-extrabold text-[#141625] leading-snug">
                        {s.title}
                      </h3>
                      <p className="text-[11px] text-[#141625]/70 mt-0.5">{s.readTime}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-amber-400">
                        {s.kicker}
                      </span>
                      <span className="text-[11px] text-slate-400">{s.author}</span>
                    </div>

                    <div className="my-auto py-2">
                      <h3 className="text-base lg:text-lg font-extrabold text-white leading-relaxed text-balance">
                        {s.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{s.readTime}</span>
                      <span className="text-white/80 group-hover:text-white font-semibold transition-colors">
                        خواندن ←
                      </span>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
