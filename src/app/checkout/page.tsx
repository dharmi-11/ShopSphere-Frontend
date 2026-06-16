"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { apiRequest } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import { Order } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { token } = useAuth();
  const { cart, clearLocalCart } = useCart();
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCheckout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      router.push("/login");
      return;
    }

    setIsSubmitting(true);

    try {
      const order = await apiRequest<Order>(
        "/orders/checkout",
        {
          method: "POST",
          body: JSON.stringify({
            shippingAddress,
            paymentMethod,
            notes,
          }),
        },
        token,
      );

      clearLocalCart();
      toast.success("Order placed successfully.");
      router.push(`/dashboard?orderId=${order.id}`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to place order.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ProtectedRoute>
      <section className="page-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleCheckout} className="panel space-y-6 p-8">
            <div>
              <span className="eyebrow">Checkout</span>
              <h1 className="mt-4 font-display text-4xl text-foreground">
                Confirm your shipping and payment details
              </h1>
              <p className="muted-copy mt-4">
                This form sends data to the NestJS order API, which creates
                order records and order items in the database.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Shipping Address
              </label>
              <textarea
                value={shippingAddress}
                onChange={(event) => setShippingAddress(event.target.value)}
                rows={4}
                required
                className="input-field"
                placeholder="Enter a complete delivery address"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Payment Method
              </label>
              <select
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
                className="input-field"
              >
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Card Payment</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                className="input-field"
                placeholder="Optional delivery instructions"
              />
            </div>

            <Button type="submit" disabled={isSubmitting || cart.items.length === 0}>
              {isSubmitting ? "Placing order..." : "Place Order"}
            </Button>
          </form>

          <aside className="panel h-fit space-y-5 p-6">
            <h2 className="font-display text-3xl text-foreground">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-foreground">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-muted">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-foreground">
                    {formatCurrency(item.lineTotal)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <span className="text-muted">Total</span>
                <span className="text-xl font-bold text-foreground">
                  {formatCurrency(cart.subtotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </ProtectedRoute>
  );
}
