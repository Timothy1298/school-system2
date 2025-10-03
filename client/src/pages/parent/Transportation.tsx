import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";

const routes = [
  { id: 1, bus: "Bus 1", route: "A - B - C", driver: "Mr. Smith", time: "7:30 AM" },
  { id: 2, bus: "Bus 2", route: "D - E - F", driver: "Ms. Lee", time: "7:45 AM" },
];

export default function ParentTransportation() {
  return (
    <DashboardLayout role="parent">
      <h1 className="text-2xl font-bold mb-4">🚌 Transportation & Routes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {routes.map(r => (
          <Card key={r.id} title={r.bus}>
            <div className="mb-2 text-sm">Route: {r.route}</div>
            <div className="mb-2 text-sm">Driver: {r.driver}</div>
            <div className="mb-2 text-sm">Pickup Time: {r.time}</div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
