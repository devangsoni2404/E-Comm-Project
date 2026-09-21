export interface SignUp{
    name: string,
    password : string,
    email : string
}

export interface Login{
    password : string,
    email : string
}

export interface ProductData{
  id: string | number
  name:string
  price:number
  category:string
  color:string
  image:string
  description:string
  quantity?: number
  productId?: string
}

export interface CardData{
  id: string | number
  name:string
  price:number
  category:string
  color:string
  image:string
  description:string
  quantity?: number
  productId?: string | number
  userId:number | string
}

export interface PriceSummary{
  price:number,
  discount:number,
  tax:number,
  delivery:number,
  total:number
}

export interface Order {
  email:string,
  address:string,
  contact:string,
  totalPrice:number,
  userId:string,
  id:number|string|undefined
}