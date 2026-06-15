import type { Store } from '@/types';

export const stores: Store[] = [
  {
    id: 'store-shanghai',
    name: '上海浦东旗舰店',
    city: '上海',
    address: '上海市浦东新区陆家嘴环路 1288 号',
    phone: '021-5888-6666',
    businessHours: '周一至周日 09:00 - 21:00',
    isDefault: true,
    heroCarIds: ['model-s-class', 'model-eqc', 'model-glc'],
  },
  {
    id: 'store-beijing',
    name: '北京朝阳旗舰中心',
    city: '北京',
    address: '北京市朝阳区建国路 88 号 SOHO 现代城',
    phone: '010-6666-8888',
    businessHours: '周一至周日 09:00 - 21:00',
    isDefault: false,
    heroCarIds: ['model-e-class', 'model-gls', 'model-amg-gt'],
  },
  {
    id: 'store-guangzhou',
    name: '广州天河体验店',
    city: '广州',
    address: '广州市天河区珠江新城华夏路 10 号',
    phone: '020-3888-9999',
    businessHours: '周一至周日 10:00 - 22:00',
    isDefault: false,
    heroCarIds: ['model-c-class', 'model-eqc', 'model-glb'],
  },
  {
    id: 'store-shenzhen',
    name: '深圳南山中心',
    city: '深圳',
    address: '深圳市南山区科技园深南大道 9988 号',
    phone: '0755-2688-7777',
    businessHours: '周一至周日 09:30 - 21:30',
    isDefault: false,
    heroCarIds: ['model-s-class', 'model-eqs', 'model-gle'],
  },
];

export function getDefaultStore(): Store {
  return stores.find(s => s.isDefault) || stores[0];
}

export function getStoreById(id: string): Store | undefined {
  return stores.find(s => s.id === id);
}
