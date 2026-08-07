export interface ValidationError {
  row: number;
  field: string;
  message: string;
}

export interface Validator<T> {
  (rows: T[]): ValidationError[];
}