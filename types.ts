
export enum ProductType {
  Clothing = 'clothing',
  Sneakers = 'sneakers',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  type: ProductType;
  description: string;
  generationPrompt: string;
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
