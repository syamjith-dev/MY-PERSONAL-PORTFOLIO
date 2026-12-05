import React from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | Syamjith",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email}
    />
  );
}
