export type ShoppingCart = {
  userId: string;
  products: { productId: string; quantity: number }[];
  isFinish: boolean;
};