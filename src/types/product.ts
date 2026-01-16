export interface Product {
  id: string;
  productName: string;
  category: string;
  stock: number;
  price: number;
}

export interface LowStockProductsResponse {
  success: boolean;
  data: Product[];
  message?: string;
}

