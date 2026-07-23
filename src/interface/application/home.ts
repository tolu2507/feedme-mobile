export interface ProductOption {
  name: string;
  image: string;
  price: number;
  stockStatus: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  list_price: number;
  brand: string | null;
  avg_rating: number;
  num_reviews: number;
  num_sales: number;
  count_in_stock: number | null;
  stock_status: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  vendor_id: string | null;
  category_ids: string[];
  tags: string[];
  images: string[];
  options: ProductOption[];
  rating_distribution: Record<string, any>; // Empty object in JSON, using Record for flexibility
  in_season: boolean | null;
}

interface Thumbnail {
  url: string;
  public_id: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  keynotes: string[];
  tags: string[];
  thumbnail: Thumbnail;
  created_at: string;
  updated_at: string;
  banner_url: string;
}

export interface Banners {
  id: string;
  created_at: string; // ISO date string
  image_url: string;
  tag: string;
  active: boolean;
  type: string; // e.g., "carousel"
  order: number | null;
  bundle_id: string | null;
}
