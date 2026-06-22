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
