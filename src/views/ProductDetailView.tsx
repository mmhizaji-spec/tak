import React from 'react';
import { ArrowRight, Check, Heart, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { ProductItem } from '../types/taksize';
import { formatToman, getDiscountPercent, toPersianDigits } from '../utils/formatters';

interface ProductDetailViewProps {
  product: ProductItem;
  isSaved: boolean;
  inBag: boolean;
  isDarkTheme: boolean;
  onClose: () => void;
  onToggleSave: () => void;
  onAddToBag: () => void;
  onGoToBag: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  isSaved,
  inBag,
  isDarkTheme,
  onClose,
  onToggleSave,
  onAddToBag,
  onGoToBag,
}) => {
  const discount = getDiscountPercent(product.priceToman, product.originalPriceToman);

  return (
    <div
      className={`min-h-[calc(100vh-72px)] pb-28 lg:pb-16 ${
        isDarkTheme ? 'bg-[#11121F] text-white' : 'bg-[#F7F7FA] text-[#141625]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8">
        {/* Back Button */}
        <button
          type="button"
          onClick={onClose}
          className={`inline-flex items-center gap-2 text-xs font-semibold mb-6 cursor-pointer transition-colors ${
            isDarkTheme ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#141625]'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت</span>
        </button>

        {/* 2-Column Split: Studio Showcase + Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Gallery / Visual Stage */}
          <div className="lg:col-span-6">
            <div
              style={{ backgroundColor: product.cardBg }}
              className="relative rounded-3xl p-8 lg:p-14 aspect-square flex flex-col items-center justify-center overflow-hidden border border-black/5"
            >
              <div className="absolute top-5 right-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/85 text-[#141625] text-xs font-extrabold">
                  {product.scarcityLabel}
                </span>
                {discount > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#F0142F] text-white text-xs font-bold tabular-nums">
                    {toPersianDigits(discount)}٪ تخفیف آرشیو
                  </span>
                )}
              </div>

              <FashionIllustration
                kind={product.illustration}
                primaryColor={product.primaryColor}
                secondaryColor={product.secondaryColor}
                accentColor={product.accentColor}
                className="w-52 h-52 lg:w-72 lg:h-72"
              />

              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between text-xs">
                <span
                  className={`font-semibold ${
                    product.cardTextDark === false ? 'text-slate-300' : 'text-[#141625]/70'
                  }`}
                >
                  موجودی کل انبار: ۱ عدد
                </span>
                <div className="inline-flex items-center gap-1.5 bg-white/90 text-[#141625] px-2.5 py-1 rounded-lg font-bold">
                  <img
                    src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                    alt="تضمین تک‌سایز"
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 rounded object-cover"
                  />
                  <span>تضمین اصالت</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contiguous Purchase & Story Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold opacity-75 mb-1.5">
                <span>{product.brand}</span>
                <span>·</span>
                <span>{product.category}</span>
                <span>·</span>
                <span>{product.colorName}</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-extrabold mb-3">{product.title}</h1>

              {/* Price Block */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-extrabold text-[#F0142F] tabular-nums">
                  {formatToman(product.priceToman)}
                </span>
                {product.originalPriceToman > product.priceToman && (
                  <span className="text-sm line-through opacity-50 tabular-nums">
                    {formatToman(product.originalPriceToman)}
                  </span>
                )}
              </div>
            </div>

            {/* Why Only One Left Callout */}
            <div
              className={`rounded-2xl p-4 border ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-amber-500/30 text-slate-200'
                  : 'bg-amber-50/70 border-amber-200 text-[#141625]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-500 mb-1.5">
                <Sparkles className="w-4 h-4" />
                <span>چرا از این کالا فقط یکی مانده؟</span>
              </div>
              <p className="text-xs lg:text-sm leading-relaxed opacity-90">{product.whyOneLeft}</p>
            </div>

            <p className="text-sm leading-relaxed opacity-85">{product.description}</p>

            {/* Exact Measurements Table */}
            <div
              className={`rounded-2xl border overflow-hidden ${
                isDarkTheme ? 'bg-[#181A2C] border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <div className="px-4 py-3 border-b border-current/10 text-xs font-extrabold">
                ابعاد و مشخصات دقیق این قطعه
              </div>
              <div className="divide-y divide-current/10 text-xs">
                {product.measurements.map((m) => (
                  <div key={m.label} className="px-4 py-2.5 flex items-center justify-between">
                    <span className="opacity-70">{m.label}</span>
                    <span className="font-bold tabular-nums">{m.value}</span>
                  </div>
                ))}
                <div className="px-4 py-2.5 flex items-center justify-between">
                  <span className="opacity-70">جنس و متریال</span>
                  <span className="font-bold">{product.material}</span>
                </div>
                <div className="px-4 py-2.5 flex items-center justify-between">
                  <span className="opacity-70">خاستگاه</span>
                  <span className="font-bold">{product.origin}</span>
                </div>
              </div>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              {inBag ? (
                <button
                  type="button"
                  onClick={onGoToBag}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Check className="w-4 h-4" />
                  <span>در سبد شماست · رفتن به تسویه‌حساب</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onAddToBag}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>شکار کالا</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleSave}
                className={`py-3.5 px-5 rounded-xl border text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                  isSaved
                    ? 'border-[#F0142F] text-[#F0142F] bg-[#F0142F]/10'
                    : isDarkTheme
                      ? 'border-white/15 hover:bg-white/10'
                      : 'border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#F0142F]' : ''}`} />
                <span>{isSaved ? 'ذخیره شد' : 'ذخیره'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs opacity-70">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>پس از ثبت خرید شما، این صفحه به حالت «شکار شد» درمی‌آید و تکرار نمی‌شود.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div
        className={`lg:hidden fixed bottom-0 inset-x-0 z-50 px-4 py-3 border-t backdrop-blur-md flex items-center gap-3 ${
          isDarkTheme ? 'bg-[#121320]/95 border-white/10' : 'bg-white/95 border-slate-200'
        }`}
      >
        <button
          type="button"
          onClick={onToggleSave}
          aria-label="ذخیره در گنجینه"
          className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer ${
            isSaved
              ? 'border-[#F0142F] text-[#F0142F] bg-[#F0142F]/10'
              : isDarkTheme
                ? 'border-white/15 text-white'
                : 'border-slate-300 text-[#141625]'
          }`}
        >
          <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#F0142F]' : ''}`} />
        </button>

        {inBag ? (
          <button
            type="button"
            onClick={onGoToBag}
            className="flex-1 h-12 rounded-xl bg-emerald-600 text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>مشاهده در سبد خرید</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onAddToBag}
            className="flex-1 h-12 rounded-xl bg-[#F0142F] text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>شکار کالا · {formatToman(product.priceToman)}</span>
          </button>
        )}
      </div>
    </div>
  );
};
