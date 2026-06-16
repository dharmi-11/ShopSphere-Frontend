"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function CartPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { cart, updateItem, removeItem } = useCart();

  return (
    <ProtectedRoute>
      <section className="page-shell py-12">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Your Cart</span>
          <h1 className="font-display text-4xl text-foreground">Review the items before checkout</h1>
          <p className="muted-copy max-w-2xl">
            Cart items are stored on the backend for the logged-in user, so you can explain this flow as a database-backed feature.
          </p>
        </div>

        {cart.items.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="Your cart is empty"
              description="Add a few products from the catalog to continue."
              actionLabel="Browse products"
              onAction={() => router.push("/products")}
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="panel grid gap-4 p-5 md:grid-cols-[130px_1fr_auto]"
                >
                  <div className="relative h-32 overflow-hidden rounded-[1.25rem]">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      sizes="130px"
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-2">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-display text-2xl text-foreground"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm leading-7 text-muted">
                      {item.product.description}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {formatCurrency(item.product.price)} each
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3">
                    <input
                      type="number"
                      min={1}
                      max={item.product.stock}
                      value={item.quantity}
                      onChange={async (event) => {
                        try {
                          await updateItem(item.id, Number(event.target.value));
                        } catch (error) {
                          toast.error(
                            error instanceof Error
                              ? error.message
                              : "Unable to update quantity.",
                          );
                        }
                      }}
                      className="w-24 rounded-full border border-border bg-white px-4 py-2"
                    />
                    <p className="font-semibold text-foreground">
                      {formatCurrency(item.lineTotal)}
                    </p>
                    <Button
                      variant="ghost"
                      onClick={async () => {
                        try {
                          await removeItem(item.id);
                          toast.success("Item removed from cart.");
                        } catch (error) {
                          toast.error(
                            error instanceof Error
                              ? error.message
                              : "Unable to remove item.",
                          );
                        }
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="panel h-fit space-y-6 p-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-muted">
                  Summary
                </p>
                <h2 className="mt-3 font-display text-3xl text-foreground">
                  Cart Overview
                </h2>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Total items</span>
                  <span className="font-semibold text-foreground">
                    {cart.totalItems}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold text-foreground">
                    {formatCurrency(cart.subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-muted">Total</span>
                  <span className="text-xl font-bold text-foreground">
                    {formatCurrency(cart.subtotal)}
                  </span>
                </div>
              </div>

              <Button
                fullWidth
                onClick={() => {
                  if (!isAuthenticated) {
                    router.push("/login");
                    return;
                  }
                  router.push("/checkout");
                }}
              >
                Proceed to Checkout
              </Button>
            </aside>
          </div>
        )}
      </section>
    </ProtectedRoute>
  );
}
