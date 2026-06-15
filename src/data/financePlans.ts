import type { FinancePlan } from '@/types';

export const financePlans: FinancePlan[] = [
  {
    id: 'finance-001',
    name: '标准金融方案',
    downPaymentRatio: 0.3,
    interestRate: 5.99,
    termMonths: 36,
    description: '首付 30%，36 期等额本息，审批快，适合大多数用户',
  },
  {
    id: 'finance-002',
    name: '低首付方案',
    downPaymentRatio: 0.1,
    interestRate: 6.99,
    termMonths: 60,
    description: '首付低至 10%，60 期超长还款期限，资金压力小',
  },
  {
    id: 'finance-003',
    name: '5050 智慧方案',
    downPaymentRatio: 0.5,
    interestRate: 0,
    termMonths: 12,
    description: '首付 50%，尾款 50%，12 期 0 利率，中间 0 月供',
  },
  {
    id: 'finance-004',
    name: '新能源专享',
    downPaymentRatio: 0.15,
    interestRate: 3.99,
    termMonths: 48,
    description: '纯电车型专属，低利率 3.99%，48 期灵活还款',
  },
  {
    id: 'finance-005',
    name: '置换金融',
    downPaymentRatio: 0.2,
    interestRate: 4.99,
    termMonths: 36,
    description: '旧车置换，评估价抵扣首付，享专属优惠利率',
  },
];
