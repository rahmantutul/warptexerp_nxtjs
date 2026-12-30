import type { Metadata } from "next";
import { CheckCircle2, Clock, Factory, ShoppingCart } from "lucide-react";
import { StatCard } from "@/app/components/ui/stat-card";
import { OrdersTable } from "@/app/components/orders/orders-table";
import { mockOrders } from "@/app/data/orders";

export const metadata: Metadata = {
    title: "Orders | WarpTex ERP",
};

export default function OrdersPage() {
    const total = mockOrders.length;
    const inProduction = mockOrders.filter((o) => o.status === "In Production").length;
    const qcPassed = mockOrders.filter((o) => o.status === "QC Passed").length;
    const pendingYarn = mockOrders.filter((o) => o.status === "Pending Yarn").length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Orders
                </h1>
                <p className="text-sm text-muted">
                    Manage buyer purchase orders, loom schedules, and dispatch status.
                </p>
            </div>

            {/* Reused StatCards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Orders"
                    value={String(total)}
                    change="All active POs"
                    icon={<ShoppingCart className="h-4 w-4" />}
                />
                <StatCard
                    title="In Production"
                    value={String(inProduction)}
                    change="Running on looms"
                    trend="up"
                    icon={<Factory className="h-4 w-4" />}
                />
                <StatCard
                    title="QC Passed"
                    value={String(qcPassed)}
                    change="Ready for dispatch"
                    trend="up"
                    icon={<CheckCircle2 className="h-4 w-4" />}
                />
                <StatCard
                    title="Pending Yarn"
                    value={String(pendingYarn)}
                    change="Awaiting raw material"
                    trend="down"
                    icon={<Clock className="h-4 w-4" />}
                />
            </div>

            {/* Interactive Searchable Table */}
            <OrdersTable orders={mockOrders} />
        </div>
    );
}