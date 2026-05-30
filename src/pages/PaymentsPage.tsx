import { CreditCard, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TD, TH, THead } from "@/components/ui/table";
import { StatusPill } from "@/components/StatusPill";
import { useDashboard } from "@/hooks/useDashboard";
import { createPaymentIntent } from "@/services/paymentService";
import { formatCurrency } from "@/lib/utils";

export function PaymentsPage() {
  const { data } = useDashboard();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Payment Tracking</CardTitle>
        <Button onClick={() => void createPaymentIntent("l-201", 28500)}><CreditCard className="h-4 w-4" />Create EMI link</Button>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <Table>
          <THead><tr><TH>Payment</TH><TH>Loan</TH><TH>Amount</TH><TH>Method</TH><TH>Status</TH><TH>Receipt</TH></tr></THead>
          <tbody>
            {(data?.payments ?? []).map((payment) => (
              <tr key={payment.id}>
                <TD className="font-semibold text-navy">{payment.id}</TD>
                <TD>{payment.loan_id}</TD>
                <TD>{formatCurrency(payment.payment_amount)}</TD>
                <TD>{payment.payment_method}</TD>
                <TD><StatusPill value={payment.payment_status} /></TD>
                <TD><Button variant="ghost" size="sm"><ReceiptText className="h-4 w-4" />Open</Button></TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </CardContent>
    </Card>
  );
}
