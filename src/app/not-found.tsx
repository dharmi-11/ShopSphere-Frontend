import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="page-shell py-20">
      <div className="mx-auto max-w-2xl panel p-10 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-4 font-display text-5xl text-foreground">
          The page you are looking for does not exist
        </h1>
        <p className="muted-copy mt-4">
          The route may have changed, or the link may be incorrect. Head back to
          the home page and continue exploring the store.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/">
            <Button>Go to Home</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
