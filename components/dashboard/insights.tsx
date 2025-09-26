import Link from "next/link";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

export interface InsightItem {
  id: string;
  title: string;
  body: string;
  rationale: string;
}

interface InsightsProps {
  insights: InsightItem[];
}

export const Insights = ({ insights }: InsightsProps) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-slate-900">Recent insights</h2>
      <Link href="/results" className="text-sm text-brand hover:underline">
        View all
      </Link>
    </div>
    <div className="grid gap-3">
      {insights.map((insight) => (
        <article key={insight.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <header className="flex items-center justify-between gap-4">
            <h3 className="text-base font-semibold text-slate-900">{insight.title}</h3>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" className="h-8 text-xs">
                  Why am I seeing this?
                </Button>
              </PopoverTrigger>
              <PopoverContent>{insight.rationale}</PopoverContent>
            </Popover>
          </header>
          <p className="mt-2 text-sm text-slate-600">{insight.body}</p>
        </article>
      ))}
    </div>
  </div>
);
