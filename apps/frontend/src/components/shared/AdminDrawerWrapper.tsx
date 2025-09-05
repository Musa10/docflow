// AdminDrawerWrapper.tsx
"use client";

import AdminDrawer from "@/components/shared/AdminDrawer";
import { usePathname } from "next/navigation";

export default function AdminDrawerWrapper({ locale }: { locale: string }) {
  const pathname = usePathname();
  const showDrawer = !pathname?.endsWith("/admin/login");

  if (!showDrawer) return null;
  return <AdminDrawer locale={locale} />;
}
