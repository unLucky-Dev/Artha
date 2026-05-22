"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createSpreadsheet, ensureExpenseHeader } from "@/services/google-sheets";
import { useAppStore } from "@/store/use-app-store";

export default function SheetsPage() {
  const router = useRouter();
  const { token, setConnection } = useAppStore();

  useEffect(() => {
    if (!token) router.replace("/login");
  }, [token, router]);

  if (!token) return null;

  async function createNewSheet() {
    if (!token) return;
    const accessToken: string = token;
    const created = await createSpreadsheet(accessToken, `Artha - ${new Date().toLocaleDateString()}`);
    await ensureExpenseHeader(accessToken, created.spreadsheetId);

    const connection = {
      spreadsheetId: created.spreadsheetId,
      spreadsheetName: created.properties.title,
      connectedAt: new Date().toISOString(),
    };
    setConnection(connection);
    localStorage.setItem("artha_sheet_id", connection.spreadsheetId);
    localStorage.setItem("artha_sheet_name", connection.spreadsheetName);
    router.push("/dashboard");
  }

  return (
    <Card>
      <h2 className="text-2xl font-semibold">Connect Google Sheet</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Create a dedicated spreadsheet for secure expense tracking.</p>
      <Button className="mt-5" onClick={createNewSheet}>Create and Connect New Sheet</Button>
    </Card>
  );
}
