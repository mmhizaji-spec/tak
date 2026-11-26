const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function toEnglishDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

/**
 * Normalizes any pasted/typed Iranian mobile number into the 9 digits after "09".
 * Handles: 09196070718, +989196070718, 00989196070718, 989196070718, 9196070718, ۰۹۱۹...
 */
export function extractIranianMobileSuffix(rawInput: string): string {
  let cleaned = toEnglishDigits(rawInput).replace(/[^\d+]/g, '');

  if (cleaned.startsWith('+98')) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.startsWith('0098')) {
    cleaned = cleaned.slice(4);
  } else if (cleaned.startsWith('98') && cleaned.length >= 11) {
    cleaned = cleaned.slice(2);
  }

  if (cleaned.startsWith('09')) {
    cleaned = cleaned.slice(2);
  } else if (cleaned.startsWith('9') && cleaned.length === 10) {
    cleaned = cleaned.slice(1);
  } else if (cleaned.startsWith('0') && cleaned.length > 1) {
    cleaned = cleaned.slice(1);
  }

  return cleaned.replace(/\D/g, '').slice(0, 9);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(amount);
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return toPersianDigits(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
}

export function getRarityLabel(tier: 'rare' | 'rarer' | 'legendary'): string {
  switch (tier) {
    case 'legendary':
      return 'افسانه‌ای';
    case 'rarer':
      return 'نادرتر';
    case 'rare':
      return 'نادر';
  }
}

export function getDiscountPercent(price: number, original: number): number {
  if (original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}
