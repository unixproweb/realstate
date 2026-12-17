import { properties, type Property } from './properties'

export interface Filters {
  location: string
  minPrice: number
  maxPrice: number
  type: string
  beds: number
  baths: number
  size: number
}

export const emptyFilters: Filters = { location: '', minPrice: 0, maxPrice: 0, type: '', beds: 0, baths: 0, size: 0 }

export const priceSteps = [1_000_000, 1_500_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000, 7_500_000]
export const sizeSteps = [200, 300, 450, 600, 800]

export function applyFilters(f: Filters, list: Property[] = properties) {
  return list.filter(p =>
    (!f.location || p.location === f.location) &&
    (!f.type || p.type === f.type) &&
    (!f.minPrice || p.price >= f.minPrice) &&
    (!f.maxPrice || p.price <= f.maxPrice) &&
    p.beds >= f.beds && p.baths >= f.baths && p.size >= f.size)
}
