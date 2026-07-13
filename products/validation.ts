import * as z from 'zod';

export const ProductSchema = z.object({
    name: z.string().trim().min(2).max(100),
    description: z.string().trim().min(2).max(200),
    price: z.number().positive(),
    category: z.string().trim().min(2).max(20),
    inStock: z.boolean() 
})

export const IdParamSchema = z.uuid();
export const UpdateProductPartialSchema = ProductSchema.partial();
export type UpdateProductInput = z.infer<typeof UpdateProductPartialSchema>;
export type ProductType = z.infer<typeof ProductSchema> ;
export type Product = ProductType & { id: string; };