import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, DollarSign, Layers, User } from "lucide-react";
import { mockOrders } from "@/app/data/orders";

export default async function OrderDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const order = mockOrders.find((item) => item.id === id);

    // Just like Laravel's Order::findOrFail($id) / abort(404)
    if (!order) {
        notFound();
    }

    return (
        <div className="space-y-6">
            {/* Back link */}
            <Link
                href="/orders"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Orders
            </Link>

            {/* Header */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-mono text-xs font-semibold text-primary">
                        {order.id}
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        {order.buyer}
                    </h1>
                </div>

                <span className="inline-flex w-fit rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    {order.status}
                </span>
            </div>

            {/* Order info card */}
            <div className="grid gap-4 rounded-xl border border-border bg-surface p-6 shadow-xs sm:grid-cols-2">
                <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-4 w-4 text-muted" />
                    <div>
                        <p className="text-xs text-muted">Buyer</p>
                        <p className="text-sm font-medium text-foreground">{order.buyer}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-4 w-4 text-muted" />
                    <div>
                        <p className="text-xs text-muted">Fabric Spec</p>
                        <p className="text-sm font-medium text-foreground">{order.fabric}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <DollarSign className="mt-0.5 h-4 w-4 text-muted" />
                    <div>
                        <p className="text-xs text-muted">Quantity & Value</p>
                        <p className="text-sm font-medium text-foreground">
                            {order.quantity} · {order.amount}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 text-muted" />
                    <div>
                        <p className="text-xs text-muted">Due Date</p>
                        <p className="text-sm font-medium text-foreground">{order.dueDate}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}