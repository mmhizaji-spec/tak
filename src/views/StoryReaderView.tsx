import React, { useState } from 'react';
import { ArrowRight, Bookmark, Pause, Play } from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { ProductItem, StoryItem } from '../types/taksize';
import { formatToman } from '../utils/formatters';

interface StoryReaderViewProps {
  story: StoryItem;
  products: ProductItem[];
  isSaved: boolean;
  isDarkTheme: boolean;
  onClose: () => void;
  onToggleSave: () => void;
  onOpenProduct: (product: ProductItem) => void;
}

export const StoryReaderView: React.FC<StoryReaderViewProps> = ({
  story,
  products,
  isSaved,
  isDarkTheme,
  onClose,
  onToggleSave,
  onOpenProduct,
}) => {
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const linkedProducts = products.filter((p) => story.featuredProductIds.includes(p.id));

  return (
    <div
      className={`min-h-[calc(100vh-72px)] pb-24 lg:pb-16 ${
        isDarkTheme ? 'bg-[#11121F] text-white' : 'bg-[#F7F7FA] text-[#141625]'
      }`}
    >
      <div className="max-w-3xl mx-auto px-4 lg:px-8 pt-6 lg:pt-10">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer transition-colors ${
              isDarkTheme ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#141625]'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت</span>
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
              isSaved
                ? 'border-[#F0142F] text-[#F0142F] bg-[#F0142F]/10'
                : isDarkTheme
                  ? 'border-white/15 text-slate-200 hover:bg-white/10'
                  : 'border-slate-300 bg-white text-slate-700'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#F0142F]' : ''}`} />
            <span>{isSaved ? 'ذخیره در گنجینه' : 'ذخیره داستان'}</span>
          </button>
        </div>

        {/* Story Meta */}
        <div className="flex items-center gap-2 text-xs font-semibold mb-3">
          <span className="text-[#F0142F]">{story.kicker}</span>
          <span className="opacity-40">·</span>
          <span className="opacity-70">{story.author}</span>
          <span className="opacity-40">·</span>
          <span className="opacity-70">{story.readTime}</span>
        </div>

        <h1 className="text-2xl lg:text-4xl font-extrabold leading-tight mb-4 text-balance">
          {story.title}
        </h1>
        <p className="text-base opacity-80 leading-relaxed mb-8">{story.subtitle}</p>

        {/* Interactive Reel Player if video story */}
        {story.variant === 'reel' && (
          <div className="mb-8 rounded-3xl bg-[#F2AE2E] text-[#141625] p-8 lg:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <button
              type="button"
              onClick={() => setIsPlayingReel((v) => !v)}
              className="w-16 h-16 rounded-2xl bg-[#141625] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer mb-4"
            >
              {isPlayingReel ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current mr-0.5" />}
            </button>
            <div className="text-sm font-extrabold">
              {isPlayingReel ? 'در حال پخش گزارش تصویری انبار...' : 'پخش ویدیوی پشت صحنه انبار'}
            </div>
            <div className="text-xs opacity-75 mt-1">{story.readTime}</div>

            {isPlayingReel && (
              <div className="w-full max-w-sm mt-5 h-1.5 rounded-full bg-[#141625]/20 overflow-hidden">
                <div className="h-full w-2/3 bg-[#141625] rounded-full animate-pulse" />
              </div>
            )}
          </div>
        )}

        {/* Pull Quote */}
        <blockquote
          className={`rounded-2xl p-5 lg:p-6 mb-8 text-base lg:text-lg font-bold leading-relaxed border ${
            isDarkTheme
              ? 'bg-[#181A2C] border-amber-500/30 text-amber-300'
              : 'bg-white border-slate-200 text-[#141625]'
          }`}
        >
          «{story.pullQuote}»
        </blockquote>

        {/* Article Body */}
        <div className="space-y-5 text-sm lg:text-base leading-loose opacity-90 mb-12">
          {story.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Shoppable Linked Products */}
        {linkedProducts.length > 0 && (
          <section className="pt-8 border-t border-current/10">
            <h2 className="text-base font-extrabold mb-4">کالاهای تک‌سایز مرتبط با این داستان</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {linkedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onOpenProduct(p)}
                  className={`rounded-2xl p-4 border flex items-center gap-4 cursor-pointer transition-all hover:-translate-y-0.5 ${
                    isDarkTheme
                      ? 'bg-[#181A2C] border-white/10 hover:border-white/25'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div
                    style={{ backgroundColor: p.cardBg }}
                    className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                  >
                    <FashionIllustration
                      kind={p.illustration}
                      primaryColor={p.primaryColor}
                      secondaryColor={p.secondaryColor}
                      accentColor={p.accentColor}
                      className="w-12 h-12"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#F0142F]">{p.scarcityLabel}</div>
                    <div className="text-sm font-bold truncate">{p.title}</div>
                    <div className="text-xs opacity-70 tabular-nums mt-0.5">
                      {p.size} · {formatToman(p.priceToman)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
