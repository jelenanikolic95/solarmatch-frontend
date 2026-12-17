// API types come from the backend's OpenAPI schema: run `npm run gen:api` after a backend
// change. A renamed or removed field then fails `npm run build` instead of showing up empty.
import type { components } from './schema'

type Schemas = components['schemas']

export type UserRole = Schemas['UserRole']
export type RoofType = Schemas['RoofType']
export type HouseStatus = Schemas['HouseStatus']
export type QuoteStatus = Schemas['QuoteStatus']
export type QuoteSort = Schemas['QuoteSort']

export type User = Schemas['UserOut']
export type LoginIn = Schemas['LoginIn']

export type OwnerHouse = Schemas['HouseOwnerOut']
/** street_address is null until the installer's quote is accepted. */
export type PublicHouse = Schemas['HousePublicOut']
export type HouseSummary = Schemas['HouseSummary']

export type Quote = Schemas['QuoteOut']
export type InstallerQuote = Schemas['InstallerQuoteOut']
export type HomeownerQuote = Schemas['HomeownerQuoteOut']

// ---------- form data ----------
// What the inputs hold before sending: empty strings and nulls until filled in.
// Each one must have exactly the fields of its API input, or the type check fails.

type SameKeys<A, B> = [Exclude<keyof A, keyof B> | Exclude<keyof B, keyof A>] extends [never]
  ? true
  : false
type Assert<T extends true> = T

export interface RegisterFormData {
  name: string
  email: string
  password: string
  role: UserRole | ''
}
export type RegisterFormMatchesApi = Assert<SameKeys<RegisterFormData, Schemas['RegisterIn']>>

export interface HouseFormData {
  street_address: string
  zip_code: string
  state: string
  avg_monthly_bill: string
  roof_type: RoofType | ''
  note: string
}
export type HouseFormMatchesApi = Assert<SameKeys<HouseFormData, Schemas['HouseCreate']>>

export interface QuoteFormData {
  system_size_kw: string
  total_price: string
  panel_manufacturer: string
  panel_count: number | null
  warranty_years: number | null
  annual_production_kwh: number | null
  message: string
}
export type QuoteFormMatchesApi = Assert<SameKeys<QuoteFormData, Schemas['QuoteCreate']>>
