import { Product } from "./Product";

export type ShoppingCart = {
  userId: string;
  products: Product[];
  isFinish: boolean;
};