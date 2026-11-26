import React from 'react';
import { Bell, Heart, KeyRound, ShoppingBag, User } from 'lucide-react';
import { ActiveView, MainTab } from '../types/taksize';
import { toPersianDigits } from '../utils/formatters';
import { TakSizeLogo } from './TakSizeLogo';

interface HeaderProps {
  activeView: ActiveView;
  isMagazineView: boolean;
  isDarkTheme: boolean;
  isLoggedIn: boolean;
  vaultKeys: number;
  savedCount: number;
  bagCount: number;
  unreadNotifications: number;
  onNavigateTab: (tab: MainTab) => void;
  onOpenTreasury: () => void;
  onOpenMagazine: () => void;
  onOpenNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  isMagazineView,
  isDarkTheme,
  isLoggedIn,
  vaultKeys,
  savedCount,
  bagCount,
  unreadNotifications,
  onNavigateTab,
  onOpenTreasury,
  onOpenMagazine,
  onOpenNotifications,
}) => {
  const navItems: { id: string; label: string; active: boolean; onClick: () => void }[] = [
    {
      id: 'discover',
      label: 'کشف',
      active: activeView === 'discover' && !isMagazineView,
      onClick: () => onNavigateTab('discover'),
    },
    {
      id: 'browse',
      label: 'گشت',
      active: activeView === 'browse' && !isMagazineView,
      onClick: () => onNavigateTab('browse'),
    },
    {
      id: 'today',
      label: 'گاوصندوق',
      active: activeView === 'today' && !isMagazineView,
      onClick: () => onNavigateTab('today'),
    },
    {
      id: 'brands',
      label: 'برندها',
      active: activeView === 'brands' && !isMagazineView,
      onClick: () => onNavigateTab('brands'),
    },
    {
      id: 'magazine',
      label: 'مجله',
      active: isMagazineView,
      onClick: onOpenMagazine,
    },
  ];

  const isTreasuryActive = activeView === 'treasury';

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-200 ${
        isDarkTheme
          ? 'bg-[#11121F]/90 border-white/10 text-white backdrop-blur-md'
          : 'bg-[#F7F7FA]/90 border-slate-200/80 text-[#141625] backdrop-blur-md'
      }`}
    >
      {/* Desktop Top Bar — No Search; Treasury (Heart icon only) right next to Bell */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-8 h-[72px] items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Logo */}
        <TakSizeLogo
          size="md"
          darkText={!isDarkTheme}
          onClick={() => onNavigateTab('discover')}
        />

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav aria-label="ناوبری اصلی" className="flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.active
                  ? isDarkTheme
                    ? 'text-white'
                    : 'text-[#141625]'
                  : isDarkTheme
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-500 hover:text-[#141625]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#F0142F] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Treasury (Heart icon only, next to Bell) + Bell + Bag + Profile */}
        <div className="flex items-center gap-2 shrink-0">
          {/* گنجینه (علاقه‌مندی‌ها) — Heart icon only, no text, right next to Bell */}
          <button
            type="button"
            onClick={onOpenTreasury}
            aria-label="گنجینه"
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isTreasuryActive
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'bg-white/5 hover:bg-white/10 text-slate-200'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/70'
            }`}
          >
            <Heart className={`w-[18px] h-[18px] ${isTreasuryActive ? 'fill-current' : ''}`} />
            {savedCount > 0 && !isTreasuryActive && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F0142F] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {toPersianDigits(savedCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="اعلان‌ها"
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isDarkTheme
                ? 'bg-white/5 hover:bg-white/10 text-slate-200'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/70'
            }`}
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F0142F] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {toPersianDigits(unreadNotifications)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenTreasury}
            aria-label="سبد خرید"
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isDarkTheme
                ? 'bg-white/5 hover:bg-white/10 text-slate-200'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/70'
            }`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {bagCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F59E0B] text-[#11121F] text-[10px] font-extrabold flex items-center justify-center tabular-nums">
                {toPersianDigits(bagCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className={`mr-1 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'profile'
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'bg-white/10 hover:bg-white/15 text-white'
                  : 'bg-[#141625] hover:bg-slate-800 text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isLoggedIn ? 'پروفایل من' : 'من'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Compact Header — No Search; Heart (Treasury, icon only) right next to Bell */}
      <div className="flex lg:hidden px-4 h-[54px] items-center justify-between gap-3">
        <TakSizeLogo
          size="sm"
          darkText={!isDarkTheme}
          onClick={() => onNavigateTab('discover')}
        />

        <div className="flex items-center gap-2 shrink-0">
          {activeView === 'today' && (
            <button
              type="button"
              onClick={() => onNavigateTab('profile')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F59E0B] text-[#11121F] text-xs font-extrabold whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>کلید امروز {toPersianDigits(vaultKeys)}</span>
            </button>
          )}

          {/* گنجینه (علاقه‌مندی‌ها) بغل زنگوله بدون نوشته */}
          <button
            type="button"
            onClick={onOpenTreasury}
            aria-label="گنجینه"
            className={`relative min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isTreasuryActive
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'bg-white/10 text-white'
                  : 'bg-white text-slate-800 border border-slate-200'
            }`}
          >
            <Heart className={`w-[18px] h-[18px] ${isTreasuryActive ? 'fill-current' : ''}`} />
            {(savedCount > 0 || bagCount > 0) && !isTreasuryActive && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#F0142F]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="اعلان‌ها"
            className={`relative min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isDarkTheme ? 'bg-white/10 text-white' : 'bg-white text-slate-800 border border-slate-200'
            }`}
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#F0142F]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
