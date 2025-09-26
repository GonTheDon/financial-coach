import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function roundTo(value: number, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function parseNumber(input: string | number | null | undefined, fallback = 0) {
  if (input === null || input === undefined) {
    return fallback;
  }
  const num = typeof input === 'number' ? input : Number(String(input).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(num) ? num : fallback;
}

export function formatCurrency(amount: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    ...options
  }).format(amount);
}

export const IST_TIMEZONE = 'Asia/Kolkata';
