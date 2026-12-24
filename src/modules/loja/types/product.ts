export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
  // Ausentes em itens salvos no carrinho por versões anteriores do app.
  reviews?: { rating: number }[];
  shippingInformation?: string;
  warrantyInformation?: string;
  returnPolicy?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ProductSuggestion = Pick<Product, 'id' | 'title' | 'category'>;
