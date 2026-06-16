"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/format";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  async function handleAddToCart() {
    try {
      if (!isAuthenticated) {
        toast.info("Please login to add products to your cart.");
        router.push("/login");
        return;
      }

      await addToCart(product.id, 1);
      toast.success(`${product.name} added to cart.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to update cart.",
      );
    }
  }

  return (
    <article className="panel overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="pill">{product.category?.name ?? "General"}</span>
          <span
            className={`text-xs font-semibold ${
              product.stock > 0 ? "text-accent" : "text-danger"
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>

        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-display text-2xl text-foreground transition hover:text-brand-strong">
              {product.name}
            </h3>
          </Link>
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              Price
            </p>
            <p className="mt-1 text-xl font-bold text-foreground">
              {formatCurrency(product.price)}
            </p>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="gap-2"
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}
