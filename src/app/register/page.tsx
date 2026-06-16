"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

const registerSchema = z.object({
  name: z.string().min(2, "Name should be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
      "Password must include uppercase, lowercase, number, and special character.",
    ),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values: RegisterFormValues) {
    try {
      await registerUser(values);
      toast.success("Registration successful.");
      router.push("/dashboard");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Registration failed.",
      );
    }
  }

  return (
    <section className="page-shell py-12">
      <div className="mx-auto max-w-2xl panel p-8">
        <span className="eyebrow">Create Account</span>
        <h1 className="mt-4 font-display text-4xl text-foreground">
          Register as a ShopSphere user
        </h1>
        <p className="muted-copy mt-4">
          This form demonstrates frontend validation with Zod and backend validation with NestJS DTOs.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Full Name
            </label>
            <input {...register("name")} className="input-field" />
            {errors.name ? (
              <p className="mt-2 text-sm text-danger">{errors.name.message}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Email
            </label>
            <input {...register("email")} className="input-field" />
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
            />
            {errors.password ? (
              <p className="mt-2 text-sm text-danger">{errors.password.message}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Phone
            </label>
            <input {...register("phone")} className="input-field" />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-foreground">
              Address
            </label>
            <textarea {...register("address")} rows={4} className="input-field" />
          </div>

          <div className="md:col-span-2">
            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? "Creating account..." : "Register"}
            </Button>
          </div>
        </form>

        <p className="mt-6 text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand-strong">
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
}
