export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'product not found') {
    super(message, 404);
  }
}

export class ValidationError extends AppError {
  constructor(message: string = 'invalid field') {
    super(message, 400);
  }
}

