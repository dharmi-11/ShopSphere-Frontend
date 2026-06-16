"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { apiRequest } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import { Order } from "@/types";

export default function DashboardPage() {
  const { user, token, refreshProfile } = useAuth();
  const { cart } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        await refreshProfile();
        const ordersResponse = await apiRequest<Order[]>(
          "/orders/my-orders",
          {},
          token,
        );
        setOrders(ordersResponse);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to load dashboard.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    void loadDashboard();
  }, [refreshProfile, token]);

  return (
    <ProtectedRoute>
      <section className="page-shell py-12">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">User Dashboard</span>
          <h1 className="font-display text-4xl text-foreground">
            Welcome back, {user?.name}
          </h1>
          <p className="muted-copy max-w-2xl">
            This dashboard groups together profile details, active cart summary, and order history for the logged-in user.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-8">
            <LoadingPanel message="Loading your dashboard..." />
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="panel p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-muted">
                  Email
                </p>
                <p className="mt-3 text-lg font-semibold text-foreground">
                  {user?.email}
                </p>
              </div>
              <div className="panel p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-muted">
                  Current Cart
                </p>
                <p className="mt-3 text-lg font-semibold text-foreground">
                  {cart.totalItems} items
                </p>
              </div>
              <div className="panel p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-muted">
                  Total Orders
                </p>
                <p className="mt-3 text-lg font-semibold text-foreground">
                  {orders.length}
                </p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="panel p-6">
                <h2 className="font-display text-3xl text-foreground">
                  Profile Details
                </h2>
                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <p className="text-muted">Full Name</p>
                    <p className="font-semibold text-foreground">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-muted">Phone</p>
                    <p className="font-semibold text-foreground">
                      {user?.phone || "Not added yet"}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted">Address</p>
                    <p className="font-semibold text-foreground">
                      {user?.address || "Not added yet"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="panel p-6">
                <h2 className="font-display text-3xl text-foreground">
                  My Orders
                </h2>
                {orders.length === 0 ? (
                  <div className="mt-5">
                    <EmptyState
                      title="No orders placed yet"
                      description="Checkout from the cart to create your first order."
                    />
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-[1.5rem] border border-border bg-white p-5"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="font-semibold text-foreground">
                              Order #{order.id.slice(0, 8)}
                            </p>
                            <p className="text-sm text-muted">
                              Placed on {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <span className="pill">{order.status}</span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
                          <span>{order.items.length} items</span>
                          <span>{order.paymentMethod}</span>
                          <span className="font-semibold text-foreground">
                            {formatCurrency(order.total)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </ProtectedRoute>
  );
}
