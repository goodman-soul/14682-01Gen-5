import { Wrench, Circle, Wind, Sparkles, ShieldCheck, Calendar, Phone, Clock, MapPin } from 'lucide-react';
import { serviceItems } from '@/data/serviceItems';
import { useCurrentStore } from '@/store/useAppStore';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench,
  Circle,
  Wind,
  Sparkles,
  ShieldCheck,
};

export default function Service() {
  const currentStore = useCurrentStore();

  return (
    <div className="animate-fade-in">
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
              售后服务
            </h1>
            <p className="text-lg text-brand-muted">
              专业售后服务团队，为您的爱车提供全方位守护
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-16">
            {serviceItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Wrench;
              return (
                <div
                  key={item.id}
                  className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 card-hover animate-fade-in-up"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-12 h-12 rounded-sm bg-brand-gold/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">{item.name}</h3>
                  <p className="text-sm text-brand-muted mb-4 line-clamp-2">{item.description}</p>
                  <p className="text-xl font-bold text-brand-gold">¥{item.price.toLocaleString()}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 lg:p-8 animate-fade-in-up">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-brand-gold" />
                <h2 className="text-2xl font-bold text-brand-text">预约售后服务</h2>
              </div>
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert('预约提交成功！我们将尽快与您联系。'); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-brand-muted mb-2">车主姓名</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="请输入姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-brand-muted mb-2">联系电话</label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-gold transition-colors"
                      placeholder="请输入手机号"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">服务项目</label>
                  <select className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold transition-colors">
                    {serviceItems.map(item => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">期望到店时间</label>
                  <input
                    type="datetime-local"
                    required
                    className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold transition-colors"
                  />
                </div>
                <button type="submit" className="btn-primary w-full md:w-auto px-10">
                  提交预约
                </button>
              </form>
            </div>

            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6">
                <h3 className="text-lg font-semibold text-brand-text mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                  服务中心
                </h3>
                <p className="font-medium text-brand-text mb-1">{currentStore.name}</p>
                <p className="text-sm text-brand-muted mb-4">{currentStore.address}</p>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <a href={`tel:${currentStore.phone}`} className="text-brand-gold font-medium hover:text-yellow-500 transition-colors">
                    {currentStore.phone}
                  </a>
                </div>
              </div>

              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6">
                <h3 className="text-lg font-semibold text-brand-text mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-gold" />
                  服务时间
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">周一至周五</span>
                    <span className="text-brand-text">09:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">周六至周日</span>
                    <span className="text-brand-text">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">节假日</span>
                    <span className="text-brand-text">正常营业</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-brand-gold/10 to-brand-black border border-brand-gold/30 rounded-sm p-6">
                <h3 className="text-lg font-semibold text-brand-text mb-3">原厂配件保障</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  所有服务均使用原厂正品配件，享受全国联保服务。
                  专业认证技师团队，为您的爱车提供最可靠的养护。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
