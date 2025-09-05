"use client";

import { usePathname, useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

interface AdminDrawerProps {
  locale: string;
}

export default function AdminDrawer({ locale }: AdminDrawerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isRtl = locale === "ar";

  const activeTab =
    pathname.includes("/users") ? "users" :
    pathname.includes("/docflows") ? "docflows" :
    "users";

  const handleLogout = () => {
    signOut({ callbackUrl: `/admin/login` });
  };

  return (
    <div
      className={`flex flex-col bg-gray-100 h-screen w-64 p-4 ${
        isRtl ? "order-last" : ""
      }`}
    >
      <Tabs value={activeTab} className="flex flex-col h-full">
        <TabsList className="flex flex-col space-y-2 mb-4">
          <TabsTrigger
            value="users"
            onClick={() => router.push(`/admin/users`)}
          >
            Users
          </TabsTrigger>
          <TabsTrigger
            value="docflows"
            onClick={() => router.push(`/admin/docflows`)}
          >
            Docflows
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="flex-1" />

        {/* Logout button at bottom */}
        <div className="mt-auto">
          <Button variant="destructive" onClick={handleLogout} className="w-full">
            Logout
          </Button>
        </div>
      </Tabs>
    </div>
  );
}
