import { supabase } from "@/integrations/supabase";
import { borrowers, communications, kpiMetrics, loans, payments, recoveryTrend } from "@/constants/demoData";
import { env } from "@/lib/env";

export async function getDashboardSummary() {
  if (!supabase || env.enableDemoData) {
    return { kpiMetrics, borrowers, loans, payments, communications, recoveryTrend };
  }

  const [borrowersResult, loansResult, paymentsResult, communicationsResult] = await Promise.all([
    supabase.from("borrowers").select("*").limit(20),
    supabase.from("loans").select("*, borrower:borrowers(*)").limit(20),
    supabase.from("payments").select("*").limit(20),
    supabase.from("communications").select("*").order("created_at", { ascending: false }).limit(20)
  ]);

  for (const result of [borrowersResult, loansResult, paymentsResult, communicationsResult]) {
    if (result.error) throw result.error;
  }

  return {
    kpiMetrics,
    borrowers: borrowersResult.data ?? [],
    loans: loansResult.data ?? [],
    payments: paymentsResult.data ?? [],
    communications: communicationsResult.data ?? [],
    recoveryTrend
  };
}
