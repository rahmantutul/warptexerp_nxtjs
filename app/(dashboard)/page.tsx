import type { Metadata } from "next";
import { Activity, DollarSign, Package, ShoppingCart } from "lucide-react";
import { StatCard } from "@/app/components/ui/stat-card";

export const metadata: Metadata = {
    title: "Dashboard | WarpTex ERP",
};

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Dashboard
                </h1>
                <p className="text-sm text-muted">
                    Overview of production, yarn inventory, and active buyer orders.
                </p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Active Orders"
                    value="48"
                    change="+6 this week"
                    trend="up"
                    icon={<ShoppingCart className="h-4 w-4" />}
                />
                <StatCard
                    title="Monthly Output"
                    value="142,800 yds"
                    change="+11.4% vs last month"
                    trend="up"
                    icon={<Activity className="h-4 w-4" />}
                />
                <StatCard
                    title="Yarn Stock"
                    value="38.4 tons"
                    change="3 lots below reorder level"
                    trend="down"
                    icon={<Package className="h-4 w-4" />}
                />
                <StatCard
                    title="Monthly Revenue"
                    value="$284,500"
                    change="+8.2% vs target"
                    trend="up"
                    icon={<DollarSign className="h-4 w-4" />}
                />
            </div>
        </div>
    );
}