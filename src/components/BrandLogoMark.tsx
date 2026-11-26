import React from 'react';

interface BrandLogoMarkProps {
  brandId: string;
  className?: string;
}

export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  brandId,
  className = 'w-14 h-14',
}) => {
  switch (brandId) {
    case 'brand-digikala':
      return (
        <div
          className={`${className} rounded-xl bg-[#EF394E] flex items-center justify-center shadow-xs`}
        >
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none">
            <path
              d="M12 22C15.5 28.5 20.5 31.5 24 31.5C27.5 31.5 32.5 28.5 36 22"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'brand-tagmond':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <path
              d="M10 11H38V18H28V39H20V18H10V11Z"
              stroke="#141625"
              strokeWidth="2.4"
              fill="none"
            />
            <path d="M12 11L20 18M36 11L28 18M20 26L28 33M28 26L20 33" stroke="#141625" strokeWidth="1.6" />
          </svg>
        </div>
      );

    case 'brand-shoesbank':
      return (
        <div className={`${className} flex flex-col items-center justify-center`}>
          <svg viewBox="0 0 56 32" className="w-12 h-7" fill="none">
            <path
              d="M14 22C9 22 6 18.5 6 14C6 9.5 9.5 6 14 6C20 6 25 14 28 14C31 14 36 6 42 6C46.5 6 50 9.5 50 14C50 18.5 47 22 42 22C36 22 31 14 28 14C25 14 20 22 14 22Z"
              stroke="#3B4252"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[7px] font-extrabold tracking-widest text-slate-600">
            SHOESBANK
          </span>
        </div>
      );

    case 'brand-bolgano':
      return (
        <div
          className={`${className} rounded-xl bg-[#FBBF24] flex flex-col items-center justify-center px-1`}
        >
          <div className="w-6 h-6 rounded-full bg-[#1F2937] text-white text-xs font-extrabold flex items-center justify-center">
            B
          </div>
          <span className="text-[8px] font-extrabold text-[#1F2937] mt-0.5">بولگانو</span>
        </div>
      );

    case 'brand-digistyle':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-2xl font-light tracking-tight text-[#141625]">DS</span>
        </div>
      );

    case 'brand-banimode':
      return (
        <div className={`${className} flex items-center justify-center gap-1`}>
          <span className="w-5 h-5 rounded-md bg-[#10B981] text-white text-[10px] font-black flex items-center justify-center">
            B
          </span>
          <span className="text-[11px] font-bold text-[#141625] tracking-tight">Banimode</span>
        </div>
      );

    case 'brand-shapino':
      return (
        <div
          className={`${className} rounded-xl bg-[#34C77B] flex flex-col items-center justify-center text-white`}
        >
          <span className="text-sm font-black">ش</span>
          <span className="text-[7px] font-bold opacity-90">شاپی‌نو</span>
        </div>
      );

    case 'brand-footini':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#8B7E6A]">
            FOOTINI
          </span>
        </div>
      );

    case 'brand-mashhad-leather':
      return (
        <div className={`${className} flex flex-col items-center justify-center`}>
          <span className="text-xs font-black text-[#141625]">چرم مشهد</span>
          <span className="w-8 h-0.5 bg-[#141625] mt-1 rounded-full" />
        </div>
      );

    case 'brand-maral':
      return (
        <div className={`${className} flex flex-col items-center justify-center text-[#B45309]`}>
          <svg viewBox="0 0 36 24" className="w-7 h-5" fill="none">
            <path
              d="M8 20C10 12 15 6 18 4C21 6 26 12 28 20"
              stroke="#B45309"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M12 10L8 5M24 10L28 5" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="text-[9px] font-extrabold">مارال چرم</span>
        </div>
      );

    case 'brand-dorsa':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-sm font-black tracking-wider text-[#141625]">DORSA</span>
        </div>
      );

    case 'brand-holiday':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <div className="grid grid-cols-3 gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#141625]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
          </div>
        </div>
      );

    case 'brand-pasazh':
      return (
        <div
          className={`${className} rounded-xl bg-[#E11D48] flex items-center justify-center text-white font-black text-xl`}
        >
          C:
        </div>
      );

    case 'brand-lozi':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <div className="px-2.5 py-1 bg-[#11121F] text-white text-xs font-black tracking-[0.2em]">
            LOZI
          </div>
        </div>
      );

    case 'brand-nicolas':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-sm font-bold tracking-tight text-slate-600">nicolas</span>
        </div>
      );

    case 'brand-shixon':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-xs font-extrabold tracking-widest text-[#7C3AED]">SHIXON</span>
        </div>
      );

    case 'brand-novin':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-xs font-black text-[#DC2626]">نوین چرم</span>
        </div>
      );

    case 'brand-khanoumi':
      return (
        <div className={`${className} flex items-center justify-center`}>
          <span className="text-sm font-black text-[#DB2777]">خانومی</span>
        </div>
      );

    default:
      return (
        <div
          className={`${className} rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-sm`}
        >
          TS
        </div>
      );
  }
};
