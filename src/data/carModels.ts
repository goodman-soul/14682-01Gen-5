import type { CarModel } from '@/types';

export const carModels: CarModel[] = [
  {
    id: 'model-s-class',
    name: 'S 级轿车',
    brand: '奔驰',
    category: '豪华轿车',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20black%20mercedes%20benz%20s-class%20sedan%20car%20studio%20shot%20professional%20automotive%20photography%20dark%20background&image_size=landscape_16_9',
    priceMin: 946800,
    priceMax: 1838800,
    features: ['行政级豪华座舱', 'MBUX 智能系统', '后排独立座椅', '魔术车身控制'],
  },
  {
    id: 'model-e-class',
    name: 'E 级轿车',
    brand: '奔驰',
    category: '中大型轿车',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20silver%20mercedes%20benz%20e-class%20sedan%20car%20studio%20photography%20dramatic%20lighting&image_size=landscape_16_9',
    priceMin: 449000,
    priceMax: 664000,
    features: ['长轴距设计', '柏林之声音响', '智能驾驶辅助', '高德定制导航'],
  },
  {
    id: 'model-c-class',
    name: 'C 级轿车',
    brand: '奔驰',
    category: '中型轿车',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stylish%20white%20mercedes%20benz%20c-class%20sedan%20modern%20car%20studio%20shot%20dark%20gradient%20background&image_size=landscape_16_9',
    priceMin: 334800,
    priceMax: 407300,
    features: ['新一代 MBUX', '12.3 英寸大屏', '48V 轻混动力', '运动外观套件'],
  },
  {
    id: 'model-eqc',
    name: 'EQC 纯电 SUV',
    brand: '奔驰',
    category: '纯电 SUV',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20mercedes%20benz%20eqc%20suv%20futuristic%20design%20blue%20color%20professional%20studio%20shot&image_size=landscape_16_9',
    priceMin: 499800,
    priceMax: 579800,
    features: ['415km 续航', '双电机四驱', '64 色氛围灯', '直流快充'],
  },
  {
    id: 'model-eqs',
    name: 'EQS 纯电轿车',
    brand: '奔驰',
    category: '纯电豪华轿车',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20mercedes%20benz%20eqs%20electric%20sedan%20futuristic%20design%20dark%20grey%20color%20studio%20shot&image_size=landscape_16_9',
    priceMin: 845000,
    priceMax: 1540000,
    features: ['770km 长续航', '超联屏 MBUX', '空气悬挂', 'L2+ 自动驾驶'],
  },
  {
    id: 'model-glc',
    name: 'GLC SUV',
    brand: '奔驰',
    category: '中型 SUV',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mercedes%20benz%20glc%20suv%20elegant%20white%20color%20professional%20automotive%20photography%20dark%20background&image_size=landscape_16_9',
    priceMin: 427800,
    priceMax: 531300,
    features: ['七座可选', '4MATIC 四驱', '越野模式', '全景天窗'],
  },
  {
    id: 'model-gls',
    name: 'GLS SUV',
    brand: '奔驰',
    category: '全尺寸 SUV',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mercedes%20benz%20gls%20full%20size%20luxury%20suv%20black%20color%20studio%20shot%20dramatic%20lighting&image_size=landscape_16_9',
    priceMin: 1093800,
    priceMax: 1368800,
    features: ['三排豪华座椅', '迈巴赫风格', 'E-ACTIVE 悬挂', 'V8 动力'],
  },
  {
    id: 'model-gle',
    name: 'GLE SUV',
    brand: '奔驰',
    category: '中大型 SUV',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mercedes%20benz%20gle%20suv%20dark%20blue%20color%20modern%20design%20professional%20studio%20photography&image_size=landscape_16_9',
    priceMin: 799800,
    priceMax: 923800,
    features: ['48V 轻混', '柏林之声音响', '魔术车身', '豪华七座'],
  },
  {
    id: 'model-glb',
    name: 'GLB SUV',
    brand: '奔驰',
    category: '紧凑型 SUV',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mercedes%20benz%20glb%20compact%20suv%20white%20color%20studio%20shot%20clean%20background&image_size=landscape_16_9',
    priceMin: 311900,
    priceMax: 368000,
    features: ['五座/七座', '1.3T 动力', 'LED 大灯', '智能互联'],
  },
  {
    id: 'model-amg-gt',
    name: 'AMG GT',
    brand: '奔驰',
    category: '高性能跑车',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mercedes%20amg%20gt%20sports%20car%20red%20color%20aggressive%20design%20studio%20shot%20dramatic%20lighting&image_size=landscape_16_9',
    priceMin: 986800,
    priceMax: 1688000,
    features: ['4.0T V8 双涡轮', 'AMG 调校', '碳纤维外观', '赛道级性能'],
  },
];

export function getCarModelById(id: string): CarModel | undefined {
  return carModels.find(m => m.id === id);
}

export function getCarModelsByIds(ids: string[]): CarModel[] {
  return ids.map(id => getCarModelById(id)).filter(Boolean) as CarModel[];
}
