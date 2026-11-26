import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { FashionIllustration } from '../components/FashionIllustration';
import { OrderRecord, ProductItem, StoryItem } from '../types/taksize';
import { formatCountdown, formatToman, toPersianDigits } from '../utils/formatters';

interface TreasuryViewProps {
  products: ProductItem[];
  stories: StoryItem[];
  savedProductIds: string[];
  savedStoryIds: string[];
  bagProductIds: string[];
  bagReservationSeconds: number;
  userName: string;
  userPhone: string;
  userCity: string;
  isLoggedIn: boolean;
  isDarkTheme: boolean;
  onRequestLogin: (reason: string, afterLogin?: () => void) => void;
  onRemoveSavedProduct: (id: string) => void;
  onRemoveSavedStory: (id: string) => void;
  onAddToBag: (id: string) => void;
  onRemoveFromBag: (id: string) => void;
  onOpenProduct: (product: ProductItem) => void;
  onOpenStory: (story: StoryItem) => void;
  onCompleteOrder: (order: Omit<OrderRecord, 'id' | 'orderNumber' | 'dateLabel' | 'status'>) => OrderRecord;
  onGoDiscover: () => void;
  onGoOrders: () => void;
}

export const TreasuryView: React.FC<TreasuryViewProps> = ({
  products,
  stories,
  savedProductIds,
  savedStoryIds,
  bagProductIds,
  bagReservationSeconds,
  userName,
  userPhone,
  userCity,
  isLoggedIn,
  isDarkTheme,
  onRequestLogin,
  onRemoveSavedProduct,
  onRemoveSavedStory,
  onAddToBag,
  onRemoveFromBag,
  onOpenProduct,
  onOpenStory,
  onCompleteOrder,
  onGoDiscover,
  onGoOrders,
}) => {
  const [subTab, setSubTab] = useState<'saved' | 'bag'>(bagProductIds.length > 0 ? 'bag' : 'saved');
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'form' | 'confirmed'>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [receiverName, setReceiverName] = useState(userName || '');
  const [phone, setPhone] = useState(userPhone || '');
  const [city, setCity] = useState(userCity);
  const [address, setAddress] = useState('خیابان ولیعصر، کوچه نیلوفر، پلاک ۱۸، واحد ۴');
  const [postalCode, setPostalCode] = useState('۱۹۶۷۸۳۴۱۲۱');
  const [shippingMethod, setShippingMethod] = useState<'express' | 'post'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod' | 'digikala'>('online');
  const [formError, setFormError] = useState<string | null>(null);

  React.useEffect(() => {
    if (userPhone) setPhone(userPhone);
    if (userName) setReceiverName(userName);
  }, [userPhone, userName]);

  const savedProducts = products.filter((p) => savedProductIds.includes(p.id));
  const savedStories = stories.filter((s) => savedStoryIds.includes(s.id));
  const bagProducts = products.filter((p) => bagProductIds.includes(p.id));

  const subtotal = bagProducts.reduce((sum, p) => sum + p.priceToman, 0);
  const shippingCost =
    subtotal === 0 ? 0 : subtotal >= 5000000 ? 0 : shippingMethod === 'express' ? 95000 : 55000;
  const totalAmount = subtotal + shippingCost;

  const handleProceedToCheckoutForm = () => {
    if (!isLoggedIn) {
      onRequestLogin(
        'برای ثبت سفارش و تکمیل خرید تک‌سایز، ابتدا شماره موبایل خود را تایید کنید.',
        () => setCheckoutStep('form')
      );
      return;
    }
    setCheckoutStep('form');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      onRequestLogin('برای ثبت نهایی سفارش ابتدا باید با شماره موبایل وارد شوید.');
      return;
    }
    if (!receiverName.trim() || !phone.trim() || !address.trim()) {
      setFormError('لطفاً نام گیرنده، شماره تماس و آدرس دقیق را وارد کنید.');
      return;
    }
    setFormError(null);
    const paymentLabel =
      paymentMethod === 'online'
        ? 'پرداخت آنلاین'
        : paymentMethod === 'cod'
          ? 'پرداخت در محل'
          : 'تکمیل خرید از درگاه دیجی‌کالا';

    const created = onCompleteOrder({
      totalToman: totalAmount,
      paymentMethod: paymentLabel,
      addressSummary: `${city}، ${address}`,
      items: bagProducts.map((p) => ({
        productId: p.id,
        title: p.title,
        brand: p.brand,
        size: p.size,
        priceToman: p.priceToman,
        illustration: p.illustration,
        primaryColor: p.primaryColor,
        secondaryColor: p.secondaryColor,
        accentColor: p.accentColor,
      })),
    });
    setConfirmedOrder(created);
    setCheckoutStep('confirmed');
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
            گنجینه من
          </h1>
          <p className={`text-sm mt-1 ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
            کالاهای تک‌سایز نشان‌شده، داستان‌های محبوب و سبد خرید اختصاصی شما
          </p>
        </div>

        {/* Segmented Tabs */}
        <div
          className={`inline-flex items-center p-1 rounded-xl self-start sm:self-auto ${
            isDarkTheme ? 'bg-white/10' : 'bg-slate-200/70'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setSubTab('saved');
              setCheckoutStep('bag');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'saved'
                ? 'bg-[#141625] text-white'
                : isDarkTheme
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#141625]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>نشان‌شده‌ها ({toPersianDigits(savedProducts.length + savedStories.length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('bag')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'bag'
                ? 'bg-[#F0142F] text-white'
                : isDarkTheme
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#141625]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>سبد خرید ({toPersianDigits(bagProducts.length)})</span>
          </button>
        </div>
      </div>

      {/* SAVED TREASURES TAB */}
      {subTab === 'saved' && (
        <div className="space-y-8">
          {savedProducts.length === 0 && savedStories.length === 0 ? (
            <div
              className={`rounded-3xl p-12 text-center border ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/10 text-slate-300'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <Heart className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <h2 className="text-base font-bold mb-1">گنجینه شما هنوز خالی است</h2>
              <p className="text-xs opacity-80 mb-5">
                هر کالا یا داستانی که دوست داشتید را نشان کنید تا از دست نرود.
              </p>
              <button
                type="button"
                onClick={onGoDiscover}
                className="px-5 py-2.5 rounded-xl bg-[#F0142F] text-white text-xs font-bold cursor-pointer"
              >
                گشتن در دیوار کشف
              </button>
            </div>
          ) : (
            <>
              {savedProducts.length > 0 && (
                <section>
                  <h2
                    className={`text-sm font-bold mb-4 ${
                      isDarkTheme ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    کالاهای تک‌سایز نشان‌شده ({toPersianDigits(savedProducts.length)})
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {savedProducts.map((p) => {
                      const inBag = bagProductIds.includes(p.id);
                      return (
                        <article
                          key={p.id}
                          className={`rounded-3xl p-5 border flex flex-col justify-between ${
                            isDarkTheme
                              ? 'bg-[#181A2C] border-white/10 text-white'
                              : 'bg-white border-slate-200 text-[#141625]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-bold text-[#F0142F]">
                                {p.scarcityLabel} · فقط ۱ عدد
                              </span>
                              <h3
                                onClick={() => onOpenProduct(p)}
                                className="text-base font-bold mt-0.5 cursor-pointer hover:text-[#F0142F]"
                              >
                                {p.title}
                              </h3>
                              <p className="text-xs opacity-70">
                                {p.brand} · {p.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label="حذف از نشان‌شده‌ها"
                              onClick={() => onRemoveSavedProduct(p.id)}
                              className="p-2 rounded-full hover:bg-rose-500/10 text-slate-400 hover:text-[#F0142F] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div
                            onClick={() => onOpenProduct(p)}
                            style={{ backgroundColor: p.cardBg }}
                            className="my-4 h-36 rounded-2xl flex items-center justify-center cursor-pointer"
                          >
                            <FashionIllustration
                              kind={p.illustration}
                              primaryColor={p.primaryColor}
                              secondaryColor={p.secondaryColor}
                              accentColor={p.accentColor}
                              className="w-24 h-24"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-extrabold tabular-nums">
                              {formatToman(p.priceToman)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                if (!inBag) onAddToBag(p.id);
                                setSubTab('bag');
                              }}
                              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                inBag
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#141625] hover:bg-slate-800 text-white'
                              }`}
                            >
                              {inBag ? 'در سبد خرید' : 'انتقال به سبد'}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {savedStories.length > 0 && (
                <section>
                  <h2
                    className={`text-sm font-bold mb-4 ${
                      isDarkTheme ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    داستان‌ها و موضوع‌های ذخیره‌شده
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedStories.map((s) => (
                      <article
                        key={s.id}
                        className={`rounded-3xl p-5 border flex items-center justify-between gap-4 ${
                          isDarkTheme
                            ? 'bg-[#181A2C] border-white/10 text-white'
                            : 'bg-white border-slate-200 text-[#141625]'
                        }`}
                      >
                        <div className="cursor-pointer" onClick={() => onOpenStory(s)}>
                          <div className="text-[11px] font-semibold text-[#F0142F] mb-1">
                            {s.kicker} · {s.readTime}
                          </div>
                          <h3 className="text-sm font-bold">{s.title}</h3>
                        </div>
                        <button
                          type="button"
                          aria-label="حذف داستان"
                          onClick={() => onRemoveSavedStory(s.id)}
                          className="p-2 rounded-full hover:bg-rose-500/10 text-slate-400 hover:text-[#F0142F] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {/* SHOPPING BAG & CHECKOUT TAB */}
      {subTab === 'bag' && (
        <>
          {checkoutStep === 'confirmed' && confirmedOrder ? (
            <div
              className={`max-w-2xl mx-auto rounded-3xl p-6 lg:p-10 border text-center ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-emerald-500/30 text-white'
                  : 'bg-white border-emerald-200 text-[#141625]'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="inline-flex items-center gap-2 mb-3">
                <img
                  src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                  alt="تاییدیه تک‌سایز"
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-md object-cover"
                />
                <span className="text-xs font-bold text-emerald-500">تضمین شکار موفق تک‌سایز</span>
              </div>

              <h2 className="text-2xl font-extrabold mb-2">
                سفارش #{confirmedOrder.orderNumber} ثبت شد
              </h2>
              <p className={`text-sm mb-6 ${isDarkTheme ? 'text-slate-300' : 'text-slate-600'}`}>
                کالاهای تک‌سایز این سفارش به نام شما قفل شدند و از انبار تک‌سایز آماده ارسال می‌شوند.
              </p>

              <div
                className={`rounded-2xl p-4 text-right text-xs space-y-2.5 mb-6 ${
                  isDarkTheme ? 'bg-white/5' : 'bg-slate-50'
                }`}
              >
                <div className="flex justify-between">
                  <span className="opacity-70">تاریخ ثبت:</span>
                  <span className="font-bold">{confirmedOrder.dateLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">روش پرداخت:</span>
                  <span className="font-bold">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">آدرس تحویل:</span>
                  <span className="font-bold truncate max-w-[240px]">
                    {confirmedOrder.addressSummary}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-current/10">
                  <span className="opacity-70">مبلغ کل:</span>
                  <span className="font-extrabold text-sm tabular-nums text-[#F0142F]">
                    {formatToman(confirmedOrder.totalToman)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onGoOrders}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#141625] text-white text-xs font-bold cursor-pointer"
                >
                  پیگیری در سفارش‌های من
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep('bag');
                    onGoDiscover();
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#F0142F] text-white text-xs font-bold cursor-pointer"
                >
                  ادامه کشف کالاها
                </button>
              </div>
            </div>
          ) : bagProducts.length === 0 ? (
            <div
              className={`rounded-3xl p-12 text-center border ${
                isDarkTheme
                  ? 'bg-[#181A2C] border-white/10 text-slate-300'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <h2 className="text-base font-bold mb-1">سبد خرید شما خالی است</h2>
              <p className="text-xs opacity-80 mb-5">
                یادتان باشد هر کالای تک‌سایز فقط یک عدد است و ممکن است شکارچی دیگری آن را بخرد!
              </p>
              <button
                type="button"
                onClick={onGoDiscover}
                className="px-5 py-2.5 rounded-xl bg-[#F0142F] text-white text-xs font-bold cursor-pointer"
              >
                کشف کالاهای موجود
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Items or Checkout Form */}
              <div className="lg:col-span-8 space-y-4">
                <div
                  className={`rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border ${
                    isDarkTheme
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>این قطعات تک‌سایز موقتاً برای شما رزرو شده‌اند:</span>
                  </div>
                  <span className="font-mono text-sm font-extrabold tabular-nums">
                    {formatCountdown(bagReservationSeconds)}
                  </span>
                </div>

                {checkoutStep === 'bag' ? (
                  <div className="space-y-3">
                    {bagProducts.map((p) => (
                      <div
                        key={p.id}
                        className={`rounded-3xl p-4 lg:p-5 border flex items-center justify-between gap-4 ${
                          isDarkTheme
                            ? 'bg-[#181A2C] border-white/10 text-white'
                            : 'bg-white border-slate-200 text-[#141625]'
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div
                            onClick={() => onOpenProduct(p)}
                            style={{ backgroundColor: p.cardBg }}
                            className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            <FashionIllustration
                              kind={p.illustration}
                              primaryColor={p.primaryColor}
                              secondaryColor={p.secondaryColor}
                              accentColor={p.accentColor}
                              className="w-14 h-14"
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#F0142F]">
                              {p.scarcityLabel} · آخرین موجودی
                            </div>
                            <h3
                              onClick={() => onOpenProduct(p)}
                              className="text-sm lg:text-base font-bold truncate cursor-pointer"
                            >
                              {p.title}
                            </h3>
                            <p className="text-xs opacity-70 mt-0.5">
                              {p.brand} · {p.size} · {p.colorName}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="text-sm lg:text-base font-extrabold tabular-nums">
                            {formatToman(p.priceToman)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveFromBag(p.id)}
                            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-[#F0142F] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>حذف</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <form
                    id="taksize-checkout-form"
                    onSubmit={handleSubmitOrder}
                    className={`rounded-3xl p-5 lg:p-7 border space-y-5 ${
                      isDarkTheme
                        ? 'bg-[#181A2C] border-white/10 text-white'
                        : 'bg-white border-slate-200 text-[#141625]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-extrabold flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[#F0142F]" />
                        <span>مشخصات ارسال و پرداخت</span>
                      </h2>
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('bag')}
                        className="text-xs font-semibold text-slate-400 hover:text-[#F0142F] cursor-pointer"
                      >
                        بازگشت به سبد
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 opacity-80">
                          نام و نام خانوادگی
                        </label>
                        <input
                          type="text"
                          value={receiverName}
                          onChange={(e) => setReceiverName(e.target.value)}
                          placeholder="مثلاً مهسا تهرانی"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#F0142F] ${
                            isDarkTheme
                              ? 'bg-[#11121F] border-white/15 text-white'
                              : 'bg-slate-50 border-slate-200 text-[#141625]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 opacity-80">
                          شماره موبایل تاییدشده
                        </label>
                        <input
                          type="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F0142F] ${
                            isDarkTheme
                              ? 'bg-[#11121F] border-white/15 text-white'
                              : 'bg-slate-50 border-slate-200 text-[#141625]'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 opacity-80">شهر</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#F0142F] ${
                            isDarkTheme
                              ? 'bg-[#11121F] border-white/15 text-white'
                              : 'bg-slate-50 border-slate-200 text-[#141625]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 opacity-80">
                          کد پستی
                        </label>
                        <input
                          type="text"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F0142F] ${
                            isDarkTheme
                              ? 'bg-[#11121F] border-white/15 text-white'
                              : 'bg-slate-50 border-slate-200 text-[#141625]'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 opacity-80">
                        آدرس کامل پستی
                      </label>
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#F0142F] ${
                          isDarkTheme
                            ? 'bg-[#11121F] border-white/15 text-white'
                            : 'bg-slate-50 border-slate-200 text-[#141625]'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-2">
                        <span className="block text-xs font-semibold opacity-80">شیوه ارسال</span>
                        <button
                          type="button"
                          onClick={() => setShippingMethod('express')}
                          className={`w-full p-3 rounded-xl border text-right text-xs flex justify-between items-center cursor-pointer ${
                            shippingMethod === 'express'
                              ? 'border-[#F0142F] bg-[#F0142F]/10 font-bold'
                              : isDarkTheme
                                ? 'border-white/10'
                                : 'border-slate-200'
                          }`}
                        >
                          <span>پیک ویژه تک‌سایز (تحویل فردا)</span>
                          <span className="tabular-nums">
                            {subtotal >= 5000000 ? 'رایگان' : '۹۵,۰۰۰ ت'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShippingMethod('post')}
                          className={`w-full p-3 rounded-xl border text-right text-xs flex justify-between items-center cursor-pointer ${
                            shippingMethod === 'post'
                              ? 'border-[#F0142F] bg-[#F0142F]/10 font-bold'
                              : isDarkTheme
                                ? 'border-white/10'
                                : 'border-slate-200'
                          }`}
                        >
                          <span>پست پیشتاز سراسر کشور</span>
                          <span className="tabular-nums">
                            {subtotal >= 5000000 ? 'رایگان' : '۵۵,۰۰۰ ت'}
                          </span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        <span className="block text-xs font-semibold opacity-80">روش پرداخت</span>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('online')}
                          className={`w-full p-3 rounded-xl border text-right text-xs flex justify-between items-center cursor-pointer ${
                            paymentMethod === 'online'
                              ? 'border-[#F0142F] bg-[#F0142F]/10 font-bold'
                              : isDarkTheme
                                ? 'border-white/10'
                                : 'border-slate-200'
                          }`}
                        >
                          <span>پرداخت مستقیم شتاب</span>
                          <span>آنی</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('digikala')}
                          className={`w-full p-3 rounded-xl border text-right text-xs flex justify-between items-center cursor-pointer ${
                            paymentMethod === 'digikala'
                              ? 'border-[#F0142F] bg-[#F0142F]/10 font-bold'
                              : isDarkTheme
                                ? 'border-white/10'
                                : 'border-slate-200'
                          }`}
                        >
                          <span>خرید با درگاه دیجی‌کالا</span>
                          <span>یکپارچه</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('cod')}
                          className={`w-full p-3 rounded-xl border text-right text-xs flex justify-between items-center cursor-pointer ${
                            paymentMethod === 'cod'
                              ? 'border-[#F0142F] bg-[#F0142F]/10 font-bold'
                              : isDarkTheme
                                ? 'border-white/10'
                                : 'border-slate-200'
                          }`}
                        >
                          <span>پرداخت در محل (تهران)</span>
                          <span>کارت‌خوان</span>
                        </button>
                      </div>
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-[#F0142F]/15 text-[#F0142F] text-xs font-semibold">
                        {formError}
                      </div>
                    )}
                  </form>
                )}
              </div>

              {/* Order Summary */}
              <aside
                className={`lg:col-span-4 rounded-3xl p-6 border sticky top-24 ${
                  isDarkTheme
                    ? 'bg-[#181A2C] border-white/10 text-white'
                    : 'bg-white border-slate-200 text-[#141625]'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <img
                    src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
                    alt="تک‌سایز"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                  <h2 className="text-base font-extrabold">خلاصه سفارش تک‌سایز</h2>
                </div>

                <div className="space-y-3 text-xs pb-4 border-b border-current/10">
                  <div className="flex justify-between">
                    <span className="opacity-70">جمع کالاها ({toPersianDigits(bagProducts.length)} مورد)</span>
                    <span className="font-bold tabular-nums">{formatToman(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">هزینه ارسال</span>
                    <span className="font-bold tabular-nums">
                      {shippingCost === 0 ? 'رایگان (خرید بالای ۵ میلیون)' : formatToman(shippingCost)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4">
                  <span className="text-sm font-bold">مبلغ قابل پرداخت</span>
                  <span className="text-lg font-extrabold text-[#F0142F] tabular-nums">
                    {formatToman(totalAmount)}
                  </span>
                </div>

                {checkoutStep === 'bag' ? (
                  <button
                    type="button"
                    onClick={handleProceedToCheckoutForm}
                    className="w-full py-3.5 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-sm font-extrabold cursor-pointer transition-colors"
                  >
                    {isLoggedIn ? 'ادامه و ثبت آدرس ارسال' : 'تایید موبایل و ثبت سفارش'}
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="taksize-checkout-form"
                    className="w-full py-3.5 rounded-xl bg-[#F0142F] hover:bg-[#d81129] text-white text-sm font-extrabold cursor-pointer transition-colors"
                  >
                    تایید و ثبت نهایی سفارش
                  </button>
                )}

                <p className="text-[11px] opacity-65 mt-4 leading-relaxed flex items-start gap-2">
                  <PackageCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                  <span>
                    تضمین اصالت، کنترل کیفی دستی و بسته‌بندی اختصاصی تک‌سایز برای تمامی سفارش‌ها.
                  </span>
                </p>
              </aside>
            </div>
          )}
        </>
      )}
    </div>
  );
};
