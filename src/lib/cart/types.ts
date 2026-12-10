export interface CartItemDTO {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  image: string;
  optionId: string;
  optionLabel: string;
  shortLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  stock: number;
}

export interface CartDTO {
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: CartItemDTO[];
}

export const EMPTY_CART: CartDTO = {
  itemCount: 0,
  subtotal: 0,
  shippingFee: 0,
  total: 0,
  items: [],
};
