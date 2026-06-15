import { useState } from 'react';
import { Calendar, User, Phone, MapPin, CheckCircle } from 'lucide-react';
import { useCurrentStore } from '@/store/useAppStore';
import { carModels } from '@/data/carModels';
import type { TestDriveBooking } from '@/types';

export default function TestDrive() {
  const currentStore = useCurrentStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<TestDriveBooking>({
    name: '',
    phone: '',
    carModelId: carModels[0]?.id || '',
    preferredDate: '',
    storeId: currentStore.id,
  });

  const handleChange = (field: keyof TestDriveBooking, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('提交试驾预约:', { ...formData, storeId: currentStore.id });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="animate-fade-in min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8 bg-brand-gray border border-brand-lightgray rounded-sm">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-brand-text mb-3">预约提交成功</h2>
          <p className="text-brand-muted mb-2">
            {currentStore.name} 顾问将尽快与您联系
          </p>
          <p className="text-sm text-brand-muted mb-6">
            联系电话：{currentStore.phone}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-outline"
          >
            再次预约
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
              预约试驾
            </h1>
            <p className="text-lg text-brand-muted">
              亲身体验星辰汽车，感受卓越驾驶品质
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 animate-fade-in-up">
              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-brand-text mb-6">填写预约信息</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-brand-muted mb-2">
                        <User className="w-4 h-4 inline mr-1.5" />
                        您的姓名
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-brand-muted mb-2">
                        <Phone className="w-4 h-4 inline mr-1.5" />
                        联系电话
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="请输入您的手机号"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-brand-muted mb-2">意向车型</label>
                    <select
                      value={formData.carModelId}
                      onChange={(e) => handleChange('carModelId', e.target.value)}
                      className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold transition-colors"
                    >
                      {carModels.map(model => (
                        <option key={model.id} value={model.id}>
                          {model.brand} {model.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-brand-muted mb-2">
                      <Calendar className="w-4 h-4 inline mr-1.5" />
                      期望试驾时间
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => handleChange('preferredDate', e.target.value)}
                      className="w-full bg-brand-black border border-brand-lightgray rounded-sm px-4 py-3 text-brand-text focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full md:w-auto px-10">
                    提交预约
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6">
                <h3 className="text-lg font-semibold text-brand-text mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                  试驾门店
                </h3>
                <p className="font-medium text-brand-text mb-1">{currentStore.name}</p>
                <p className="text-sm text-brand-muted mb-3">{currentStore.address}</p>
                <p className="text-sm text-brand-gold font-medium">{currentStore.phone}</p>
                <p className="text-xs text-brand-muted mt-2">{currentStore.businessHours}</p>
              </div>

              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6">
                <h3 className="text-lg font-semibold text-brand-text mb-4">温馨提示</h3>
                <ul className="space-y-3 text-sm text-brand-muted">
                  <li className="flex gap-2">
                    <span className="text-brand-gold">•</span>
                    请携带有效驾驶证前往试驾
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-gold">•</span>
                    试驾前建议提前 15 分钟到达门店
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-gold">•</span>
                    专业顾问将全程陪同并解答疑问
                  </li>
                  <li className="flex gap-2">
                    <span className="text-brand-gold">•</span>
                    如需改期请提前 24 小时联系门店
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
