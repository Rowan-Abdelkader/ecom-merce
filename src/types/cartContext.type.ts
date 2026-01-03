import { Cart } from "@/types/cart.type";

export interface ICartContext {
  isLoading: boolean;
  numOfCartItems: number;
  totalCartPrice: number;
  products: Cart["data"]["products"];
  cartId: string;

  getUserCart: () => Promise<void>;

  addProductToCart: (
    id: string
  ) => Promise<Cart | undefined>;

  removeCartItem: (
    id: string
  ) => Promise<Cart | undefined>;

  updateCartItem: (
    id: string,
    count: number
  ) => Promise<Cart | undefined>;

  clearCart: () => Promise<void>;

  afterPayment: () => void;
}
