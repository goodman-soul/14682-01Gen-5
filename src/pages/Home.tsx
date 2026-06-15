import { useMemo } from 'react';
import HeroSlider from '@/components/Home/HeroSlider';
import QuickEntry from '@/components/Home/QuickEntry';
import PromotionCard from '@/components/Home/PromotionCard';
import StoreInfo from '@/components/Home/StoreInfo';
import { useAppStore, useCurrentStore } from '@/store/useAppStore';
import { getCarModelsByIds } from '@/data/carModels';

export default function Home() {
  const currentStore = useCurrentStore();
  const getActiveStorePromotions = useAppStore((s) => s.getActiveStorePromotions);

  const heroCars = useMemo(() => {
    return getCarModelsByIds(currentStore.heroCarIds);
  }, [currentStore.heroCarIds]);

  const activePromotions = useMemo(() => {
    return getActiveStorePromotions(currentStore.id);
  }, [currentStore.id, getActiveStorePromotions]);

  return (
    <div key={currentStore.id} className="animate-fade-in">
      <HeroSlider cars={heroCars} />

      <QuickEntry />

      <section className="section-padding">
        <div className="container">
          <div className="flex items-end justify-between mb-10 animate-fade-in-up">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-2">
                限时活动
              </h2>
              <p className="text-brand-muted">
                {currentStore.name} 专属优惠
              </p>
            </div>
            {activePromotions.length === 0 && (
              <span className="text-sm text-brand-muted">暂无进行中的活动</span>
            )}
          </div>

          {activePromotions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activePromotions.map((promo, index) => (
                <PromotionCard
                  key={promo.id}
                  promotion={promo}
                  delay={index * 100}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <StoreInfo />
    </div>
  );
}
