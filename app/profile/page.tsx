import { Cloud, Database, LogOut, Mail, ShieldCheck, UserRound, Wifi } from "lucide-react";
import { MobileShell } from "@/components/layout/MobileShell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const rows = [
  { icon: Mail, label: "Email login", value: "Ready" },
  { icon: ShieldCheck, label: "Google login", value: "Next" },
  { icon: Database, label: "Offline notes", value: "Local" },
  { icon: Wifi, label: "Sync", value: "Queued" },
  { icon: Cloud, label: "Storage", value: "PostgreSQL" },
];

export default function ProfilePage() {
  return (
    <MobileShell title="Profile" action={<ThemeToggle />}>
      <section className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))]">
            <UserRound size={30} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Personal Workspace</h2>
            <p className="text-sm text-[rgb(var(--muted))]">neuronote@example.com</p>
          </div>
        </div>
      </section>

      <section className="mt-4 overflow-hidden rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] shadow-sm">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="flex min-h-14 items-center justify-between border-b border-[rgb(var(--border))] px-4 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-[rgb(var(--primary))]" />
                <span className="font-semibold">{row.label}</span>
              </div>
              <span className="text-sm font-bold text-[rgb(var(--muted))]">{row.value}</span>
            </div>
          );
        })}
      </section>

      <button className="touch-target mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] font-bold text-coral shadow-sm">
        <LogOut size={19} />
        Logout
      </button>
    </MobileShell>
  );
}
