import { createProduct,  
        getProduct,
        getAllProducts,
        updateProduct,
        deleteProduct
        } from './service.ts';
import { ProductSchema, UpdateProductPartialSchema, IdParamSchema } from './validation'; 
import { ValidationError, NotFoundError} from '../errors';

export const createProductController = async (request, reply) => {
    const validationResult = ProductSchema.safeParse(request.body);
    if (!validationResult.success) throw new ValidationError();

    const product = createProduct(validationResult.data);

    return reply.status(201).send(product);
};

export const getProductController = async (request, reply) => {
    const validatedId = IdParamSchema.safeParse(request.params.id);
    if (!validatedId.success) throw new NotFoundError();
    const product = getProduct(validatedId.data)
    
    return reply.status(200).send(product);
};

export const getAllProductsController = async (_, reply) => {
   const products = getAllProducts();

   return reply.status(200).send(products);
};

export const updateProductController = async (request, reply) => {
    const validatedId = IdParamSchema.safeParse(request.params.id);
    const validatedBody = UpdateProductPartialSchema.safeParse(request.body);

    if (!validatedId.success) throw new NotFoundError();
    if (!validatedBody.success) throw new ValidationError(validatedBody.error.message);

    const productId = validatedId.data;
    const updatePayload = validatedBody.data;
    
    const updatedProduct = updateProduct(productId, updatePayload);
    
    return reply.status(200).send(updatedProduct);
};

export const deleteProductController = async (request, reply) => {
    const validatedId = IdParamSchema.safeParse(request.params.id);
    if (!validatedId.success) throw new NotFoundError();

    const productId = validatedId.data;
    deleteProduct(productId)

    return reply.status(204).send();
};

