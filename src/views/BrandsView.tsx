import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { BrandLogoMark } from '../components/BrandLogoMark';
import { FashionIllustration } from '../components/FashionIllustration';
import { BrandInfo, ProductItem } from '../types/taksize';
import { toPersianDigits } from '../utils/formatters';

interface BrandsViewProps {
  brands: BrandInfo[];
  products: ProductItem[];
  selectedBrandId: string | null;
  onSelectBrandId: (brandId: string | null) => void;
  storyDurationSeconds: number; // 20s from backend settings
  isDarkTheme: boolean;
  onOpenProduct: (product: ProductItem) => void;
}

const BRANDS_PAGE_SIZE = 12;
const EXPLORE_PAGE_SIZE = 9;

export const BrandsView: React.FC<BrandsViewProps> = ({
  brands,
  products,
  selectedBrandId,
  onSelectBrandId,
  storyDurationSeconds,
  isDarkTheme,
  onOpenProduct,
}) => {
  // Sort brands strictly by 24h clicks from backend
  const sortedBrands = useMemo(
    () => [...brands].sort((a, b) => b.clicksLast24h - a.clicksLast24h),
    [brands]
  );

  // Brands Pagination & Lazy Load
  const [visibleBrandCount, setVisibleBrandCount] = useState<number>(BRANDS_PAGE_SIZE);
  const [isLoadingMoreBrands, setIsLoadingMoreBrands] = useState<boolean>(false);
  const brandsSentinelRef = useRef<HTMLDivElement | null>(null);

  const visibleBrands = useMemo(
    () => sortedBrands.slice(0, visibleBrandCount),
    [sortedBrands, visibleBrandCount]
  );
  const hasMoreBrands = visibleBrandCount < sortedBrands.length;

  useEffect(() => {
    if (!hasMoreBrands) return;
    const node = brandsSentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !isLoadingMoreBrands) {
          setIsLoadingMoreBrands(true);
          setTimeout(() => {
            setVisibleBrandCount((c) => Math.min(sortedBrands.length, c + BRANDS_PAGE_SIZE));
            setIsLoadingMoreBrands(false);
          }, 350);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMoreBrands, isLoadingMoreBrands, sortedBrands.length]);

  // Selected Brand -> Explore Photo-Only Grid
  const selectedBrand = useMemo(
    () => (selectedBrandId ? brands.find((b) => b.id === selectedBrandId) ?? null : null),
    [brands, selectedBrandId]
  );
  const [visibleExploreCount, setVisibleExploreCount] = useState<number>(EXPLORE_PAGE_SIZE);

  const brandExploreProducts = useMemo(() => {
    if (!selectedBrand) return [];
    const direct = products.filter((p) => p.brandId === selectedBrand.id);
    if (direct.length >= 6) return direct;
    // Ensure every brand Explore grid has rich visual items to explore
    const fallbackPool = products.filter((p) => p.brandId !== selectedBrand.id);
    return [...direct, ...fallbackPool.slice(0, Math.max(0, 9 - direct.length))];
  }, [selectedBrand, products]);

  // Instagram-style Brand Story Viewer State
  const brandsWithStories = useMemo(
    () => sortedBrands.filter((b) => b.stories.length > 0),
    [sortedBrands]
  );
  const [storyViewerBrandIdx, setStoryViewerBrandIdx] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [storyElapsedMs, setStoryElapsedMs] = useState<number>(0);
  const [storyPaused, setStoryPaused] = useState<boolean>(false);
  const [seenBrandIds, setSeenBrandIds] = useState<string[]>([]);

  const activeStoryBrand =
    storyViewerBrandIdx !== null ? brandsWithStories[storyViewerBrandIdx] ?? null : null;
  const activeSlide = activeStoryBrand?.stories[slideIndex] ?? null;

  const durationMs = Math.max(1, storyDurationSeconds) * 1000;

  const markBrandSeen = (brandId: string) => {
    setSeenBrandIds((prev) => (prev.includes(brandId) ? prev : [...prev, brandId]));
  };

  const openBrandStory = (index: number) => {
    setStoryViewerBrandIdx(index);
    setSlideIndex(0);
    setStoryElapsedMs(0);
    setStoryPaused(false);
    const b = brandsWithStories[index];
    if (b) markBrandSeen(b.id);
  };

  const goToNextSlideOrBrand = () => {
    if (storyViewerBrandIdx === null || !activeStoryBrand) return;
    if (slideIndex < activeStoryBrand.stories.length - 1) {
      setSlideIndex((i) => i + 1);
      setStoryElapsedMs(0);
    } else if (storyViewerBrandIdx < brandsWithStories.length - 1) {
      const nextIdx = storyViewerBrandIdx + 1;
      setStoryViewerBrandIdx(nextIdx);
      setSlideIndex(0);
      setStoryElapsedMs(0);
      markBrandSeen(brandsWithStories[nextIdx].id);
    } else {
      setStoryViewerBrandIdx(null);
    }
  };

  const goToPrevSlideOrBrand = () => {
    if (storyViewerBrandIdx === null) return;
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
      setStoryElapsedMs(0);
    } else if (storyViewerBrandIdx > 0) {
      const prevIdx = storyViewerBrandIdx - 1;
      const prevBrand = brandsWithStories[prevIdx];
      setStoryViewerBrandIdx(prevIdx);
      setSlideIndex(Math.max(0, prevBrand.stories.length - 1));
      setStoryElapsedMs(0);
    }
  };

  // Auto-advance timer driven by backend storyDurationSeconds (20s)
  useEffect(() => {
    if (storyViewerBrandIdx === null || storyPaused) return;
    const tickMs = 100;
    const interval = setInterval(() => {
      setStoryElapsedMs((prev) => {
        const next = prev + tickMs;
        if (next >= durationMs) {
          goToNextSlideOrBrand();
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => clearInterval(interval);
  }, [storyViewerBrandIdx, slideIndex, storyPaused, durationMs]);

  // =========================================================================
  // CLICK 2: INSIDE SELECTED BRAND -> INSTAGRAM EXPLORE PHOTO-ONLY 3-COL GRID
  // =========================================================================
  if (selectedBrand) {
    const visibleExplore = brandExploreProducts.slice(0, visibleExploreCount);
    const hasMoreExplore = visibleExploreCount < brandExploreProducts.length;

    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 lg:pt-7 pb-24 lg:pb-16">
        {/* Top Brand Explore Bar */}
        <div className="flex items-center justify-between gap-3 mb-5 px-1">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                onSelectBrandId(null);
                setVisibleExploreCount(EXPLORE_PAGE_SIZE);
              }}
              aria-label="بازگشت به برندها"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/10 text-white hover:bg-white/10'
                  : 'bg-white border-slate-200 text-[#141625] hover:bg-slate-50'
              }`}
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 p-1">
              <BrandLogoMark brandId={selectedBrand.id} className="w-9 h-9" />
            </div>

            <div className="min-w-0">
              <h1
                className={`text-base sm:text-xl font-extrabold truncate ${
                  isDarkTheme ? 'text-white' : 'text-[#141625]'
                }`}
              >
                همه اجناس {selectedBrand.name}
              </h1>
              <p className={`text-[11px] truncate ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                {toPersianDigits(brandExploreProducts.length)} کالای تک‌سایز · برای جزئیات و شکار کالا کلیک کنید
              </p>
            </div>
          </div>

          {selectedBrand.stories.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const idx = brandsWithStories.findIndex((b) => b.id === selectedBrand.id);
                if (idx >= 0) openBrandStory(idx);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              استوری برند
            </button>
          )}
        </div>

        {/* Instagram Explore Style: 3-column photo-only grid (no text/price clutter) */}
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-2.5 lg:gap-3">
          {visibleExplore.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenProduct(p)}
              aria-label={p.title}
              style={{ backgroundColor: p.cardBg }}
              className="group relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0142F]"
            >
              <FashionIllustration
                kind={p.illustration}
                primaryColor={p.primaryColor}
                secondaryColor={p.secondaryColor}
                accentColor={p.accentColor}
                className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {/* Explore Pagination / Load More */}
        {hasMoreExplore && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleExploreCount((c) => c + EXPLORE_PAGE_SIZE)}
              className={`px-5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/15 text-white hover:bg-white/10'
                  : 'bg-white border-slate-200 text-[#141625] hover:bg-slate-50'
              }`}
            >
              نمایش کالاهای بیشتر ({toPersianDigits(brandExploreProducts.length - visibleExploreCount)})
            </button>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // CLICK 1: BRANDS DIRECTORY (STORIES TOP + 3-COL SQUIRCLE LOGOS + LAZY LOAD)
  // =========================================================================
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8 pb-24 lg:pb-16">
      {/* Header matching screenshot */}
      <div className="mb-4">
        <h1
          className={`text-2xl lg:text-3xl font-extrabold tracking-tight ${
            isDarkTheme ? 'text-white' : 'text-[#141625]'
          }`}
        >
          برندها
        </h1>
        <p className={`text-sm mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
          برندهای محبوبت را اینجا پیدا کن
        </p>
      </div>

      {/* Instagram-style Brand Stories Strip at Top */}
      <section aria-label="استوری برندها" className="mb-6">
        <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar py-2">
          {brandsWithStories.map((brand, idx) => {
            const isSeen = seenBrandIds.includes(brand.id);
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => openBrandStory(idx)}
                className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
              >
                <div
                  className={`p-[2.5px] rounded-full transition-transform group-hover:scale-105 ${
                    isSeen
                      ? isDarkTheme
                        ? 'bg-white/20'
                        : 'bg-slate-300'
                      : 'bg-gradient-to-tr from-[#F59E0B] via-[#F0142F] to-[#8B5CF6]'
                  }`}
                >
                  <div
                    className={`p-[2px] rounded-full ${
                      isDarkTheme ? 'bg-[#11121F]' : 'bg-[#F7F7FA]'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center overflow-hidden p-1.5">
                      <BrandLogoMark brandId={brand.id} className="w-10 h-10" />
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold max-w-[68px] truncate">
                  {brand.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3-Column Mobile / 6-Column Web Squircle Brand Logo Grid (Matching Screenshot!) */}
      <section aria-label="فهرست برندها">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
          {visibleBrands.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => {
                onSelectBrandId(brand.id);
                setVisibleExploreCount(EXPLORE_PAGE_SIZE);
              }}
              className={`group aspect-square rounded-[22px] p-3 flex flex-col items-center justify-between cursor-pointer transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0142F] border ${
                isDarkTheme
                  ? 'bg-white text-[#141625] border-white/15 hover:border-[#F0142F]'
                  : 'bg-white text-[#141625] border-slate-300/90 hover:border-[#141625]'
              }`}
            >
              <div className="flex-1 w-full flex items-center justify-center">
                <BrandLogoMark brandId={brand.id} className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-[#141625] truncate w-full text-center pt-1">
                {brand.name}
              </span>
            </button>
          ))}
        </div>

        {/* Pagination & Lazy Load Sentinel */}
        <div ref={brandsSentinelRef} className="mt-7 flex flex-col items-center gap-3">
          {isLoadingMoreBrands && (
            <div className="inline-flex items-center gap-2 text-xs opacity-70">
              <Loader2 className="w-4 h-4 animate-spin text-[#F0142F]" />
              <span>در حال بارگذاری برندهای بیشتر...</span>
            </div>
          )}

          {hasMoreBrands && !isLoadingMoreBrands && (
            <button
              type="button"
              onClick={() =>
                setVisibleBrandCount((c) => Math.min(sortedBrands.length, c + BRANDS_PAGE_SIZE))
              }
              className={`px-5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/15 text-white hover:bg-white/10'
                  : 'bg-white border-slate-200 text-[#141625] hover:bg-slate-50'
              }`}
            >
              نمایش برندهای بیشتر ({toPersianDigits(sortedBrands.length - visibleBrandCount)})
            </button>
          )}

          <div className="text-[11px] opacity-55 tabular-nums">
            نمایش {toPersianDigits(visibleBrands.length)} از {toPersianDigits(sortedBrands.length)} برند
          </div>
        </div>
      </section>

      {/* Instagram-style Fullscreen Story Viewer (20s per slide from backend settings) */}
      {activeStoryBrand && activeSlide && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4"
          onClick={() => setStoryViewerBrandIdx(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: activeSlide.bgColor }}
            className={`relative w-full h-full sm:h-[680px] sm:max-w-[400px] sm:rounded-3xl overflow-hidden flex flex-col justify-between p-5 shadow-2xl ${
              activeSlide.textDark ? 'text-[#141625]' : 'text-white'
            }`}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-4">
                {activeStoryBrand.stories.map((st, idx) => {
                  const pct =
                    idx < slideIndex
                      ? 100
                      : idx === slideIndex
                        ? Math.min(100, (storyElapsedMs / durationMs) * 100)
                        : 0;
                  return (
                    <div
                      key={st.id}
                      className={`h-1 flex-1 rounded-full overflow-hidden ${
                        activeSlide.textDark ? 'bg-black/15' : 'bg-white/25'
                      }`}
                    >
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full transition-none ${
                          activeSlide.textDark ? 'bg-[#141625]' : 'bg-white'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1">
                    <BrandLogoMark brandId={activeStoryBrand.id} className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold">{activeStoryBrand.name}</div>
                    <div className="text-[10px] opacity-70 tabular-nums">
                      زمان استوری: {toPersianDigits(storyDurationSeconds)} ثانیه
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={storyPaused ? 'ادامه استوری' : 'توقف استوری'}
                    onClick={() => setStoryPaused((p) => !p)}
                    className="w-9 h-9 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center cursor-pointer"
                  >
                    {storyPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label="بستن استوری"
                    onClick={() => setStoryViewerBrandIdx(null)}
                    className="w-9 h-9 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative flex-1 flex flex-col items-center justify-center text-center px-3">
              <button
                type="button"
                aria-label="اسلاید قبلی"
                onClick={goToPrevSlideOrBrand}
                className="absolute right-0 inset-y-12 w-1/4 flex items-center justify-start opacity-60 hover:opacity-100 cursor-pointer"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
              <button
                type="button"
                aria-label="اسلاید بعدی"
                onClick={goToNextSlideOrBrand}
                className="absolute left-0 inset-y-12 w-1/4 flex items-center justify-end opacity-60 hover:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>

              <span className="text-xs font-bold opacity-75 mb-3">{activeSlide.kicker}</span>
              <FashionIllustration
                kind={activeSlide.illustration}
                primaryColor={activeSlide.primaryColor}
                secondaryColor={activeSlide.secondaryColor}
                accentColor={activeSlide.accentColor}
                className="w-44 h-44 my-4"
              />
              <h2 className="text-xl font-extrabold leading-snug mb-2">{activeSlide.title}</h2>
              <p className="text-xs leading-relaxed opacity-85 max-w-xs">{activeSlide.caption}</p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  const brandToOpen = activeStoryBrand;
                  setStoryViewerBrandIdx(null);
                  onSelectBrandId(brandToOpen.id);
                  setVisibleExploreCount(EXPLORE_PAGE_SIZE);
                }}
                className="w-full py-3.5 rounded-2xl bg-[#F0142F] hover:bg-[#d81129] text-white text-xs font-extrabold cursor-pointer transition-colors"
              >
                مشاهده اجناس {activeStoryBrand.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
