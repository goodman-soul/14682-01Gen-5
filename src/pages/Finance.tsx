import { useState } from 'react';
import { PiggyBank, Percent, Calendar, CheckCircle2 } from 'lucide-react';
import { financePlans } from '@/data/financePlans';
import { useCurrentStore } from '@/store/useAppStore';
import { Link } from 'react-router-dom';

export default function Finance() {
  const currentStore = useCurrentStore();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(financePlans[0]?.id || null);
  const [carPrice, setCarPrice] = useState<number>(500000);

  const activePlan = financePlans.find(p => p.id === selectedPlan);

  const calculateMonthly = () => {
    if (!activePlan) return 0;
    const downPayment = carPrice * activePlan.downPaymentRatio;
    const loanAmount = carPrice - downPayment;
    const monthlyRate = activePlan.interestRate / 100 / 12;
    const months = activePlan.termMonths;
    if (monthlyRate === 0) return Math.round(loanAmount / months);
    const monthly = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(monthly);
  };

  return (
    <div className="animate-fade-in">
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
              金融方案
            </h1>
            <p className="text-lg text-brand-muted">
              灵活购车金融方案，助您轻松拥有心仪座驾
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {financePlans.map((plan, index) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`text-left p-6 rounded-sm border transition-all duration-300 animate-fade-in-up ${
                  selectedPlan === plan.id
                    ? 'bg-brand-gray border-brand-gold ring-1 ring-brand-gold'
                    : 'bg-brand-gray/50 border-brand-lightgray hover:border-brand-gold/50'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-sm bg-brand-gold/10 flex items-center justify-center mb-4">
                  <PiggyBank className="w-6 h-6 text-brand-gold" />
                </div>
                <h3 className="text-xl font-semibold text-brand-text mb-2">{plan.name}</h3>
                <p className="text-sm text-brand-muted mb-4">{plan.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-brand-muted">首付</span>
                    <p className="text-brand-gold font-bold text-lg">{(plan.downPaymentRatio * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <span className="text-brand-muted">利率</span>
                    <p className="text-brand-red font-bold text-lg">{plan.interestRate}%</p>
                  </div>
                  <div>
                    <span className="text-brand-muted">期限</span>
                    <p className="text-brand-text font-bold text-lg">{plan.termMonths}期</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-brand-gray border border-brand-lightgray rounded-sm p-6 lg:p-8 animate-fade-in-up">
              <h2 className="text-2xl font-bold text-brand-text mb-6">月供计算</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-brand-muted mb-2">车辆价格 (万元)</label>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="1"
                    value={carPrice / 10000}
                    onChange={(e) => setCarPrice(Number(e.target.value) * 10000)}
                    className="w-full accent-brand-gold"
                  />
                  <div className="flex justify-between text-xs text-brand-muted mt-1">
                    <span>20万</span>
                    <span className="text-brand-gold font-bold text-base">{(carPrice / 10000).toFixed(0)}万</span>
                    <span>200万</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-lightgray">
                  <div className="text-center p-3 bg-brand-black rounded-sm">
                    <Percent className="w-5 h-5 text-brand-gold mx-auto mb-2" />
                    <p className="text-xs text-brand-muted">首付比例</p>
                    <p className="text-lg font-bold text-brand-text">
                      {activePlan ? (activePlan.downPaymentRatio * 100).toFixed(0) : 0}%
                    </p>
                  </div>
                  <div className="text-center p-3 bg-brand-black rounded-sm">
                    <Calendar className="w-5 h-5 text-brand-gold mx-auto mb-2" />
                    <p className="text-xs text-brand-muted">还款期数</p>
                    <p className="text-lg font-bold text-brand-text">
                      {activePlan ? activePlan.termMonths : 0}期
                    </p>
                  </div>
                  <div className="text-center p-3 bg-brand-black rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold mx-auto mb-2" />
                    <p className="text-xs text-brand-muted">年利率</p>
                    <p className="text-lg font-bold text-brand-text">
                      {activePlan ? activePlan.interestRate : 0}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-gold/10 to-brand-black border border-brand-gold/30 rounded-sm p-6 lg:p-8 flex flex-col justify-center animate-fade-in-up" style={{ animationDelay: '150ms' }}>
              <p className="text-brand-gold text-sm mb-2">预估月供</p>
              <p className="text-5xl font-bold text-brand-text mb-2">
                ¥{calculateMonthly().toLocaleString()}
              </p>
              <p className="text-sm text-brand-muted mb-6">
                {activePlan?.name} · 首付 ¥{(carPrice * (activePlan?.downPaymentRatio || 0) / 10000).toFixed(1)}万
              </p>
              <div className="space-y-3 text-sm text-brand-muted mb-8">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  快速审批，最快当日放款
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  专业顾问一对一服务
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  支持提前还款，灵活无压力
                </p>
              </div>
              <Link to="/test-drive" className="btn-primary text-center">
                预约到店咨询
              </Link>
              <p className="text-xs text-brand-muted text-center mt-3">
                {currentStore.name} · {currentStore.phone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
