import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wrench, Circle, Wind, Sparkles, ShieldCheck, Calendar, Phone, Clock, MapPin, User, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { serviceItems } from '@/data/serviceItems';
import { useCurrentStore } from '@/store/useAppStore';
import { useBookingStore } from '@/store/useBookingStore';
import { getStoreById } from '@/data/stores';
import { validateServiceForm, formatDateTime } from '@/utils/validation';
import type { FormErrors, ServiceBooking } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench,
  Circle,
  Wind,
  Sparkles,
  ShieldCheck,
};

export default function Service() {
  const currentStore = useCurrentStore();
  const navigate = useNavigate();
  const addServiceBooking = useBookingStore((s) => s.addServiceBooking);
  const [submitted, setSubmitted] = useState<ServiceBooking | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceItemId: serviceItems[0]?.id || '',
    preferredDate: '',
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateServiceForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const booking = addServiceBooking({
      ...formData,
      storeId: currentStore.id,
    });
    setSubmitted(booking);
  };

  const selectedService = serviceItems.find((s) => s.id === submitted?.serviceItemId);
  const submittedStore = submitted ? getStoreById(submitted.storeId) : null;

  if (submitted) {
    return (
      <div className="animate-fade-in min-h-[70vh] flex items-center py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto p-6 lg:p-10 bg-brand-gray border border-brand-lightgray rounded-sm">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-green-500/15 flex items-center justify-center">
                <CheckCircle className="w-11 h-11 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-brand-text mb-2">售后预约提交成功</h2>
              <p className="text-brand-muted">
                {submittedStore?.name} 服务顾问将在 1 小时内与您联系确认
              </p>
            </div>

            <div className="bg-brand-black/50 rounded-sm p-5 mb-6 space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-brand-lightgray">
                <FileText className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-brand-muted">预约编号</p>
                  <p className="text-brand-text font-mono font-bold">{submitted.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">车主姓名</p>
                    <p className="text-brand-text font-medium">{submitted.name}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">联系电话</p>
                    <p className="text-brand-text font-medium">{submitted.phone}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-brand-lightgray">
                <div className="flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">服务项目</p>
                    <p className="text-brand-text font-medium">{selectedService?.name}</p>
                    <p className="text-sm text-brand-gold font-semibold mt-0.5">¥{selectedService?.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">到店时间</p>
                    <p className="text-brand-text font-medium">{formatDateTime(submitted.preferredDate)}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-brand-lightgray">
                <MapPin className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-brand-muted">服务门店</p>
                  <p className="text-brand-text font-medium">{submittedStore?.name}</p>
                  <p className="text-sm text-brand-muted">{submittedStore?.address}</p>
                  <p className="text-sm text-brand-gold mt-1">{submittedStore?.phone}</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-sm p-4 mb-8">
              <p className="text-sm text-brand-text">
                <span className="text-brand-gold font-semibold">温馨提示：</span>
                请准时到店，建议提前 10 分钟到达办理手续。如需取消或改期请提前 24 小时联系门店。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => { setSubmitted(null); setFormData({ name: '', phone: '', serviceItemId: serviceItems[0]?.id || '', preferredDate: '' }); }} className="btn-outline flex-1">
                再次预约
              </button>
              <button onClick={() => navigate('/bookings')} className="btn-primary flex-1">
                查看我的预约
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">售后服务</h1>
            <p className="text-lg text-brand-muted">专业售后服务团队，为您的爱车提供全方位守护</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-16">
            {serviceItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Wrench;
              const isSelected = formData.serviceItemId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleChange('serviceItemId', item.id)}
                  className={`text-left bg-brand-gray border rounded-sm p-6 card-hover animate-fade-in-up transition-all duration-300 ${
                    isSelected
                      ? 'border-brand-gold ring-1 ring-brand-gold'
                      : 'border-brand-lightgray hover:border-brand-gold/50'
                  }`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className={`w-12 h-12 rounded-sm flex items-center justify-center mb-4 transition-colors ${
                    isSelected ? 'bg-brand-gold' : 'bg-brand-gold/10'
                  }`}>
                    <Icon className={`w-6 h-6 transition-colors ${isSelected ? 'text-brand-black' : 'text-brand-gold'}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">{item.name}</h3>
                  <p className="text-sm text-brand-muted mb-4 line-clamp-2">{item.description}</p>
                  <p className="text-xl font-bold text-brand-gold">¥{item.price.toLocaleString()}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 lg:p-8 animate-fade-in-up">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-brand-gold" />
                <h2 className="text-2xl font-bold text-brand-text">预约售后服务</h2>
              </div>
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-brand-muted mb-2">
                      车主姓名 <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none transition-colors ${
                        errors.name ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                      }`}
                      placeholder="请输入车主姓名"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-brand-muted mb-2">
                      联系电话 <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none transition-colors ${
                        errors.phone ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                      }`}
                      placeholder="请输入手机号"
                      maxLength={11}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">
                    服务项目 <span className="text-brand-red">*</span>
                  </label>
                  <select
                    value={formData.serviceItemId}
                    onChange={(e) => handleChange('serviceItemId', e.target.value)}
                    className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text focus:outline-none transition-colors ${
                      errors.serviceItemId ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                    }`}
                  >
                    {serviceItems.map((item) => (
                      <option key={item.id} value={item.id}>{item.name} - ¥{item.price.toLocaleString()}</option>
                    ))}
                  </select>
                  {errors.serviceItemId && (
                    <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.serviceItemId}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-brand-muted mb-2">
                    期望到店时间 <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text focus:outline-none transition-colors ${
                      errors.preferredDate ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.preferredDate}
                    </p>
                  )}
                </div>
                <button type="submit" className="btn-primary w-full md:w-auto px-12">
                  提交预约申请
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
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between pb-2 border-b border-brand-lightgray">
                    <span className="text-brand-muted">周一至周五</span>
                    <span className="text-brand-text">09:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-brand-lightgray">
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
                <p className="text-sm text-brand-muted leading-relaxed mb-4">
                  所有服务均使用原厂正品配件，享受全国联保服务。
                  专业认证技师团队，为您的爱车提供最可靠的养护。
                </p>
                <ul className="space-y-2 text-sm text-brand-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    原厂正品配件，假一赔十
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    品牌认证技师团队
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    服务全国联保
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
