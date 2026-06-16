"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LoadingPanel } from "@/components/ui/loading-panel";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({
  children,
  requireAdmin = false,
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isLoading, isAuthenticated, user } = useAuth();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (requireAdmin && user?.role !== "ADMIN") {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, requireAdmin, router, user?.role]);

  if (isLoading) {
    return <LoadingPanel message="Checking access..." />;
  }

  if (!isAuthenticated) {
    return <LoadingPanel message="Redirecting to login..." />;
  }

  if (requireAdmin && user?.role !== "ADMIN") {
    return <LoadingPanel message="Redirecting to your dashboard..." />;
  }

  return <>{children}</>;
}
