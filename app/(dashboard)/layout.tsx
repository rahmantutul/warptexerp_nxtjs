import { DashboardShell } from "@/app/components/layouts/dashboard-shell";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <DashboardShell>{children}</DashboardShell>;
}