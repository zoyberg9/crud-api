import Fastify from 'fastify'
import { createProductController,
        getAllProductsController,
        getProductController,
        updateProductController,
        deleteProductController
      } from './products/controller.js'
      
import { AppError } from './errors.ts';

const fastify = Fastify({
  logger: true
})

// Declare a route
fastify.get('/products', getAllProductsController);

fastify.get('/products/:id', getProductController);

fastify.post('/products', createProductController);

fastify.put('/products/:id', updateProductController);

fastify.delete('/products/:id', deleteProductController);
fastify.setErrorHandler(
  (error, request, reply) => {
    if (error instanceof AppError) {
      return reply
        .status(error.statusCode)
        .send({
          error: error.message
        });
    }

    request.log.error(error);

    return reply
      .status(500)
      .send({
        error: 'Internal Server Error'
      });
  }
);
// Run the server!
try {
  await fastify.listen({ port: 3000 })
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}

