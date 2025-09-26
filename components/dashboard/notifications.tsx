const notifications = [
  {
    id: "rebalance",
    title: "Rebalance due",
    description: "Equity India allocation is 6% above target. Consider rebalancing this week.",
  },
  {
    id: "tax",
    title: "Tax-loss harvesting",
    description: "You have ₹42,000 in unrealized losses on international funds eligible for harvesting.",
  },
  {
    id: "ipo",
    title: "IPO watch",
    description: "Next week: Nimbus Tech IPO. AI tools flag it as high-demand.",
  },
];

export const NotificationsPanel = () => (
  <aside className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <h2 className="text-lg font-semibold text-slate-900">Alerts</h2>
    <div className="space-y-3 text-sm text-slate-600">
      {notifications.map((notification) => (
        <div key={notification.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
          <p className="font-medium text-slate-800">{notification.title}</p>
          <p className="text-xs text-slate-600">{notification.description}</p>
        </div>
      ))}
    </div>
  </aside>
);
