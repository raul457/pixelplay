import { api } from './api'
import type { Product, PaginatedProducts, ProductFilters } from '@pixel-arena/shared'

export const productsService = {
  list: (filters: ProductFilters) =>
    api.get<PaginatedProducts>('/products', { params: filters }).then((r) => r.data),

  featured: () =>
    api.get<Product[]>('/products/featured').then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<Product>(`/products/${slug}`).then((r) => r.data),

  create: (data: FormData) =>
    api.post<Product>('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),

  update: (id: string, data: Partial<Product>) =>
    api.put<Product>(`/products/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    api.delete(`/products/${id}`).then((r) => r.data),

  uploadImages: (id: string, files: File[]) => {
    const form = new FormData()
    files.forEach((f) => form.append('images', f))
    return api.post(`/products/${id}/images`, form, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data)
  },
}
