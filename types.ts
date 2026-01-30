
export type UnitType = 'UN' | 'KG';
export type PaymentMethod = 'PIX' | 'CASH' | 'CREDIT' | 'DEBIT';
export type SaleStatus = 'COMPLETED' | 'CANCELLED';

export interface CompanySettings {
  id: string;
  companyName: string;
  cnpj: string;
  whatsapp: string;
  address: string;
  receiptMessage: string;
  showCnpj: boolean;
  // New fields for Invoice NFe style
  origin: string; // e.g., "261-1-000008"
  bankAccountInfo: string; // e.g., "11930498910"
  warrantyText: string; // e.g., "GARANTIA DE 30 DIAS"
  logoBase64?: string; // Company Logo
}

export interface User {
  id: string;
  name: string;
  role: 'ADMIN' | 'OPERATOR';
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  cpfCnpj?: string; // New field
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  unit: UnitType;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  photoBase64?: string;
  isActive: boolean;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: 'IN' | 'OUT';
  qty: number;
  reason: string;
  saleId?: string;
  date: string;
}

export interface SaleItem {
  id: string;
  productId: string;
  productNameSnapshot: string;
  unit: UnitType;
  qty: number; // For KG, this is the weight
  priceUnit: number;
  totalItem: number;
}

export interface Sale {
  id: string;
  createdAt: string;
  operatorId: string;
  customerId?: string;
  customerSnapshot?: {
    name: string;
    phone: string;
    address: string;
    cpfCnpj?: string;
  };
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: SaleStatus;
  items: SaleItem[];
}
