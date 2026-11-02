import { CartItem } from "./cart.type";

export type ShippingAddress = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
};

export type OrderSummary = {
  reference: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  createdAt: string;
};