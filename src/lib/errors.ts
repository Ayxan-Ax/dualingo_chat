export class AppError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, "VALIDATION");
    this.name = "ValidationError";
  }
}

export class ContentViolationError extends AppError {
  constructor(message: string) {
    super(message, "CONTENT_VIOLATION");
    this.name = "ContentViolationError";
  }
}

export function studentMessage(error: unknown): string {
  if (error instanceof ContentViolationError) return "Bu söz çatda olmaz. Mesajı başqa cür yaz.";
  if (error instanceof ValidationError) return "Mesajı yoxla və yenidən cəhd et.";
  return "Nəsə səhv getdi. Bir az sonra yenidən yoxla.";
}

export function teacherMessage(error: unknown): string {
  if (error instanceof AppError) return `[${error.code}] ${error.message}`;
  if (error instanceof Error) return error.message;
  return "Naməlum xəta";
}

export function logError(error: unknown): void {
  console.error("[safety]", teacherMessage(error));
}