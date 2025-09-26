"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useOnboardingStore } from "../../store/onboarding";
import { Button } from "../ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

const intakeSchema = z.object({
  income: z.coerce.number().min(0),
  expenses: z.coerce.number().min(0),
  dependents: z.coerce.number().min(0),
  goals: z.string().min(3),
  horizon: z.coerce.number().min(1),
  drawdownTolerance: z.enum(["Low", "Medium", "High"]),
  riskComfort: z.enum(["Conservative", "Balanced", "Aggressive"]),
  notes: z.string().optional(),
});

const postJson = (url: string, body: unknown) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(async (res) => {
    if (!res.ok) {
      const message = await res.text();
      throw new Error(message);
    }
    return res.json();
  });

export const OnboardingWizard = () => {
  const store = useOnboardingStore();
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      income: 1800000,
      expenses: 900000,
      dependents: 2,
      goals: "Fund children education and retire at 50",
      horizon: 15,
      drawdownTolerance: "Medium" as const,
      riskComfort: "Balanced" as const,
      notes: "",
    },
    resolver: zodResolver(intakeSchema),
  });

  const onSubmit = async (values: z.infer<typeof intakeSchema>) => {
    store.saveAnswer({ questionId: "intake", value: values });
    setIsLoading(true);
    try {
      await postJson("/api/onboarding/submit", values);
      const ai = await postJson("/api/onboarding/analyse", values);
      setAiResponse(`${ai.summary}\n\n${ai.recommendation}`);
    } catch (error) {
      setAiResponse(`We could not fetch AI guidance right now. ${error instanceof Error ? error.message : ""}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Tell us about you</CardTitle>
            <CardDescription>AI analyses your responses to tailor asset mix & cashflow playbooks.</CardDescription>
          </div>
        </CardHeader>
        <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="income">Annual income (₹)</Label>
              <Input id="income" type="number" {...form.register("income", { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expenses">Annual expenses (₹)</Label>
              <Input id="expenses" type="number" {...form.register("expenses", { valueAsNumber: true })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dependents">Dependents</Label>
              <Input id="dependents" type="number" {...form.register("dependents", { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horizon">Investment horizon (years)</Label>
              <Input id="horizon" type="number" {...form.register("horizon", { valueAsNumber: true })} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="goals">Primary goals</Label>
            <Textarea id="goals" {...form.register("goals")}
              placeholder="Describe what success looks like for you" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="drawdownTolerance">Drawdown tolerance</Label>
              <select
                id="drawdownTolerance"
                className="h-10 rounded-md border border-slate-200 px-3 text-sm"
                {...form.register("drawdownTolerance")}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="riskComfort">Risk comfort</Label>
              <select
                id="riskComfort"
                className="h-10 rounded-md border border-slate-200 px-3 text-sm"
                {...form.register("riskComfort")}
              >
                <option value="Conservative">Conservative</option>
                <option value="Balanced">Balanced</option>
                <option value="Aggressive">Aggressive</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Additional notes</Label>
            <Textarea id="notes" {...form.register("notes")}
              placeholder="Any constraints, upcoming liquidity events or lifestyle priorities" />
          </div>
          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => store.reset()}>
              Reset draft
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Analysing…" : "Analyse with AI"}
            </Button>
          </div>
        </form>
      </Card>
      <Card>
        <CardHeader>
          <div>
            <CardTitle>AI insights</CardTitle>
            <CardDescription>Gemini summarises your financial persona & immediate actions.</CardDescription>
          </div>
        </CardHeader>
        <div className="min-h-[160px] whitespace-pre-line text-sm text-slate-700">
          {isLoading && <p>Crunching numbers…</p>}
          {aiResponse ? <p>{aiResponse}</p> : <p>Complete the questionnaire to unlock tailored guidance.</p>}
        </div>
      </Card>
    </div>
  );
};
