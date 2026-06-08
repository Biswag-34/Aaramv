import type { Property } from '@/lib/properties';

export type VectorSearchInput = {
  query: string;
  embedding?: number[];
  limit?: number;
};

export async function vectorSearchProperties(input: VectorSearchInput): Promise<Property[]> {
  void input;
  // Placeholder until a production embedding provider is configured:
  // This project is intentionally free-tier safe and does not call a paid embedding API.
  // Later, add an embedding provider to populate Property.embedding and use MongoDB Atlas
  // Vector Search with a knnBeta/vectorSearch index over that field. Keep this adapter as
  // the boundary so UI and recommendation code do not depend on a specific provider.
  return [];
}
