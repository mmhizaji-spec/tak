export type MainTab = 'discover' | 'browse' | 'today' | 'brands' | 'profile';
export type ActiveView = MainTab | 'treasury';

export type RarityTier = 'rare' | 'rarer' | 'legendary';

export type IllustrationKind =
  | 'sneaker'
  | 'coat'
  | 'shirt'
  | 'bag'
  | 'boot'
  | 'trench'
  | 'loafers';

export type ThemePreference = 'adaptive' | 'dark' | 'light';

export interface ProductMeasurements {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  title: string;
  brand: string;
  brandId: string;
  category: 'کفش' | 'کت و پالتو' | 'پیراهن' | 'کیف' | 'بوتین';
  size: string;
  colorName: string;
  cardBg: string;
  cardTextDark?: boolean;
  illustration: IllustrationKind;
  primaryColor: string;
  secondaryColor?: string;
  accentColor?: string;
  scarcityLabel: string;
  priceToman: number;
  originalPriceToman: number;
  rarityTier?: RarityTier;
  whyOneLeft: string;
  description: string;
  material: string;
  origin: string;
  measurements: ProductMeasurements[];
  discoveryTags: string[];
  topicIds: string[];
  isOddColor?: boolean;
  isSurprise?: boolean;
}

export interface BrandStorySlide {
  id: string;
  kicker: string;
  title: string;
  caption: string;
  bgColor: string;
  textDark?: boolean;
  illustration: IllustrationKind;
  primaryColor: string;
  secondaryColor?: string;
  accentColor?: string;
  linkedProductId?: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  latinMark: string;
  tagline: string;
  origin: string;
  accentBg: string;
  accentText: string;
  clicksLast24h: number;
  stories: BrandStorySlide[];
}

export interface StoryItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  readTime: string;
  author: string;
  publishedDate: string;
  variant: 'editorial' | 'reel';
  cardBg: string;
  paragraphs: string[];
  pullQuote: string;
  featuredProductIds: string[];
  discoveryTags: string[];
}

export interface TopicCollection {
  id: string;
  title: string;
  subtitle: string;
  countLabel: string;
  cardBg: string;
  isDarkText: boolean;
  illustration: IllustrationKind;
  primaryColor: string;
  secondaryColor?: string;
  accentColor?: string;
  filterKey: string;
  featuredLarge?: boolean;
  editorialIntro: string;
  productIds: string[];
}

export interface VaultItem {
  id: string;
  productId: string;
  rarity: RarityTier;
  initialSecondsLeft: number;
  isInitiallyUnlocked: boolean;
  hintTitle: string;
  blurredCategory: IllustrationKind;
  keyCost: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  read: boolean;
  targetView?: ActiveView;
  targetProductId?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  dateLabel: string;
  status: 'در حال آماده‌سازی' | 'ارسال شده' | 'تحویل داده شده';
  totalToman: number;
  paymentMethod: string;
  addressSummary: string;
  items: {
    productId: string;
    title: string;
    brand: string;
    size: string;
    priceToman: number;
    illustration: IllustrationKind;
    primaryColor: string;
    secondaryColor?: string;
    accentColor?: string;
  }[];
}

export interface FamilyMemberSize {
  id: string;
  relation: string;
  shoeSize: string;
  clothingSize: string;
}

export interface UserProfile {
  isLoggedIn: boolean;
  phone: string;
  name: string;
  handle: string;
  shoeSize: string;
  clothingSize: string;
  favoriteColors: string[];
  familySizes: FamilyMemberSize[];
  vaultKeys: number;
  dailyKeyClaimed: boolean;
  city: string;
}

export interface BackendAppSettings {
  brandStoryDurationSeconds: number; // default 20s from backend settings
  smsGatewayHealthy: boolean; // if false -> Bale OTP fallback activates
  brandsSortWindowHours: number; // 24h clicks sort window
}
