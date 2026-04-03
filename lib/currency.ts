// Currency configuration - centralized conversion rates and formatting

export type CurrencyCode = 'USD' | 'TRY' | 'SAR' | 'SYP'

export interface Currency {
  code: CurrencyCode
  name: string
  nameAr: string
  symbol: string
  rate: number // Rate relative to USD (base currency)
}

export const currencies: Record<CurrencyCode, Currency> = {
  USD: {
    code: 'USD',
    name: 'US Dollar',
    nameAr: 'دولار أمريكي',
    symbol: '$',
    rate: 1,
  },
  TRY: {
    code: 'TRY',
    name: 'Turkish Lira',
    nameAr: 'ليرة تركية',
    symbol: '₺',
    rate: 32.5, // Mock rate: 1 USD = 32.5 TRY
  },
  SAR: {
    code: 'SAR',
    name: 'Saudi Riyal',
    nameAr: 'ريال سعودي',
    symbol: 'ر.س',
    rate: 3.75, // Fixed rate: 1 USD = 3.75 SAR
  },
  SYP: {
    code: 'SYP',
    name: 'Syrian Pound',
    nameAr: 'ليرة سورية',
    symbol: 'ل.س',
    rate: 14500, // Mock rate: 1 USD = 14,500 SYP
  },
}

export const defaultCurrency: CurrencyCode = 'SAR'

// Base prices in the app are stored in SAR
// This function converts from SAR to any other currency
export function convertPrice(priceInSAR: number, toCurrency: CurrencyCode): number {
  const sarRate = currencies.SAR.rate
  const targetRate = currencies[toCurrency].rate
  
  // Convert SAR to USD first, then to target currency
  const priceInUSD = priceInSAR / sarRate
  const convertedPrice = priceInUSD * targetRate
  
  return convertedPrice
}

// Format price with proper Arabic number formatting
export function formatPrice(price: number, currencyCode: CurrencyCode): string {
  const currency = currencies[currencyCode]
  const convertedPrice = convertPrice(price, currencyCode)
  
  // Round based on currency
  let roundedPrice: number
  if (currencyCode === 'SYP') {
    // Round to nearest 100 for SYP
    roundedPrice = Math.round(convertedPrice / 100) * 100
  } else if (currencyCode === 'TRY') {
    // Round to 2 decimal places for TRY
    roundedPrice = Math.round(convertedPrice * 100) / 100
  } else {
    // Round to 2 decimal places for USD/SAR
    roundedPrice = Math.round(convertedPrice * 100) / 100
  }
  
  // Format with Arabic locale
  const formatter = new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: currencyCode === 'SYP' ? 0 : 0,
    maximumFractionDigits: currencyCode === 'SYP' ? 0 : 2,
  })
  
  const formattedNumber = formatter.format(roundedPrice)
  
  return `${formattedNumber} ${currency.symbol}`
}

// Get currency label for display
export function getCurrencyLabel(currencyCode: CurrencyCode): string {
  return currencies[currencyCode].nameAr
}
