import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-white/70">
      <div className="page-shell flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl text-foreground">ShopSphere</p>
          <p className="mt-2 max-w-xl">
            A full-stack capstone project showcasing product discovery, cart
            management, checkout, order history, and admin controls.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link href="/products" className="hover:text-foreground">
            Explore Products
          </Link>
          <Link href="/dashboard" className="hover:text-foreground">
            User Dashboard
          </Link>
          <Link href="/admin" className="hover:text-foreground">
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
