'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useUserStore } from '@/hooks/use-user-store';

const schema = z.object({
  name: z.string().min(2),
  riskBand: z.enum(['Conservative', 'Balanced', 'Aggressive']),
  income: z.coerce.number().min(0),
  expenses: z.coerce.number().min(0),
  holdingsCsv: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function SettingsPage() {
  const user = useUserStore();
  const [message, setMessage] = useState('');
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user.name,
      riskBand: (user.riskBand as FormValues['riskBand']) ?? 'Balanced',
      income: 1800000,
      expenses: 900000,
      holdingsCsv: ''
    }
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.id,
        name: values.name,
        riskBand: values.riskBand,
        income: values.income,
        expenses: values.expenses
      })
    });
    user.setUser({ name: values.name, riskBand: values.riskBand });
    setMessage('Profile updated successfully.');
  });

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Refresh your preferences and upload holdings for richer insights.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...form.register('name')} />
              </div>
              <div>
                <Label htmlFor="riskBand">Risk Band</Label>
                <select
                  id="riskBand"
                  {...form.register('riskBand')}
                  className="h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm"
                >
                  <option value="Conservative">Conservative</option>
                  <option value="Balanced">Balanced</option>
                  <option value="Aggressive">Aggressive</option>
                </select>
              </div>
              <div>
                <Label htmlFor="income">Annual Income</Label>
                <Input id="income" type="number" {...form.register('income')} />
              </div>
              <div>
                <Label htmlFor="expenses">Annual Expenses</Label>
                <Input id="expenses" type="number" {...form.register('expenses')} />
              </div>
            </div>
            <div>
              <Label htmlFor="holdingsCsv">Holdings CSV (optional)</Label>
              <Textarea id="holdingsCsv" rows={4} placeholder="Paste holdings in CSV format" {...form.register('holdingsCsv')} />
            </div>
            <Button type="submit">Save changes</Button>
            {message && <p className="text-sm text-emerald-400">{message}</p>}
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Privacy & Data Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-300">
          <p>• Export your profile anytime via JSON API endpoints.</p>
          <p>• Delete account by emailing support@easywealth.ai (automated flow in roadmap).</p>
          <p>• Data stored in encrypted PostgreSQL/SQLite via Prisma ORM.</p>
        </CardContent>
      </Card>
    </div>
  );
}
