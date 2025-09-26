import { Button } from "../../components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { prisma } from "../../lib/prisma";

export const metadata = {
  title: "Settings | EasyWealth AI",
};

export default async function SettingsPage() {
  const user = await prisma.user.findFirst({ include: { profile: true } });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-600">Manage your profile, privacy and data exports.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Update your personal details and preferences.</CardDescription>
            </div>
          </CardHeader>
          <div className="space-y-3 text-sm text-slate-600">
            <p>Name: {user?.name ?? "Demo User"}</p>
            <p>Email: {user?.email ?? "demo@easywealth.ai"}</p>
            <p>Risk band: {user?.profile?.riskBand ?? "Balanced"}</p>
            <Button variant="outline">Edit profile</Button>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Data controls</CardTitle>
              <CardDescription>Export holdings and manage AI personalisation.</CardDescription>
            </div>
          </CardHeader>
          <div className="space-y-3 text-sm text-slate-600">
            <Button variant="outline">Import CSV holdings</Button>
            <Button variant="outline">Export recommendations</Button>
            <Button variant="outline" className="text-rose-600">
              Delete account
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
