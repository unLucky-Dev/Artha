import { appendExpense } from "@/services/google-sheets";
import { deleteMutation, getQueuedMutations } from "@/offline/db";

export async function flushQueue(token: string, spreadsheetId: string) {
  const queued = await getQueuedMutations();
  for (const m of queued.sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (m.kind === "append_expense") {
      await appendExpense(token, spreadsheetId, m.payload);
      await deleteMutation(m.id);
    }
  }
}
