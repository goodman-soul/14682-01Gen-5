import type { Promotion } from '@/types';

export function getActivePromotions(
  promotions: Promotion[], now: Date = new Date()): Promotion[] {
  return promotions.filter(p => {
    if (!p.isActive) return false;
    const end = new Date(p.endDate);
    const start = new Date(p.startDate);
    return now >= start && now <= end;
  });
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function isPromotionExpiringSoon(promotion: Promotion, days: number = 7): boolean {
  const now = new Date();
  const end = new Date(promotion.endDate);
  const diffMs = end.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return diffDays <= days && diffDays >= 0;
}
