import React from 'react';
import { Compass, LayoutGrid, Sparkles, User } from 'lucide-react';
import { ActiveView, MainTab } from '../types/taksize';
import { ChessQueenCrownIcon } from './ChessQueenCrownIcon';

interface BottomTabBarProps {
  activeView: ActiveView;
  isDarkTheme: boolean;
  onSelectTab: (tab: MainTab) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeView,
  isDarkTheme,
  onSelectTab,
}) => {
  // 5 bottom tabs in RTL order: کشف، گشت، امروز، برندها (تاج وزیر شطرنج)، من
  const tabs: {
    id: MainTab;
    label: string;
    renderIcon: (active: boolean) => React.ReactNode;
  }[] = [
    {
      id: 'discover',
      label: 'کشف',
      renderIcon: (active) => (
        <Compass className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      id: 'browse',
      label: 'گشت',
      renderIcon: (active) => (
        <LayoutGrid className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      id: 'today',
      label: 'امروز',
      renderIcon: (active) => (
        <Sparkles className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      id: 'brands',
      label: 'برندها',
      renderIcon: (active) => <ChessQueenCrownIcon className="w-5 h-5" filled={active} />,
    },
    {
      id: 'profile',
      label: 'من',
      renderIcon: (active) => (
        <User className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
  ];

  return (
    <nav
      aria-label="منوی پایین موبایل"
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-md transition-colors duration-200 ${
        isDarkTheme
          ? 'bg-[#121320]/95 border-white/10 text-slate-400'
          : 'bg-white/95 border-slate-200 text-slate-500'
      }`}
    >
      <div className="grid grid-cols-5 h-[62px] max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors ${
                isActive
                  ? tab.id === 'today' && isDarkTheme
                    ? 'text-white'
                    : 'text-[#F0142F]'
                  : isDarkTheme
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div>{tab.renderIcon(isActive)}</div>
              <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
