"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Order, OrderStatus } from "@/app/data/orders";

const statusStyles: Record<OrderStatus, string> = {
    "In Production": "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    "QC Passed": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    "Pending Yarn": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    Dispatched: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
};

const statuses: Array<"All" | OrderStatus> = [
    "All",
    "In Production",
    "QC Passed",
    "Pending Yarn",
    "Dispatched",
];

export function OrdersTable({ orders }: { orders: Order[] }) {
    const [search, setSearch] = useState("");
    const [selectedStatus, setSelectedStatus] = useState<"All" | OrderStatus>("All");

    const filtered = orders.filter((order) => {
        const matchesStatus =
            selectedStatus === "All" || order.status === selectedStatus;
        const matchesSearch =
            order.id.toLowerCase().includes(search.toLowerCase()) ||
            order.buyer.toLowerCase().includes(search.toLowerCase()) ||
            order.fabric.toLowerCase().includes(search.toLowerCase());

        return matchesStatus && matchesSearch;
    });

    return (
        <div className="rounded-xl border border-border bg-surface shadow-xs">
            {/* Toolbar: search + status filter */}
            <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Filter by PO, buyer, or fabric..."
                        className="h-9 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none sm:w-72"
                    />
                </div>

                <div className="flex flex-wrap gap-1.5">
                    {statuses.map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => setSelectedStatus(status)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${selectedStatus === status
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-surface-hover text-muted hover:text-foreground"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-border bg-background/60 text-xs font-semibold uppercase tracking-wider text-muted">
                            <th className="px-5 py-3">Order ID</th>
                            <th className="px-5 py-3">Buyer</th>
                            <th className="px-5 py-3">Fabric</th>
                            <th className="px-5 py-3">Quantity</th>
                            <th className="px-5 py-3">Amount</th>
                            <th className="px-5 py-3">Status</th>
                            <th className="px-5 py-3 text-right">Due Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-5 py-8 text-center text-muted">
                                    No orders match your filter.
                                </td>
                            </tr>
                        ) : (
                            filtered.map((order) => (
                                <tr
                                    key={order.id}
                                    className="transition-colors hover:bg-surface-hover/60"
                                >
                                    <td className="px-5 py-3.5 font-mono text-xs font-semibold">
                                        <Link
                                            href={`/orders/${order.id}`}
                                            className="text-primary hover:underline"
                                        >
                                            {order.id}
                                        </Link>
                                    </td>
                                    <td className="px-5 py-3.5 font-medium text-foreground">
                                        {order.buyer}
                                    </td>
                                    <td className="px-5 py-3.5 text-muted">{order.fabric}</td>
                                    <td className="px-5 py-3.5 text-foreground">
                                        {order.quantity}
                                    </td>
                                    <td className="px-5 py-3.5 font-medium text-foreground">
                                        {order.amount}
                                    </td>
                                    <td className="px-5 py-3.5">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[order.status]}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3.5 text-right text-muted">
                                        {order.dueDate}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}