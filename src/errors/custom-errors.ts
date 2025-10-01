export abstract class CustomError extends Error {
  abstract name: string;
  abstract statusCode: number;

  constructor(message: string) {
    super(message);
  }
}

export class BadRequestError extends CustomError {
  name = 'BadRequestError';
  statusCode = 400;
  constructor(message: string) {
    super(message);
  }
}

export class NotAuthorizedError extends CustomError {
  name = 'NotAuthorizedError';
  statusCode = 401;
  constructor(message: string) {
    super(message);
  }
}

export class ForbiddenError extends CustomError {
  name = 'ForbiddenError';
  statusCode = 403;
  constructor(message: string) {
    super(message);
  }
}

export class NotFoundError extends CustomError {
  name = 'NotFoundError';
  statusCode = 404;
  constructor(message: string) {
    super(message);
  }
}

export class DatabaseError extends CustomError {
  name = 'NotFoundError';
  statusCode = 500;
  constructor(message: string) {
    super(message);
  }
}
