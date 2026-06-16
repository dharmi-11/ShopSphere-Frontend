import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-white shadow-[0_10px_30px_rgba(217,119,6,0.35)]">
        S
      </span>
      <span>
        <span className="block font-display text-2xl text-foreground">
          ShopSphere
        </span>
        <span className="block text-xs uppercase tracking-[0.3em] text-muted">
          Premium Storefront
        </span>
      </span>
    </Link>
  );
}
