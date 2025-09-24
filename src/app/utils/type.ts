// src/utils/types.ts
export interface Payment {
  amount: number | null;
  transaction_code: string;
  status: string;
  held_by_platform: boolean;
  artisan: number | null;
  order: number | null;
}

export interface User {
  id: number;
  user_type: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
  national_id?: string;
  image?: string;
  otp_verified?: boolean;
  otp_exp?: string | null;
  latitude?: string;
  longitude?: string;
  is_active?: boolean;
}

export interface Order {
  id: number;
  order_type: string;
  status: string;
  quantity: number;
  total_amount: string;
  rejection_reason?: string;
  delivery_confirmed: boolean;
  rejection_date?: string;
  payment_status: string;
  created_at: string;
  updated_at: string;
  cart?: any;
  buyer: number;
  artisan: number;
}

export interface Product {
  id: string;
  artisan_id: number;
  product_name: string;
  description: string;
  category: "pottery" | "tailoring" | "basketry" | "weaving" | "crocheting" | "ceramics" | "jewelry";
  price: number;
  stock_quantity: number;
  image: string | null;
  is_customizable: boolean;
  custom_options?: string | null;
  seller: string;
}

export interface Rating {
  rating: number | null;
  review_text?: string;
  order?: number | null;
  buyer?: number | null;
}