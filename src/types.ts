export type CategoryId = 'patente' | 'genericos' | 'curacion' | 'cuidado';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  art: 'tablet' | 'capsule' | 'box' | 'bottle' | 'kit' | 'gel' | 'soap' | 'sachet';
  tint: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  description: string;
  details: string;
  price: number;
  category: CategoryId;
  stock: number;
  requiresPrescription: boolean;
  bestSeller: boolean;
  featured: boolean;
  promoLabel?: string;
  promoPrice?: number;
  art: string;
  tint: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
