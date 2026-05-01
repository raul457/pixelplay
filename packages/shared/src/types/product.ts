export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
  productCount?: number
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt: string
  order: number
}

export interface ProductVariant {
  id: string
  productId: string
  name: string
  sku: string
  price: number
  stock: number
  attributes: Record<string, string>
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  price: number
  comparePrice?: number
  sku: string
  stock: number
  categoryId: string
  category?: Category
  images: ProductImage[]
  variants: ProductVariant[]
  avgRating: number
  reviewCount: number
  featured: boolean
  active: boolean
  weight?: number
  dimensions?: { width: number; height: number; depth: number }
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  search?: string
  sortBy?: 'price_asc' | 'price_desc' | 'name_asc' | 'newest' | 'rating'
  featured?: boolean
  page?: number
  limit?: number
}

export interface PaginatedProducts {
  data: Product[]
  total: number
  page: number
  totalPages: number
  limit: number
}
