import { Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TD, TH, THead } from "@/components/ui/table";
import { StatusPill } from "@/components/StatusPill";
import { useDashboard } from "@/hooks/useDashboard";

export function BorrowersPage() {
  const { data } = useDashboard();
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Borrower Management</CardTitle>
        <div className="flex w-full gap-3 sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted" />
            <Input className="pl-9" placeholder="Search borrowers" />
          </div>
          <Button><Upload className="h-4 w-4" />Import KYC</Button>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <Table>
          <THead><tr><TH>Name</TH><TH>Phone</TH><TH>Occupation</TH><TH>Address</TH><TH>Risk</TH><TH>Status</TH></tr></THead>
          <tbody>
            {(data?.borrowers ?? []).map((borrower) => (
              <tr key={borrower.id}>
                <TD className="font-semibold text-navy">{borrower.borrower_name}</TD>
                <TD>{borrower.phone}</TD>
                <TD>{borrower.occupation}</TD>
                <TD>{borrower.address}</TD>
                <TD><StatusPill value={borrower.risk_level} /></TD>
                <TD><StatusPill value={borrower.borrower_status} /></TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </CardContent>
    </Card>
  );
}
