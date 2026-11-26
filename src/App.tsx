import React, { useEffect, useState } from 'react';
import { BottomTabBar } from './components/BottomTabBar';
import { Header } from './components/Header';
import { MobileOtpLoginModal } from './components/MobileOtpLoginModal';
import { TakSizeLogo } from './components/TakSizeLogo';
import {
  BRANDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_VAULT_ITEMS,
  PRODUCTS,
  STORIES,
  TOPICS,
} from './data/catalogData';
import { DEFAULT_BACKEND_SETTINGS } from './services/appConfigService';
import {
  ActiveView,
  BackendAppSettings,
  MainTab,
  NotificationItem,
  OrderRecord,
  ProductItem,
  StoryItem,
  ThemePreference,
  UserProfile,
} from './types/taksize';
import { BrandsView } from './views/BrandsView';
import { BrowseView } from './views/BrowseView';
import { DiscoverView } from './views/DiscoverView';
import { ProductDetailView } from './views/ProductDetailView';
import { ProfileView } from './views/ProfileView';
import { NotificationsDrawer } from './views/SearchAndNotifications';
import { StoryReaderView } from './views/StoryReaderView';
import { TreasuryView } from './views/TreasuryView';
import { VaultView } from './views/VaultView';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('discover');
  const [isMagazineMode, setIsMagazineMode] = useState(false);
  const [themePreference, setThemePreference] = useState<ThemePreference>('adaptive');
  const [backendSettings, setBackendSettings] = useState<BackendAppSettings>(
    DEFAULT_BACKEND_SETTINGS
  );

  // Detail Views
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);

  // Notifications Drawer (Search completely removed per user spec)
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Mobile OTP Login Modal State (Guest by default; triggers on Checkout / Showcase / Vault Locked)
  const [loginPrompt, setLoginPrompt] = useState<{
    reason: string;
    afterLogin?: () => void;
  } | null>(null);

  // User State (Starts as Guest!)
  const [profile, setProfile] = useState<UserProfile>({
    isLoggedIn: false,
    phone: '',
    name: 'مهسا تهرانی',
    handle: '@mahsa_hunt',
    shoeSize: '۳۸',
    clothingSize: 'M (۳۸)',
    favoriteColors: ['آبی آسمانی', 'قرمز یاقوتی', 'سبز زمردی'],
    familySizes: [],
    vaultKeys: 3,
    dailyKeyClaimed: false,
    city: 'تهران',
  });

  // Saved & Bag State
  const [savedProductIds, setSavedProductIds] = useState<string[]>([
    'prod-wool-coat',
    'prod-crimson-sneaker',
  ]);
  const [savedStoryIds, setSavedStoryIds] = useState<string[]>(['story-one-time-brands']);
  const [bagProductIds, setBagProductIds] = useState<string[]>(['prod-white-sneaker-38']);
  const [bagReservationSeconds, setBagReservationSeconds] = useState<number>(14 * 60 + 52);

  // Vault State
  const [vaultTimers, setVaultTimers] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    INITIAL_VAULT_ITEMS.forEach((v) => {
      map[v.id] = v.initialSecondsLeft;
    });
    return map;
  });
  const [unlockedVaultIds, setUnlockedVaultIds] = useState<string[]>(() =>
    INITIAL_VAULT_ITEMS.filter((v) => v.isInitiallyUnlocked).map((v) => v.id)
  );
  const [remindedVaultIds, setRemindedVaultIds] = useState<string[]>([]);

  // Orders & Notifications
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Adaptive Theme
  const isDarkTheme = (() => {
    if (themePreference === 'dark') return true;
    if (themePreference === 'light') return false;
    if (activeView === 'browse' || activeView === 'today' || activeView === 'profile') return true;
    return false;
  })();

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkTheme) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkTheme]);

  // Live 1-second ticker for Vault countdowns & Bag reservation timer
  useEffect(() => {
    const timer = setInterval(() => {
      setVaultTimers((prev) => {
        const next: Record<string, number> = {};
        for (const key of Object.keys(prev)) {
          next[key] = Math.max(0, prev[key] - 1);
        }
        return next;
      });
      setBagReservationSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigateTab = (tab: MainTab) => {
    setActiveView(tab);
    setIsMagazineMode(false);
    setActiveProduct(null);
    setActiveStory(null);
    if (tab !== 'brands') setSelectedBrandId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTreasury = () => {
    setActiveView('treasury');
    setIsMagazineMode(false);
    setActiveProduct(null);
    setActiveStory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMagazine = () => {
    setActiveView('browse');
    setIsMagazineMode(true);
    setActiveProduct(null);
    setActiveStory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestLogin = (reason: string, afterLogin?: () => void) => {
    setLoginPrompt({ reason, afterLogin });
  };

  const handleOtpVerified = (fullPhone: string) => {
    setProfile((prev) => ({
      ...prev,
      isLoggedIn: true,
      phone: fullPhone,
    }));
    const cb = loginPrompt?.afterLogin;
    setLoginPrompt(null);
    if (cb) cb();
  };

  const handleLogout = () => {
    setProfile((prev) => ({
      ...prev,
      isLoggedIn: false,
      phone: '',
    }));
  };

  const toggleSaveProduct = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const toggleSaveStory = (storyId: string) => {
    setSavedStoryIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]
    );
  };

  const addToBag = (productId: string) => {
    setBagProductIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
    setBagReservationSeconds(15 * 60);
  };

  const removeFromBag = (productId: string) => {
    setBagProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const toggleVaultReminder = (vaultId: string) => {
    setRemindedVaultIds((prev) =>
      prev.includes(vaultId) ? prev.filter((id) => id !== vaultId) : [...prev, vaultId]
    );
  };

  const handleClaimDailyKey = () => {
    if (profile.dailyKeyClaimed) return;
    setProfile((prev) => ({
      ...prev,
      vaultKeys: prev.vaultKeys + 1,
      dailyKeyClaimed: true,
    }));
  };

  const handleCompleteOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'orderNumber' | 'dateLabel' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `ord-${Date.now()}`,
      orderNumber: `TS-${Math.floor(4080 + Math.random() * 900)}`,
      dateLabel: 'امروز',
      status: 'در حال آماده‌سازی',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setBagProductIds([]);
    return newOrder;
  };

  const handleOpenNotification = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === notif.id ? { ...item, read: true } : item))
    );
    if (notif.targetView) {
      setActiveView(notif.targetView);
      setIsMagazineMode(false);
    }
    if (notif.targetProductId) {
      const found = PRODUCTS.find((p) => p.id === notif.targetProductId);
      if (found) setActiveProduct(found);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${
        isDarkTheme ? 'bg-[#11121F] text-white' : 'bg-[#F7F7FA] text-[#141625]'
      }`}
    >
      <Header
        activeView={activeView}
        isMagazineView={isMagazineMode}
        isDarkTheme={isDarkTheme}
        isLoggedIn={profile.isLoggedIn}
        vaultKeys={profile.vaultKeys}
        savedCount={savedProductIds.length + savedStoryIds.length}
        bagCount={bagProductIds.length}
        unreadNotifications={unreadCount}
        onNavigateTab={handleNavigateTab}
        onOpenTreasury={handleOpenTreasury}
        onOpenMagazine={handleOpenMagazine}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      <main className="flex-1">
        {activeProduct ? (
          <ProductDetailView
            product={activeProduct}
            isSaved={savedProductIds.includes(activeProduct.id)}
            inBag={bagProductIds.includes(activeProduct.id)}
            isDarkTheme={isDarkTheme}
            onClose={() => setActiveProduct(null)}
            onToggleSave={() => toggleSaveProduct(activeProduct.id)}
            onAddToBag={() => addToBag(activeProduct.id)}
            onGoToBag={() => {
              setActiveProduct(null);
              handleOpenTreasury();
            }}
          />
        ) : activeStory ? (
          <StoryReaderView
            story={activeStory}
            products={PRODUCTS}
            isSaved={savedStoryIds.includes(activeStory.id)}
            isDarkTheme={isDarkTheme}
            onClose={() => setActiveStory(null)}
            onToggleSave={() => toggleSaveStory(activeStory.id)}
            onOpenProduct={(p) => {
              setActiveStory(null);
              setActiveProduct(p);
            }}
          />
        ) : activeView === 'discover' ? (
          <DiscoverView
            products={PRODUCTS}
            stories={STORIES}
            savedIds={savedProductIds}
            userShoeSize={profile.shoeSize}
            isDarkTheme={isDarkTheme}
            onToggleSave={toggleSaveProduct}
            onOpenProduct={(p) => setActiveProduct(p)}
            onOpenStory={(s) => setActiveStory(s)}
          />
        ) : activeView === 'browse' ? (
          <BrowseView
            topics={TOPICS}
            products={PRODUCTS}
            stories={STORIES}
            savedIds={savedProductIds}
            initialMode={isMagazineMode ? 'magazine' : 'topics'}
            isDarkTheme={isDarkTheme}
            onToggleSave={toggleSaveProduct}
            onOpenProduct={(p) => setActiveProduct(p)}
            onOpenStory={(s) => setActiveStory(s)}
          />
        ) : activeView === 'today' ? (
          <VaultView
            vaultItems={INITIAL_VAULT_ITEMS}
            vaultTimers={vaultTimers}
            unlockedVaultIds={unlockedVaultIds}
            remindedVaultIds={remindedVaultIds}
            products={PRODUCTS}
            vaultKeys={profile.vaultKeys}
            isLoggedIn={profile.isLoggedIn}
            isDarkTheme={isDarkTheme}
            onRequestLogin={handleRequestLogin}
            onToggleReminder={toggleVaultReminder}
            onOpenProduct={(p) => setActiveProduct(p)}
          />
        ) : activeView === 'brands' ? (
          <BrandsView
            brands={BRANDS}
            products={PRODUCTS}
            selectedBrandId={selectedBrandId}
            onSelectBrandId={setSelectedBrandId}
            storyDurationSeconds={backendSettings.brandStoryDurationSeconds}
            isDarkTheme={isDarkTheme}
            onOpenProduct={(p) => setActiveProduct(p)}
          />
        ) : activeView === 'treasury' ? (
          <TreasuryView
            products={PRODUCTS}
            stories={STORIES}
            savedProductIds={savedProductIds}
            savedStoryIds={savedStoryIds}
            bagProductIds={bagProductIds}
            bagReservationSeconds={bagReservationSeconds}
            userName={profile.name}
            userPhone={profile.phone}
            userCity={profile.city}
            isLoggedIn={profile.isLoggedIn}
            isDarkTheme={isDarkTheme}
            onRequestLogin={handleRequestLogin}
            onRemoveSavedProduct={(id) => toggleSaveProduct(id)}
            onRemoveSavedStory={(id) => toggleSaveStory(id)}
            onAddToBag={addToBag}
            onRemoveFromBag={removeFromBag}
            onOpenProduct={(p) => setActiveProduct(p)}
            onOpenStory={(s) => setActiveStory(s)}
            onCompleteOrder={handleCompleteOrder}
            onGoDiscover={() => handleNavigateTab('discover')}
            onGoOrders={() => handleNavigateTab('profile')}
          />
        ) : (
          <ProfileView
            profile={profile}
            orders={orders}
            backendSettings={backendSettings}
            themePreference={themePreference}
            isDarkTheme={isDarkTheme}
            onRequestLogin={handleRequestLogin}
            onLogout={handleLogout}
            onUpdateProfile={(next) => setProfile((prev) => ({ ...prev, ...next }))}
            onClaimDailyKey={handleClaimDailyKey}
            onChangeTheme={setThemePreference}
            onUpdateBackendSettings={(next) =>
              setBackendSettings((prev) => ({ ...prev, ...next }))
            }
            onGoVault={() => handleNavigateTab('today')}
          />
        )}
      </main>

      {/* Clean Desktop Footer */}
      {!activeProduct && !activeStory && (
        <footer
          className={`hidden lg:block border-t py-8 mt-auto ${
            isDarkTheme ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'
          }`}
        >
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between gap-6 text-xs">
            <div className="flex items-center gap-4">
              <TakSizeLogo size="sm" darkText={!isDarkTheme} />
              <span>هر کالا فقط یک عدد یا یک جفت · شکار هوشمند تک‌سایزها</span>
            </div>

            <div className="flex items-center gap-6 font-medium">
              <button
                type="button"
                onClick={() => handleNavigateTab('discover')}
                className="hover:text-[#F0142F] cursor-pointer"
              >
                دیوار کشف
              </button>
              <button
                type="button"
                onClick={() => handleNavigateTab('browse')}
                className="hover:text-[#F0142F] cursor-pointer"
              >
                موضوع‌ها
              </button>
              <button
                type="button"
                onClick={() => handleNavigateTab('today')}
                className="hover:text-[#F0142F] cursor-pointer"
              >
                گاوصندوق
              </button>
              <button
                type="button"
                onClick={() => handleNavigateTab('brands')}
                className="hover:text-[#F0142F] cursor-pointer"
              >
                برندها
              </button>
              <button
                type="button"
                onClick={handleOpenMagazine}
                className="hover:text-[#F0142F] cursor-pointer"
              >
                مجله
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile 5-Tab Bottom Bar: کشف، گشت، امروز، برندها، من */}
      {!activeProduct && !activeStory && (
        <BottomTabBar
          activeView={activeView}
          isDarkTheme={isDarkTheme}
          onSelectTab={handleNavigateTab}
        />
      )}

      {/* Mobile OTP Login Modal (SMS default + Bale health-check fallback) */}
      {loginPrompt && (
        <MobileOtpLoginModal
          reasonText={loginPrompt.reason}
          smsGatewayHealthy={backendSettings.smsGatewayHealthy}
          onToggleSmsHealthForTest={(healthy) =>
            setBackendSettings((prev) => ({ ...prev, smsGatewayHealthy: healthy }))
          }
          onClose={() => setLoginPrompt(null)}
          onVerified={handleOtpVerified}
        />
      )}

      {notificationsOpen && (
        <NotificationsDrawer
          notifications={notifications}
          onClose={() => setNotificationsOpen(false)}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onOpenNotification={handleOpenNotification}
        />
      )}
    </div>
  );
}
