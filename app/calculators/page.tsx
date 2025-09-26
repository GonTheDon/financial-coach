import { CalculatorCard } from "../../components/dashboard/calculator-card";

export const metadata = {
  title: "Calculators | EasyWealth AI",
};

export default function CalculatorsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold text-slate-900">Financial planning studio</h1>
        <p className="text-sm text-slate-600">
          Run accurate SIP, SWP, FIRE and goal projections synced to Indian markets.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <CalculatorCard calculator="SIP" description="Project corpus accumulation via monthly SIPs." />
        <CalculatorCard calculator="SWP" description="Plan sustainable withdrawals from your corpus." />
        <CalculatorCard calculator="FIRE" description="Work backwards from financial freedom targets." />
        <CalculatorCard calculator="Goal" description="Check if current SIPs meet future goals." />
      </div>
    </div>
  );
}
