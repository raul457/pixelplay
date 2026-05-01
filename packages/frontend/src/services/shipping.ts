import { api } from './api'
import type { ShippingOption } from '@pixel-arena/shared'

export const shippingService = {
  calculate: (cep: string) =>
    api.get<{ options: ShippingOption[]; address: Record<string, string> }>(`/shipping/calculate/${cep}`).then((r) => r.data),

  lookupAddress: (cep: string) =>
    api.get<Record<string, string>>(`/shipping/address/${cep}`).then((r) => r.data),
}
