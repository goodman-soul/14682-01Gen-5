import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Phone, MapPin, CheckCircle, AlertCircle, CarFront, FileText } from 'lucide-react';
import { useCurrentStore } from '@/store/useAppStore';
import { useBookingStore } from '@/store/useBookingStore';
import { carModels } from '@/data/carModels';
import { getStoreById } from '@/data/stores';
import { validateTestDriveForm } from '@/utils/validation';
import { formatDateTime } from '@/utils/validation';
import type { FormErrors, TestDriveBooking } from '@/types';

export default function TestDrive() {
  const currentStore = useCurrentStore();
  const navigate = useNavigate();
  const addTestDriveBooking = useBookingStore((s) => s.addTestDriveBooking);
  const [submitted, setSubmitted] = useState<TestDriveBooking | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModelId: carModels[0]?.id || '',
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
    const validationErrors = validateTestDriveForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const booking = addTestDriveBooking({
      ...formData,
      storeId: currentStore.id,
    });
    setSubmitted(booking);
  };

  const selectedCar = carModels.find((m) => m.id === submitted?.carModelId);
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
              <h2 className="text-3xl font-bold text-brand-text mb-2">试驾预约提交成功</h2>
              <p className="text-brand-muted">
                {submittedStore?.name} 顾问将在 2 小时内与您联系确认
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
                    <p className="text-xs text-brand-muted">联系人</p>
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
                  <CarFront className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">意向车型</p>
                    <p className="text-brand-text font-medium">{selectedCar?.brand} {selectedCar?.name}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-brand-muted">预约时间</p>
                    <p className="text-brand-text font-medium">{formatDateTime(submitted.preferredDate)}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-brand-lightgray">
                <MapPin className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-brand-muted">试驾门店</p>
                  <p className="text-brand-text font-medium">{submittedStore?.name}</p>
                  <p className="text-sm text-brand-muted">{submittedStore?.address}</p>
                  <p className="text-sm text-brand-gold mt-1">{submittedStore?.phone}</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-sm p-4 mb-8">
              <p className="text-sm text-brand-text">
                <span className="text-brand-gold font-semibold">温馨提示：</span>
                请携带有效驾驶证，提前 15 分钟到达门店办理试驾手续。如需改期请拨打门店电话。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => { setSubmitted(null); setFormData({ name: '', phone: '', carModelId: carModels[0]?.id || '', preferredDate: '' }); }} className="btn-outline flex-1">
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
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">预约试驾</h1>
            <p className="text-lg text-brand-muted">亲身体验星辰汽车，感受卓越驾驶品质</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 animate-fade-in-up">
              <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 lg:p-8">
                <h2 className="text-2xl font-bold text-brand-text mb-6">填写预约信息</h2>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-brand-muted mb-2">
                        <User className="w-4 h-4 inline mr-1.5" />
                        您的姓名 <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none transition-colors ${
                          errors.name ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                        }`}
                        placeholder="请输入您的姓名"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm text-brand-muted mb-2">
                        <Phone className="w-4 h-4 inline mr-1.5" />
                        联系电话 <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text placeholder-brand-muted focus:outline-none transition-colors ${
                          errors.phone ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                        }`}
                        placeholder="请输入您的手机号"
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
                      意向车型 <span className="text-brand-red">*</span>
                    </label>
                    <select
                      value={formData.carModelId}
                      onChange={(e) => handleChange('carModelId', e.target.value)}
                      className={`w-full bg-brand-black border rounded-sm px-4 py-3 text-brand-text focus:outline-none transition-colors ${
                        errors.carModelId ? 'border-brand-red focus:border-brand-red' : 'border-brand-lightgray focus:border-brand-gold'
                      }`}
                    >
                      {carModels.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.brand} {model.name}
                        </option>
                      ))}
                    </select>
                    {errors.carModelId && (
                      <p className="mt-1.5 text-xs text-brand-red flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.carModelId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-brand-muted mb-2">
                      <Calendar className="w-4 h-4 inline mr-1.5" />
                      期望试驾时间 <span className="text-brand-red">*</span>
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

                  <button type="submit" className="btn-primary w-full md:w-auto px-12 mt-2">
                    提交预约申请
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
                <h3 className="text-lg font-semibold text-brand-text mb-4">试驾须知</h3>
                <ul className="space-y-3 text-sm text-brand-muted">
                  <li className="flex gap-2.5"><span className="text-brand-gold flex-shrink-0">01</span>请携带有效驾驶证，驾龄需满 1 年以上</li>
                  <li className="flex gap-2.5"><span className="text-brand-gold flex-shrink-0">02</span>建议提前 15 分钟到达门店办理手续</li>
                  <li className="flex gap-2.5"><span className="text-brand-gold flex-shrink-0">03</span>专业顾问将全程陪同并解答疑问</li>
                  <li className="flex gap-2.5"><span className="text-brand-gold flex-shrink-0">04</span>如需改期请提前 24 小时联系门店</li>
                  <li className="flex gap-2.5"><span className="text-brand-gold flex-shrink-0">05</span>试驾前请确认穿着合适的鞋服</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
