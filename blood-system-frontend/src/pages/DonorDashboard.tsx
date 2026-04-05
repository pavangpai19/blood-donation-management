import AppLayout from "../components/layout/AppLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function DonorDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">

        <h1 className="text-2xl font-bold">Donor Dashboard</h1>

        <Card>
          <div className="flex justify-between">
            <span>Status: Active</span>
            <span className="text-green-500">Available</span>
          </div>
        </Card>

        <Card>
          <div className="flex justify-between items-center">
            <span>Toggle Availability</span>
            <Button>Toggle</Button>
          </div>
        </Card>

      </div>
    </AppLayout>
  );
}