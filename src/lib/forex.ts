import { ForexRate } from '../types';

// Default live forex rates (updated with current global market values)
export const DEFAULT_FOREX_RATES: Record<string, ForexRate> = {
  INR: {
    pair: 'USD/INR',
    rate: 83.65,
    symbol: '₹',
    currencyCode: 'INR',
    country: 'India',
    flag: '🇮🇳',
    region: 'South Asia',
    change24h: 0.12,
    rateInInr: 1.0,
    lastUpdated: new Date().toISOString(),
  },
  USD: {
    pair: 'USD/USD',
    rate: 1.0,
    symbol: '$',
    currencyCode: 'USD',
    country: 'United States',
    flag: '🇺🇸',
    region: 'Americas',
    change24h: 0.0,
    rateInInr: 83.65,
    lastUpdated: new Date().toISOString(),
  },
  EUR: {
    pair: 'USD/EUR',
    rate: 0.92,
    symbol: '€',
    currencyCode: 'EUR',
    country: 'Eurozone (Europe)',
    flag: '🇪🇺',
    region: 'Europe',
    change24h: -0.05,
    rateInInr: 90.92,
    lastUpdated: new Date().toISOString(),
  },
  CNY: {
    pair: 'USD/CNY',
    rate: 7.18,
    symbol: '¥',
    currencyCode: 'CNY',
    country: 'China',
    flag: '🇨🇳',
    region: 'East Asia',
    change24h: 0.08,
    rateInInr: 11.65,
    lastUpdated: new Date().toISOString(),
  },
  JPY: {
    pair: 'USD/JPY',
    rate: 154.5,
    symbol: '¥',
    currencyCode: 'JPY',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'East Asia',
    change24h: -0.15,
    rateInInr: 0.541,
    lastUpdated: new Date().toISOString(),
  },
  KRW: {
    pair: 'USD/KRW',
    rate: 1380.0,
    symbol: '₩',
    currencyCode: 'KRW',
    country: 'South Korea',
    flag: '🇰🇷',
    region: 'East Asia',
    change24h: 0.1,
    rateInInr: 0.0606,
    lastUpdated: new Date().toISOString(),
  },
  // Southeast Asia
  SGD: {
    pair: 'USD/SGD',
    rate: 1.35,
    symbol: 'S$',
    currencyCode: 'SGD',
    country: 'Singapore',
    flag: '🇸🇬',
    region: 'Southeast Asia',
    change24h: 0.02,
    rateInInr: 61.96,
    lastUpdated: new Date().toISOString(),
  },
  THB: {
    pair: 'USD/THB',
    rate: 36.5,
    symbol: '฿',
    currencyCode: 'THB',
    country: 'Thailand',
    flag: '🇹🇭',
    region: 'Southeast Asia',
    change24h: -0.04,
    rateInInr: 2.29,
    lastUpdated: new Date().toISOString(),
  },
  VND: {
    pair: 'USD/VND',
    rate: 25450.0,
    symbol: '₫',
    currencyCode: 'VND',
    country: 'Vietnam',
    flag: '🇻🇳',
    region: 'Southeast Asia',
    change24h: 0.05,
    rateInInr: 0.00329,
    lastUpdated: new Date().toISOString(),
  },
  IDR: {
    pair: 'USD/IDR',
    rate: 16200.0,
    symbol: 'Rp',
    currencyCode: 'IDR',
    country: 'Indonesia',
    flag: '🇮🇩',
    region: 'Southeast Asia',
    change24h: -0.12,
    rateInInr: 0.00516,
    lastUpdated: new Date().toISOString(),
  },
  PHP: {
    pair: 'USD/PHP',
    rate: 58.4,
    symbol: '₱',
    currencyCode: 'PHP',
    country: 'Philippines',
    flag: '🇵🇭',
    region: 'Southeast Asia',
    change24h: -0.08,
    rateInInr: 1.43,
    lastUpdated: new Date().toISOString(),
  },
  MYR: {
    pair: 'USD/MYR',
    rate: 4.72,
    symbol: 'RM',
    currencyCode: 'MYR',
    country: 'Malaysia',
    flag: '🇲🇾',
    region: 'Southeast Asia',
    change24h: 0.03,
    rateInInr: 17.72,
    lastUpdated: new Date().toISOString(),
  },
  // Middle East & Gulf (GCC)
  AED: {
    pair: 'USD/AED',
    rate: 3.67,
    symbol: 'AED',
    currencyCode: 'AED',
    country: 'United Arab Emirates (Dubai/Abu Dhabi)',
    flag: '🇦🇪',
    region: 'Middle East & Gulf',
    change24h: 0.0,
    rateInInr: 22.79,
    lastUpdated: new Date().toISOString(),
  },
  SAR: {
    pair: 'USD/SAR',
    rate: 3.75,
    symbol: 'SAR',
    currencyCode: 'SAR',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    region: 'Middle East & Gulf',
    change24h: 0.0,
    rateInInr: 22.31,
    lastUpdated: new Date().toISOString(),
  },
  QAR: {
    pair: 'USD/QAR',
    rate: 3.64,
    symbol: 'QAR',
    currencyCode: 'QAR',
    country: 'Qatar',
    flag: '🇶🇦',
    region: 'Middle East & Gulf',
    change24h: 0.0,
    rateInInr: 22.98,
    lastUpdated: new Date().toISOString(),
  },
  KWD: {
    pair: 'USD/KWD',
    rate: 0.307,
    symbol: 'KWD',
    currencyCode: 'KWD',
    country: 'Kuwait',
    flag: '🇰🇼',
    region: 'Middle East & Gulf',
    change24h: 0.01,
    rateInInr: 272.48,
    lastUpdated: new Date().toISOString(),
  },
  OMR: {
    pair: 'USD/OMR',
    rate: 0.385,
    symbol: 'OMR',
    currencyCode: 'OMR',
    country: 'Oman',
    flag: '🇴🇲',
    region: 'Middle East & Gulf',
    change24h: 0.0,
    rateInInr: 217.27,
    lastUpdated: new Date().toISOString(),
  },
  BHD: {
    pair: 'USD/BHD',
    rate: 0.376,
    symbol: 'BHD',
    currencyCode: 'BHD',
    country: 'Bahrain',
    flag: '🇧🇭',
    region: 'Middle East & Gulf',
    change24h: 0.0,
    rateInInr: 222.47,
    lastUpdated: new Date().toISOString(),
  },
  // Russia
  RUB: {
    pair: 'USD/RUB',
    rate: 88.5,
    symbol: '₽',
    currencyCode: 'RUB',
    country: 'Russia',
    flag: '🇷🇺',
    region: 'Russia & Eurasia',
    change24h: 0.35,
    rateInInr: 0.945,
    lastUpdated: new Date().toISOString(),
  },
  // Additional Americas & Africa
  MXN: {
    pair: 'USD/MXN',
    rate: 18.25,
    symbol: '$',
    currencyCode: 'MXN',
    country: 'Mexico',
    flag: '🇲🇽',
    region: 'Americas',
    change24h: 0.25,
    rateInInr: 4.58,
    lastUpdated: new Date().toISOString(),
  },
  NGN: {
    pair: 'USD/NGN',
    rate: 1540.0,
    symbol: '₦',
    currencyCode: 'NGN',
    country: 'Nigeria',
    flag: '🇳🇬',
    region: 'Africa',
    change24h: 0.5,
    rateInInr: 0.0543,
    lastUpdated: new Date().toISOString(),
  },
};

