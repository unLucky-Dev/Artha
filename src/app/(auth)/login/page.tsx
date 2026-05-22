"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#dbeafe_0%,#f8fafc_60%)] p-4">
      <Card className="w-full max-w-md p-6">
        <h1 className="text-2xl font-semibold">Welcome to Artha</h1>
        <p className="mt-2 text-sm text-zinc-600">Your spreadsheet is your database.</p>
        <Button
          className="mt-6 w-full h-11"
          onClick={async () => {
            await login();
            router.push("/sheets");
          }}
        >
          Continue with Google
        </Button>
      </Card>
    </div>
  );
}
