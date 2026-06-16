export interface ProductQueryInput {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
}

export function buildProductQuery(input: ProductQueryInput) {
  const params = new URLSearchParams();

  if (input.search) {
    params.set("search", input.search);
  }

  if (input.category) {
    params.set("category", input.category);
  }

  if (input.minPrice !== undefined && input.minPrice !== 0) {
    params.set("minPrice", String(input.minPrice));
  }

  if (input.maxPrice !== undefined && input.maxPrice !== 0) {
    params.set("maxPrice", String(input.maxPrice));
  }

  if (input.sortBy) {
    params.set("sortBy", input.sortBy);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}
