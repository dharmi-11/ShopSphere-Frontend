"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingCart, ShieldCheck, UserCircle2 } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="page-shell flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Logo />

        <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-white text-foreground shadow-sm"
                    : "hover:bg-white/70 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/cart"
            className="pill gap-2 rounded-full px-4 py-2 text-sm text-foreground"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart ({cart.totalItems})
          </Link>

          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="pill gap-2 rounded-full px-4 py-2 text-sm text-foreground"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>
          )}

          {isAuthenticated ? (
            <>
              <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-foreground shadow-sm sm:flex">
                <UserCircle2 className="h-4 w-4 text-brand" />
                {user?.name}
              </div>
              <Button
                variant="ghost"
                onClick={() => {
                  logout();
                  router.push("/");
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
