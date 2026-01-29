

 export class CustomError extends Error{
    constructor(message,statusCode){
        super(message);
        this.statusCode=statusCode;
    }
}

export class ValidationError extends CustomError{
    constructor(message="validation Error"){
        super(message,400);
    }
}

export class DataNotFoundError extends CustomError{
    constructor(message="data not found"){
        super(message,200);
    }
}
export class NotFoundError extends CustomError {
    constructor(message = "Not Founded") {
      super(message, 404);
    }
  }

