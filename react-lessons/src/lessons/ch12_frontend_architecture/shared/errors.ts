// Error architecture: ONE place that translates technical errors for the user

export class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`HTTP ${status}`);
    this.name = "HttpError";
    this.status = status;
  }
}

export function getUserMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 404) return "We could not find this.";
    if (error.status === 403) return "You do not have access.";
    if (error.status >= 500) return "Our server has a problem. Please try again later.";
  }
  return "Something went wrong. Please check your internet connection.";
}
