"use client";

import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Button } from "@/components/ui/button";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import { AdminOverview, Category, Order, Product, ProductListResponse } from "@/types";

const defaultForm = {
  id: "",
  name: "",
  description: "",
  price: "",
  stock: "",
  imageUrl: "",
  categoryId: "",
};

export default function AdminPage() {
  const { token } = useAuth();
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(defaultForm);
  const [isLoading, setIsLoading] = useState(true);

  const isEditing = useMemo(() => Boolean(form.id), [form.id]);

  async function loadAdminData() {
    if (!token) {
      return;
    }

    setIsLoading(true);

    try {
      const [overviewResponse, productsResponse, ordersResponse, categoriesResponse] =
        await Promise.all([
          apiRequest<AdminOverview>("/admin/overview", {}, token),
          apiRequest<ProductListResponse>("/admin/products", {}, token),
          apiRequest<Order[]>("/admin/orders", {}, token),
          apiRequest<Category[]>("/categories"),
        ]);

      setOverview(overviewResponse);
      setProducts(productsResponse.items);
      setOrders(ordersResponse);
      setCategories(categoriesResponse);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to load admin data.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  const loadAdminDataOnMount = useEffectEvent(() => {
    void loadAdminData();
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadAdminDataOnMount();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [token]);

  async function handleProductSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      return;
    }

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl,
      categoryId: form.categoryId || undefined,
    };

    try {
      if (isEditing) {
        await apiRequest(`/products/${form.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        }, token);
        toast.success("Product updated successfully.");
      } else {
        await apiRequest("/products", {
          method: "POST",
          body: JSON.stringify(payload),
        }, token);
        toast.success("Product created successfully.");
      }

      setForm(defaultForm);
      await loadAdminData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save product.",
      );
    }
  }

  async function handleDeleteProduct(productId: string) {
    if (!token) {
      return;
    }

    try {
      await apiRequest(`/products/${productId}`, { method: "DELETE" }, token);
      toast.success("Product deleted.");
      await loadAdminData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to delete product.",
      );
    }
  }

  async function handleOrderStatusChange(orderId: string, status: Order["status"]) {
    if (!token) {
      return;
    }

    try {
      await apiRequest(
        `/admin/orders/${orderId}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        },
        token,
      );
      toast.success("Order status updated.");
      await loadAdminData();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update order status.",
      );
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <section className="page-shell py-12">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Admin Dashboard</span>
          <h1 className="font-display text-4xl text-foreground">
            Manage products, monitor orders, and review store insights
          </h1>
          <p className="muted-copy max-w-3xl">
            This page demonstrates role-based access control, protected API
            routes, CRUD operations, and order status management.
          </p>
        </div>

        {isLoading || !overview ? (
          <div className="mt-8">
            <LoadingPanel message="Loading admin dashboard..." />
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-4">
              <div className="panel p-6">
                <p className="text-sm text-muted">Users</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {overview.counts.users}
                </p>
              </div>
              <div className="panel p-6">
                <p className="text-sm text-muted">Products</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {overview.counts.products}
                </p>
              </div>
              <div className="panel p-6">
                <p className="text-sm text-muted">Orders</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {overview.counts.orders}
                </p>
              </div>
              <div className="panel p-6">
                <p className="text-sm text-muted">Revenue</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {formatCurrency(overview.totalRevenue)}
                </p>
              </div>
            </div>

            <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
              <form onSubmit={handleProductSubmit} className="panel space-y-5 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-3xl text-foreground">
                    {isEditing ? "Edit Product" : "Add Product"}
                  </h2>
                  {isEditing ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setForm(defaultForm)}
                    >
                      Cancel
                    </Button>
                  ) : null}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Product Name
                  </label>
                  <input
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    rows={4}
                    className="input-field"
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-foreground">
                      Price
                    </label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          price: event.target.value,
                        }))
                      }
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-foreground">
                      Stock
                    </label>
                    <input
                      type="number"
                      value={form.stock}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          stock: event.target.value,
                        }))
                      }
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Image URL
                  </label>
                  <input
                    value={form.imageUrl}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        imageUrl: event.target.value,
                      }))
                    }
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Category
                  </label>
                  <select
                    value={form.categoryId}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        categoryId: event.target.value,
                      }))
                    }
                    className="input-field"
                  >
                    <option value="">No category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <Button type="submit">{isEditing ? "Update Product" : "Add Product"}</Button>
              </form>

              <div className="panel p-6">
                <h2 className="font-display text-3xl text-foreground">
                  Product Management
                </h2>
                <div className="mt-5 space-y-4">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-[1.5rem] border border-border bg-white p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold text-foreground">
                            {product.name}
                          </p>
                          <p className="mt-2 text-sm text-muted">
                            {product.category?.name ?? "General"} |{" "}
                            {formatCurrency(product.price)} | Stock: {product.stock}
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <Button
                            variant="ghost"
                            onClick={() =>
                              setForm({
                                id: product.id,
                                name: product.name,
                                description: product.description,
                                price: String(product.price),
                                stock: String(product.stock),
                                imageUrl: product.imageUrl,
                                categoryId: product.categoryId ?? "",
                              })
                            }
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => void handleDeleteProduct(product.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel p-6">
              <h2 className="font-display text-3xl text-foreground">
                Order Management
              </h2>
              <div className="mt-5 table-wrap">
                <table className="min-w-full text-left text-sm">
                  <thead className="border-b border-border bg-surface-strong/70">
                    <tr>
                      <th className="px-4 py-3 font-semibold text-foreground">Order</th>
                      <th className="px-4 py-3 font-semibold text-foreground">Placed</th>
                      <th className="px-4 py-3 font-semibold text-foreground">Total</th>
                      <th className="px-4 py-3 font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-border/70">
                        <td className="px-4 py-3 text-foreground">
                          #{order.id.slice(0, 8)}
                        </td>
                        <td className="px-4 py-3 text-muted">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="px-4 py-3 font-semibold text-foreground">
                          {formatCurrency(order.total)}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={order.status}
                            onChange={(event) =>
                              void handleOrderStatusChange(
                                order.id,
                                event.target.value as Order["status"],
                              )
                            }
                            className="rounded-full border border-border bg-white px-4 py-2"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="PROCESSING">PROCESSING</option>
                            <option value="SHIPPED">SHIPPED</option>
                            <option value="DELIVERED">DELIVERED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>
    </ProtectedRoute>
  );
}
