export interface WeightOption {
  id: string;
  grams: number;
  label: string;
  shortLabel: string;
  price: number;
  stock: number;
  isDefault: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image: string;
  productCount: number;
}

export interface ProductSummary {
  id: string;
  slug: string;
  name: string;
  description: string;
  packaging: string;
  storage: string | null;
  image: string;
  gallery: string[];
  category: { slug: string; name: string };
  options: WeightOption[];
}

export interface ProductDetail extends ProductSummary {}
