import AppLayout from "../components/layout/AppLayout";
import Card from "../components/ui/Card";

export default function BloodBankDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">

        <h1 className="text-2xl font-bold">Blood Bank Dashboard</h1>

        <Card>
          <p>Inventory will appear here</p>
        </Card>

      </div>
    </AppLayout>
  );
}
