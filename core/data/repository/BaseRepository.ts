/**
 * Base Repository Interface.
 * Enforces a standard set of operations for any data repository in the application.
 */
export interface BaseRepository<T, ID = string> {
  findById?(id: ID): Promise<T>;
  findAll?(params?: any): Promise<T[] | { data: T[]; total: number }>;
  create?(item: Omit<T, 'id'>): Promise<T>;
  update?(id: ID, item: Partial<T>): Promise<T>;
  delete?(id: ID): Promise<void>;
}
