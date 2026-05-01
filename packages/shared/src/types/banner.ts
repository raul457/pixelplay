export interface Banner {
  id: string
  title: string
  subtitle?: string
  imageUrl: string
  mobileImageUrl?: string
  linkUrl?: string
  linkText?: string
  position: number
  active: boolean
  createdAt: string
}
