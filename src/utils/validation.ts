import type { FormErrors } from '@/types';

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

export function validateName(name: string): boolean {
  return name.trim().length >= 2 && name.trim().length <= 20;
}

export function validatePreferredDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const date = new Date(dateStr);
  return date.getTime() > Date.now();
}

export function validateTestDriveForm(data: {
  name: string;
  phone: string;
  preferredDate: string;
  carModelId: string;
}): FormErrors {
  const errors: FormErrors = {};

  if (!validateName(data.name)) {
    errors.name = '姓名长度需在 2-20 个字符之间';
  }

  if (!validatePhone(data.phone)) {
    errors.phone = '请输入有效的 11 位手机号码';
  }

  if (!validatePreferredDate(data.preferredDate)) {
    errors.preferredDate = '请选择有效的预约时间（需晚于当前时间）';
  }

  if (!data.carModelId) {
    errors.carModelId = '请选择意向车型';
  }

  return errors;
}

export function validateServiceForm(data: {
  name: string;
  phone: string;
  preferredDate: string;
  serviceItemId: string;
}): FormErrors {
  const errors: FormErrors = {};

  if (!validateName(data.name)) {
    errors.name = '姓名长度需在 2-20 个字符之间';
  }

  if (!validatePhone(data.phone)) {
    errors.phone = '请输入有效的 11 位手机号码';
  }

  if (!validatePreferredDate(data.preferredDate)) {
    errors.preferredDate = '请选择有效的预约时间（需晚于当前时间）';
  }

  if (!data.serviceItemId) {
    errors.serviceItemId = '请选择服务项目';
  }

  return errors;
}

export function generateBookingId(prefix: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 6);
  return `${prefix}-${timestamp}-${random}`.toUpperCase();
}

export function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}年${month}月${day}日 ${hours}:${minutes}`;
}
