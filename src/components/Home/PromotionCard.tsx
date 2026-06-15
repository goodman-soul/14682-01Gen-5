import { Clock } from 'lucide-react';
import type { Promotion } from '@/types';
import { formatDate, isPromotionExpiringSoon } from '@/utils/dateFilter';

interface PromotionCardProps {
  promotion: Promotion;
  delay?: number;
}

export default function PromotionCard({ promotion, delay = 0 }: PromotionCardProps) {
  const expiringSoon = isPromotionExpiringSoon(promotion);

  return (
    <div
      className="group bg-brand-gray border border-brand-lightgray rounded-sm overflow-hidden card-hover animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={promotion.imageUrl}
          alt={promotion.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 bg-brand-red text-white text-xs font-medium rounded-sm">
            限时优惠
          </span>
          {expiringSoon && (
            <span className="px-3 py-1 bg-yellow-500 text-brand-black text-xs font-medium rounded-sm animate-pulse">
              即将结束
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-brand-text mb-2 group-hover:text-brand-gold transition-colors">
          {promotion.title}
        </h3>
        <p className="text-sm text-brand-muted mb-4 line-clamp-2">
          {promotion.description}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-brand-muted">
          <Clock className="w-3.5 h-3.5" />
          <span>活动至 {formatDate(promotion.endDate)}</span>
        </div>
      </div>
    </div>
  );
}
