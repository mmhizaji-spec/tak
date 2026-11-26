import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Heart } from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { ProductItem, StoryItem, TopicCollection } from '../types/taksize';
import { formatToman } from '../utils/formatters';

interface BrowseViewProps {
  topics: TopicCollection[];
  products: ProductItem[];
  stories: StoryItem[];
  savedIds: string[];
  initialMode: 'topics' | 'magazine';
  isDarkTheme: boolean;
  onToggleSave: (productId: string) => void;
  onOpenProduct: (product: ProductItem) => void;
  onOpenStory: (story: StoryItem) => void;
}

const TOPIC_FILTERS = ['همه موضوع‌ها', 'رنگ‌های عجیب', 'فقط یکی', 'برندهای ناشناخته', 'داستان و کالا'];

export const BrowseView: React.FC<BrowseViewProps> = ({
  topics,
  products,
  stories,
  savedIds,
  initialMode,
  isDarkTheme,
  onToggleSave,
  onOpenProduct,
  onOpenStory,
}) => {
  const [viewMode, setViewMode] = useState<'topics' | 'magazine'>(initialMode);
  const [activeFilter, setActiveFilter] = useState<string>('همه موضوع‌ها');
  const [selectedTopic, setSelectedTopic] = useState<TopicCollection | null>(null);

  // Sync mode when user clicks "مجله" or "گشت" in header
  React.useEffect(() => {
    setViewMode(initialMode);
    setSelectedTopic(null);
  }, [initialMode]);

  const filteredTopics = useMemo(() => {
    if (activeFilter === 'همه موضوع‌ها') return topics;
    return topics.filter((t) => t.filterKey === activeFilter);
  }, [topics, activeFilter]);

  // Topic Detail Subpage
  if (selectedTopic) {
    const topicProducts = products.filter((p) => selectedTopic.productIds.includes(p.id));
    return (
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8 pb-24 lg:pb-16">
        <button
          type="button"
          onClick={() => setSelectedTopic(null)}
          className={`inline-flex items-center gap-2 text-xs font-semibold mb-5 cursor-pointer transition-colors ${
            isDarkTheme ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-[#141625]'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به موضوع‌های امروز</span>
        </button>

        {/* Topic Editorial Banner */}
        <div
          style={{ backgroundColor: selectedTopic.cardBg }}
          className="rounded-3xl p-6 lg:p-10 mb-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="max-w-xl">
            <div
              className={`text-xs font-bold mb-2 ${
                selectedTopic.isDarkText ? 'text-[#141625]/70' : 'text-amber-400'
              }`}
            >
              کلکسیون موضوعی · {selectedTopic.countLabel}
            </div>
            <h1
              className={`text-2xl lg:text-4xl font-extrabold mb-3 ${
                selectedTopic.isDarkText ? 'text-[#141625]' : 'text-white'
              }`}
            >
              {selectedTopic.title}
            </h1>
            <p
              className={`text-sm lg:text-base leading-relaxed ${
                selectedTopic.isDarkText ? 'text-[#141625]/80' : 'text-slate-300'
              }`}
            >
              {selectedTopic.editorialIntro}
            </p>
          </div>

          <div className="shrink-0">
            <FashionIllustration
              kind={selectedTopic.illustration}
              primaryColor={selectedTopic.primaryColor}
              secondaryColor={selectedTopic.secondaryColor}
              accentColor={selectedTopic.accentColor}
              className="w-32 h-32 lg:w-40 lg:h-40"
            />
          </div>
        </div>

        {/* Products inside this Topic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topicProducts.map((p) => {
            const isSaved = savedIds.includes(p.id);
            return (
              <article
                key={p.id}
                onClick={() => onOpenProduct(p)}
                className={`group rounded-3xl p-5 border flex flex-col justify-between cursor-pointer transition-all hover:-translate-y-0.5 ${
                  isDarkTheme
                    ? 'bg-[#181A2C] border-white/10 hover:border-white/25 text-white'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-[#141625]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F0142F]">{p.scarcityLabel}</span>
                  <button
                    type="button"
                    aria-label="ذخیره در گنجینه"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(p.id);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                      isDarkTheme ? 'bg-white/10 hover:bg-white/15' : 'bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#F0142F] text-[#F0142F]' : ''}`} />
                  </button>
                </div>

                <div
                  style={{ backgroundColor: p.cardBg }}
                  className="my-4 h-44 rounded-2xl flex items-center justify-center"
                >
                  <FashionIllustration
                    kind={p.illustration}
                    primaryColor={p.primaryColor}
                    secondaryColor={p.secondaryColor}
                    accentColor={p.accentColor}
                    className="w-28 h-28 group-hover:scale-105"
                  />
                </div>

                <div>
                  <div className={`text-xs mb-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                    {p.brand} · {p.size}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold truncate">{p.title}</h3>
                    <span className="text-sm font-extrabold tabular-nums whitespace-nowrap">
                      {formatToman(p.priceToman)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-5 lg:pt-8 pb-24 lg:pb-16">
      {/* Header Row with Topic / Magazine Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1
            className={`text-2xl lg:text-3xl font-extrabold tracking-tight ${
              isDarkTheme ? 'text-white' : 'text-[#141625]'
            }`}
          >
            {viewMode === 'topics' ? 'موضوع‌های امروز' : 'مجله تک‌سایز'}
          </h1>
          <p className={`text-sm mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
            {viewMode === 'topics'
              ? 'هر موضوع یه در به یه دنیای کوچیکه'
              : 'داستان برندهای مستقل، انبارگردانی و کشف رنگ‌های کمیاب'}
          </p>
        </div>

        {/* Clean Segmented Control */}
        <div
          className={`inline-flex items-center p-1 rounded-xl self-start sm:self-auto ${
            isDarkTheme ? 'bg-white/8' : 'bg-slate-200/70'
          }`}
        >
          <button
            type="button"
            onClick={() => setViewMode('topics')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              viewMode === 'topics'
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#141625]'
            }`}
          >
            بنتوی موضوع‌ها
          </button>
          <button
            type="button"
            onClick={() => setViewMode('magazine')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              viewMode === 'magazine'
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#141625]'
            }`}
          >
            مجله و داستان‌ها
          </button>
        </div>
      </div>

      {viewMode === 'topics' ? (
        <>
          {/* Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {TOPIC_FILTERS.map((chip) => {
              const isActive = activeFilter === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setActiveFilter(chip)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#F0142F] text-white'
                      : isDarkTheme
                        ? 'bg-[#1D2034] text-slate-300 hover:bg-[#252942]'
                        : 'bg-white text-slate-600 border border-slate-200 hover:text-[#141625]'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Bento Grid matching Proposal 2 (Image 3) */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 lg:gap-4 auto-rows-[185px] lg:auto-rows-[215px]">
            {filteredTopics.map((topic) => {
              const isLarge = topic.featuredLarge && activeFilter === 'همه موضوع‌ها';
              return (
                <article
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic)}
                  style={{ backgroundColor: topic.cardBg }}
                  className={`group relative rounded-3xl p-4 lg:p-6 flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden ${
                    isLarge ? 'col-span-1 row-span-2 lg:col-span-2 lg:row-span-2' : 'col-span-1 row-span-1'
                  } ${
                    topic.cardBg === '#171A2E' ? 'border border-white/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-center flex-1 pt-2">
                    <FashionIllustration
                      kind={topic.illustration}
                      primaryColor={topic.primaryColor}
                      secondaryColor={topic.secondaryColor}
                      accentColor={topic.accentColor}
                      className={`${
                        isLarge ? 'w-32 h-32 lg:w-52 lg:h-52 mt-4' : 'w-20 h-20 lg:w-24 lg:h-24'
                      } group-hover:scale-105`}
                    />
                  </div>

                  <div className="mt-2">
                    <h2
                      className={`text-sm lg:text-base font-extrabold leading-snug ${
                        topic.isDarkText ? 'text-[#141625]' : 'text-white'
                      }`}
                    >
                      {topic.title}
                    </h2>
                    <p
                      className={`text-[11px] lg:text-xs mt-1 font-medium ${
                        topic.isDarkText ? 'text-[#141625]/70' : 'text-white/75'
                      }`}
                    >
                      {topic.subtitle}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        /* Magazine Editorial Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.map((story) => (
            <article
              key={story.id}
              onClick={() => onOpenStory(story)}
              className={`group rounded-3xl p-6 border flex flex-col justify-between cursor-pointer transition-all hover:-translate-y-0.5 ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/10 hover:border-white/25 text-white'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-[#141625]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-semibold text-[#F0142F]">{story.kicker}</span>
                  <span className={isDarkTheme ? 'text-slate-400' : 'text-slate-500'}>
                    {story.publishedDate}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold leading-relaxed mb-2 group-hover:text-[#F0142F] transition-colors">
                  {story.title}
                </h2>
                <p
                  className={`text-sm leading-relaxed line-clamp-3 ${
                    isDarkTheme ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {story.subtitle}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium opacity-75">
                  <BookOpen className="w-3.5 h-3.5" />
                  {story.readTime}
                </span>
                <span className="font-bold">مطالعه مقاله ←</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
