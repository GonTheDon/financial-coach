import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

interface HeaderProps {
  userName: string;
  riskBand: string;
  fireProgress: number;
}

export const Header = ({ userName, riskBand, fireProgress }: HeaderProps) => (
  <header className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">Welcome back</p>
      <h1 className="text-2xl font-semibold text-slate-900">{userName}</h1>
      <div className="mt-2 flex items-center gap-3 text-sm text-slate-600">
        <Badge>Risk band: {riskBand}</Badge>
        <span>FIRE progress: {Math.round(fireProgress * 100)}%</span>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="outline">Reassess Risk</Button>
      <Button>New Goal</Button>
    </div>
  </header>
);
