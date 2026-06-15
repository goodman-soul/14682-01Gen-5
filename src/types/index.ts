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

export type BookingType = 'test-drive' | 'service';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface TestDriveBooking {
  id: string;
  type: 'test-drive';
  name: string;
  phone: string;
  carModelId: string;
  preferredDate: string;
  storeId: string;
  status: BookingStatus;
  createdAt: string;
}

export interface ServiceBooking {
  id: string;
  type: 'service';
  name: string;
  phone: string;
  serviceItemId: string;
  preferredDate: string;
  storeId: string;
  status: BookingStatus;
  createdAt: string;
}

export type Booking = TestDriveBooking | ServiceBooking;

export interface FormErrors {
  name?: string;
  phone?: string;
  preferredDate?: string;
  carModelId?: string;
  serviceItemId?: string;
}
