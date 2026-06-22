export interface UserI {
  _id: string
  name: string
  email: string
  role: string
  phone?: string
  addresses?: AddressI[]
  profileImg?: string
  createdAt: string
}

export interface AddressI {
  _id?: string
  alias?: string
  details: string
  phone: string
  city: string
}
