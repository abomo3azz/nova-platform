export type ImportRow = Record<string, any>;

export interface ImportPreview {
  headers: string[];
  rows: ImportRow[];
  totalRows: number;
}