export interface User { id: number; username: string; email: string; first_name: string; last_name: string; date_joined?: string }
export interface RegisterData { username: string; email: string; first_name: string; last_name: string; password: string }
export interface Product { id: number; name: string; category: string; price: number; description: string; image: string }
export interface CartItem { product: Product; quantity: number }
export type OrderStatus = "PENDING" | "CONFIRMED" | "PAYMENT_FAILED" | "CANCELLED";
export interface OrderItem { product_id: number; product_name: string; unit_price: number | string; quantity: number }
export interface Order { id: number | string; status: OrderStatus; items: OrderItem[]; total_amount?: number | string; created_at?: string }
export interface Payment { id: number | string; order_id: number | string; amount: number | string; status: string; idempotency_key: string; created_at: string }
