export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  errors?: ValidationError[];
  success: boolean;
}
