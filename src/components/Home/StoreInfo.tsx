import { MapPin, Phone, Clock } from 'lucide-react';
import { useCurrentStore } from '@/store/useAppStore';

export default function StoreInfo() {
  const store = useCurrentStore();

  return (
    <section className="section-padding bg-brand-black">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-3">
              联系我们
            </h2>
            <p className="text-brand-muted">
              {store.name} 为您提供专业服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-brand-gray border border-brand-lightgray p-6 rounded-sm text-center card-hover animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-gold/10 flex items-center justify-center">
                <MapPin className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">门店地址</h3>
              <p className="text-sm text-brand-muted">{store.address}</p>
            </div>

            <div className="bg-brand-gray border border-brand-lightgray p-6 rounded-sm text-center card-hover animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-gold/10 flex items-center justify-center">
                <Phone className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">联系电话</h3>
              <a
                href={`tel:${store.phone}`}
                className="text-xl font-bold text-brand-gold hover:text-yellow-500 transition-colors"
              >
                {store.phone}
              </a>
            </div>

            <div className="bg-brand-gray border border-brand-lightgray p-6 rounded-sm text-center card-hover animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-gold/10 flex items-center justify-center">
                <Clock className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">营业时间</h3>
              <p className="text-sm text-brand-muted">{store.businessHours}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