export function computeInrRates(rates: Record<string, ForexRate>): Record<string, ForexRate> {
  const inrRatePerUsd = rates['INR']?.rate || 83.65;
  const computed: Record<string, ForexRate> = {};

  Object.keys(rates).forEach((code) => {
    const item = rates[code];
    const inrValue = Number((inrRatePerUsd / item.rate).toFixed(4));
    computed[code] = {
      ...item,
      rateInInr: item.currencyCode === 'INR' ? 1 : inrValue,
    };
  });

  return computed;
}

export async function fetchLiveForexRates(): Promise<Record<string, ForexRate>> {
  try {
    const response = await fetch('/api/forex');
    if (response.ok) {
      const data = await response.json();
      if (data && data.rates) {
        return computeInrRates(data.rates);
      }
    }
  } catch {
    // Fallback if API fails
  }

  const freshRates = { ...DEFAULT_FOREX_RATES };
  const now = new Date().toISOString();
  Object.keys(freshRates).forEach((code) => {
    freshRates[code] = {
      ...freshRates[code],
      lastUpdated: now,
    };
  });
  return computeInrRates(freshRates);
}

export function convertUsdcToLocal(usdcAmount: number, rate: number): number {
  return Number((usdcAmount * rate).toFixed(2));
}

export function calculateRemittanceSavings(usdcAmount: number): {
  traditionalFee: number;
  remitFairFee: number;
  savedAmount: number;
  savedPercentage: number;
} {
  const traditionalFee = Math.max(15, Number((usdcAmount * 0.065).toFixed(2)));
  const remitFairFee = 0.01;
  const savedAmount = Number((traditionalFee - remitFairFee).toFixed(2));
  const savedPercentage = Number(((savedAmount / traditionalFee) * 100).toFixed(1));

  return {
    traditionalFee,
    remitFairFee,
    savedAmount,
    savedPercentage,
  };
}
