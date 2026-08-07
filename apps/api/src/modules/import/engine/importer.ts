export interface ImportResult {
  imported: number;
  skipped: number;
}

export interface Importer<T> {
  (
    rows: T[],
    organizationId: string,
  ): Promise<ImportResult>;
}