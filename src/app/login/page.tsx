"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginFormValues) {
    try {
      await login(values);
      toast.success("Login successful.");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed.");
    }
  }

  return (
    <section className="page-shell py-12">
      <div className="mx-auto max-w-xl panel p-8">
        <span className="eyebrow">Welcome Back</span>
        <h1 className="mt-4 font-display text-4xl text-foreground">
          Login to continue shopping
        </h1>
        <p className="muted-copy mt-4">
          Use the seeded demo credentials or your own registered account.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Email
            </label>
            <input
              {...register("email")}
              className="input-field"
              placeholder="you@example.com"
            />
            {errors.email ? (
              <p className="mt-2 text-sm text-danger">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Password
            </label>
            <input
              {...register("password")}
              type="password"
              className="input-field"
              placeholder="Enter your password"
            />
            {errors.password ? (
              <p className="mt-2 text-sm text-danger">{errors.password.message}</p>
            ) : null}
          </div>

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted">
          New to ShopSphere?{" "}
          <Link href="/register" className="font-semibold text-brand-strong">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
