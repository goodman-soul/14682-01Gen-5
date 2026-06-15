export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  businessHours: string;
  isDefault: boolean;
  heroCarIds: string[];
}

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  priceMin: number;
  priceMax: number;
  features: string[];
}

export interface Promotion {
  id: string;
  storeId: string;
  title: string;
  description: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface FinancePlan {
  id: string;
  name: string;
  downPaymentRatio: number;
  interestRate: number;
  termMonths: number;
  description: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface TestDriveBooking {
  name: string;
  phone: string;
  carModelId: string;
  preferredDate: string;
  storeId: string;
}
