import type { ServiceItem } from '@/types';

export const serviceItems: ServiceItem[] = [
  {
    id: 'service-001',
    name: 'A 级保养',
    description: '机油机滤更换、全车检查、胎压检测、电脑诊断',
    price: 980,
    icon: 'Wrench',
  },
  {
    id: 'service-002',
    name: 'B 级保养',
    description: 'A 保项目 + 空调滤芯、空气滤芯更换、刹车系统检测',
    price: 1680,
    icon: 'Wrench',
  },
  {
    id: 'service-003',
    name: '轮胎更换服务',
    description: '原厂轮胎更换 + 动平衡 + 四轮定位',
    price: 2800,
    icon: 'Circle',
  },
  {
    id: 'service-004',
    name: '空调深度清洁',
    description: '空调系统清洗、蒸发器清洁、杀菌除味',
    price: 580,
    icon: 'Wind',
  },
  {
    id: 'service-005',
    name: '镀晶美容',
    description: '车身精洗、抛光、漆面镀晶、玻璃镀膜',
    price: 3880,
    icon: 'Sparkles',
  },
  {
    id: 'service-006',
    name: '延保服务',
    description: '延长 2 年/5 万公里整车质保，覆盖主要零部件',
    price: 8800,
    icon: 'ShieldCheck',
  },
];
