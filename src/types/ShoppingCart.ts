import { Product } from "./Product";

export type ShoppingCart = {
   id?: string;
   userId: string;
   products: Product[];
   isFinish: boolean;
};