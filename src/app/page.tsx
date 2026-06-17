"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck, ShoppingCart, Sparkles } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { getFallbackCategories, getFallbackProducts } from "@/lib/catalog-fallback";
import { Category, Product, ProductListResponse } from "@/types";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { Button } from "@/components/ui/button";

const featureCards = [
  {
    title: "JWT Authentication",
    description: "Secure login, register, role-based access, and protected routes.",
  },
  {
    title: "Real Cart & Checkout",
    description: "Persist cart items, place orders, and track order history.",
  },
  {
    title: "Admin Workflow",
    description: "Manage products, monitor orders, and update delivery status.",
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  useEffect(() => {
    async function loadPageData() {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          apiRequest<ProductListResponse>("/products"),
          apiRequest<Category[]>("/categories"),
        ]);

        setFeaturedProducts(productsResponse.items.slice(0, 4));
        setCategories(categoriesResponse);
        setIsUsingFallback(false);
      } catch {
        setFeaturedProducts(getFallbackProducts().slice(0, 4));
        setCategories(getFallbackCategories());
        setIsUsingFallback(true);
      } finally {
        setIsLoading(false);
      }
    }

    void loadPageData();
  }, []);

  return (
    <div className="space-y-24 pb-20">
      <section className="page-shell pt-12">
        {isUsingFallback ? (
          <div className="mb-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900">
            The live backend is temporarily unavailable, so the storefront is showing
            demo catalog data. Login, cart, checkout, and dashboard actions still need
            the backend to be online.
          </div>
        ) : null}
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <span className="eyebrow">Track 1 Capstone Project</span>
            <div className="space-y-5">
              <h1 className="font-display text-5xl leading-tight text-foreground sm:text-6xl">
                A warm, modern storefront built to be easy to demo, explain, and extend.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted">
                ShopSphere combines a clean shopping experience with a structured
                full-stack architecture using Next.js, NestJS, JWT auth, Swagger,
                PostgreSQL, and role-based dashboards.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button className="gap-2">
                  Browse Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="ghost">Create Account</Button>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {featureCards.map((feature) => (
                <div key={feature.title} className="panel p-5">
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel relative overflow-hidden p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.24),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(15,118,110,0.2),transparent_34%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-3 text-brand-strong">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.24em]">
                  Viva-friendly architecture
                </span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                    <p className="font-semibold text-foreground">Admin + User roles</p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Separate access flows make the project easy to explain in viva.
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="h-5 w-5 text-brand" />
                    <p className="font-semibold text-foreground">Checkout-ready flow</p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Catalog, cart, checkout, orders, and order status tracking in one app.
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
                    Demo accounts after backend seeding
                  </p>
                  <p className="mt-3 text-sm leading-7 text-foreground">
                    Admin: <span className="font-semibold">admin@shopsphere.com</span>
                    <br />
                    User: <span className="font-semibold">user@shopsphere.com</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell">
        <SectionHeading
          eyebrow="Categories"
          title="Browse by cleanly structured product categories"
          description="Categories are stored in the backend and used in product filtering, admin management, and catalog navigation."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="panel p-6 transition hover:-translate-y-1"
            >
              <h3 className="font-display text-2xl text-foreground">
                {category.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-shell">
        <SectionHeading
          eyebrow="Featured Products"
          title="Products that make the storefront look alive from the first demo"
          description="These products are seeded in the backend so the app has realistic data as soon as you run it."
        />

        <div className="mt-8">
          {isLoading ? (
            <LoadingPanel message="Loading featured products..." />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
