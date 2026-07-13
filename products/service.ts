import { randomUUID } from 'crypto';
import { products } from './storage.js';
import { UpdateProductInput, Product, ProductType } from './validation.ts';
import { NotFoundError,  } from '../errors.ts';

export const createProduct = (data: ProductType) : Product => {
    const product = {
        ...data,
        id: randomUUID(),
    };

    products.set(product.id, product);
    return product; 
};
 
export const getProduct = (id: string): Product => {
    const product = products.get(id);
    if (!product) throw new NotFoundError();
    return product;
} 

export const getAllProducts = (): Product[] => {
    return [...products.values()];
}

export const updateProduct = (id: string, validatedUpdates: UpdateProductInput) : Product => {
    const existingProduct = products.get(id);
    if (!existingProduct) throw new NotFoundError();

    const updatedProduct = {
    ...existingProduct,
    ...validatedUpdates,
    id 
    };

    products.set(id, updatedProduct);
    return updatedProduct;
};

export const deleteProduct = (id: string) => {
    const product = products.get(id);
    if (!product) throw new NotFoundError();
    
    return products.delete(id);
}

