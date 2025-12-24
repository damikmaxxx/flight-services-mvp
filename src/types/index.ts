export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
}

export interface CartItem extends Service {
  cartId: string; 
}