import CalculatorsPanel from '@/app/(dashboard)/components/calculators-panel';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CalculatorsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Comprehensive Calculators</CardTitle>
          <CardDescription>
            Drive confident decisions with SIP, SWP, FIRE, and goal planning modules. Results sync with your recommendations.
          </CardDescription>
        </CardHeader>
      </Card>
      <CalculatorsPanel />
    </div>
  );
}
