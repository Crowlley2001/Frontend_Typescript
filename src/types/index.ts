import { array, boolean, number, object, string, type InferOutput, optional, pipe, transform, unknown } from "valibot"

export const DraftProductSchema = object({
    name: string(),
    price: number()
})

export const ProductSchema = object({
    id: number(),
    name: string(),
    price: pipe(
        unknown(), 
        transform((value) => Number(value)), 
        number()
    ),
    availability: optional(boolean(), true) 
})

export const ProductsSchema = array(ProductSchema)
export type Product = InferOutput<typeof ProductSchema>