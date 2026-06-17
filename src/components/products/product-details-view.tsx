"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";
import { getFallbackProductBySlug } from "@/lib/catalog-fallback";
import { formatCurrency } from "@/lib/format";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

export function ProductDetailsView({ slug }: { slug: string }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await apiRequest<Product>(`/products/slug/${slug}`);
        setProduct(response);
        setIsUsingFallback(false);
      } catch (error) {
        const fallbackProduct = getFallbackProductBySlug(slug);
        setProduct(fallbackProduct);
        setIsUsingFallback(Boolean(fallbackProduct));

        if (!fallbackProduct) {
          toast.error(
            error instanceof Error ? error.message : "Unable to load product.",
          );
        }
      } finally {
        setIsLoading(false);
      }
    }

    void fetchProduct();
  }, [slug]);

  async function handleAddToCart() {
    if (!product) {
      return;
    }

    if (!isAuthenticated) {
      toast.info("Please login to add items to your cart.");
      router.push("/login");
      return;
    }

    try {
      await addToCart(product.id, quantity);
      toast.success("Product added to cart.");
      router.push("/cart");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to add the product.",
      );
    }
  }

  if (isLoading) {
    return <LoadingPanel message="Loading product details..." />;
  }

  if (!product) {
    return <LoadingPanel message="Product not found." />;
  }

  return (
    <section className="page-shell py-12">
      {isUsingFallback ? (
        <div className="mb-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900">
          This product page is using built-in demo data because the live backend is not
          responding. Adding to cart still requires the backend.
        </div>
      ) : null}
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="panel overflow-hidden">
          <div className="relative min-h-[26rem]">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="panel flex flex-col gap-6 p-8">
          <span className="eyebrow">{product.category?.name ?? "Featured"}</span>
          <div>
            <h1 className="font-display text-4xl text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              {product.description}
            </p>
          </div>

          <div className="grid gap-4 rounded-[1.5rem] bg-surface-strong/70 p-5 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                Price
              </p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                Stock
              </p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {product.stock}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                Category
              </p>
              <p className="mt-2 text-lg font-semibold text-foreground">
                {product.category?.name ?? "General"}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <label htmlFor="quantity" className="text-sm font-medium text-muted">
                Quantity
              </label>
              <input
                id="quantity"
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(event) =>
                  setQuantity(
                    Math.max(
                      1,
                      Math.min(product.stock, Number(event.target.value)),
                    ),
                  )
                }
                className="w-24 rounded-full border border-border bg-white px-4 py-2"
              />
            </div>

            <Button onClick={handleAddToCart} disabled={product.stock === 0}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
