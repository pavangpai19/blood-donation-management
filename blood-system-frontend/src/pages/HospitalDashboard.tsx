import AppLayout from "../components/layout/AppLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function HospitalDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">

        <h1 className="text-2xl font-bold">Hospital Dashboard</h1>

        <Card>
          <h2 className="mb-2 font-semibold">Create Request</h2>
          <Input placeholder="Blood Group" />
          <div className="mt-3">
            <Button>Submit</Button>
          </div>
        </Card>

      </div>
    </AppLayout>
  );
}