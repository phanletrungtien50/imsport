export interface CartLine {
  lineId: string;
  productId: number;
  name: string;
  sku?: string;
  image: string;
  price: number;
  oldPrice?: number;
  qty: number;
  attributes?: {
    size?: string;
    color?: string;
  };
}

export interface CartState {
  lines: CartLine[];
}
