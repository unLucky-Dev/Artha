"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useAppStore } from "@/store/use-app-store";

export default function SettingsPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const { connection, syncState } = useAppStore();

  return (
    <Card>
      <h2 className="text-2xl font-semibold">Settings</h2>
      <p className="mt-3 text-sm">Sheet: {connection?.spreadsheetName || "Not connected"}</p>
      <p className="text-sm">Sync: {syncState}</p>
      <div className="mt-5 flex gap-2">
        <Button variant="outline" onClick={() => router.push("/sheets")}>Manage Sheet</Button>
        <Button onClick={() => { logout(); router.push("/login"); }}>Logout</Button>
      </div>
    </Card>
  );
}
