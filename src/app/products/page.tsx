"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiRequest } from "@/lib/api";
import {
  getFallbackCategories,
  getFallbackProductList,
} from "@/lib/catalog-fallback";
import { buildProductQuery } from "@/lib/query";
import { Category, ProductListResponse } from "@/types";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { SectionHeading } from "@/components/ui/section-heading";

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductListResponse>({
    total: 0,
    items: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") ?? "latest");
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await apiRequest<Category[]>("/categories");
        setCategories(response);
      } catch {
        setCategories(getFallbackCategories());
      }
    }

    void loadCategories();
  }, []);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);

      try {
        const query = buildProductQuery({
          search,
          category,
          minPrice: minPrice ? Number(minPrice) : undefined,
          maxPrice: maxPrice ? Number(maxPrice) : undefined,
          sortBy,
        });

        const response = await apiRequest<ProductListResponse>(`/products${query}`);
        setProducts(response);
        setIsUsingFallback(false);
      } catch {
        setProducts(
          getFallbackProductList({
            search,
            category,
            minPrice: minPrice ? Number(minPrice) : undefined,
            maxPrice: maxPrice ? Number(maxPrice) : undefined,
            sortBy,
          }),
        );
        setIsUsingFallback(true);
      } finally {
        setIsLoading(false);
      }
    }

    void loadProducts();
  }, [category, maxPrice, minPrice, search, sortBy]);

  return (
    <section className="page-shell py-12">
      <SectionHeading
        eyebrow="Catalog"
        title="Search, filter, and explore the complete ShopSphere product collection"
        description="The filters below connect directly to backend query parameters, making this page excellent for explaining REST APIs in viva."
      />

      {isUsingFallback ? (
        <div className="mt-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900">
          The backend catalog API is not responding right now, so these products are
          coming from built-in demo data. Search and filters still work, but cart and
          checkout require the live backend.
        </div>
      ) : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="panel h-fit space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Search
            </label>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or description"
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Category
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="input-field"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Min Price
              </label>
              <input
                type="number"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                placeholder="0"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Max Price
              </label>
              <input
                type="number"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder="10000"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="input-field"
            >
              <option value="latest">Latest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </aside>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-foreground">{products.total}</span>{" "}
              products
            </p>
          </div>

          {isLoading ? (
            <LoadingPanel message="Loading products..." />
          ) : products.items.length === 0 ? (
            <EmptyState
              title="No products match your filters"
              description="Try broadening the search or changing the price range."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {products.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<LoadingPanel message="Loading products..." />}>
      <ProductsPageContent />
    </Suspense>
  );
}
