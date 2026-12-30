"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Factory,
    LayoutDashboard,
    Package,
    Settings,
    ShoppingCart,
    Users,
    X,
} from "lucide-react";
import { dashboardNavigation, type NavItem } from "@/app/config/navigation";

const iconMap: Record<NavItem["icon"], React.ComponentType<{ className?: string }>> = {
    dashboard: LayoutDashboard,
    orders: ShoppingCart,
    inventory: Package,
    production: Factory,
    buyers: Users,
    settings: Settings,
};

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {/* Dark overlay on mobile when sidebar is open */}
            {open && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Brand */}
                <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
                    <Link href="/" className="flex items-center gap-2.5" onClick={onClose}>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                            W
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-white">WarpTex ERP</p>
                            <p className="text-[11px] text-slate-400">Admin Console</p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Menu groups */}
                <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                    {dashboardNavigation.map((group) => (
                        <div key={group.title}>
                            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {group.title}
                            </p>
                            <ul className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = iconMap[item.icon];
                                    const isActive =
                                        item.href === "/"
                                            ? pathname === "/"
                                            : pathname.startsWith(item.href);

                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={onClose}
                                                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                                        ? "bg-sidebar-active text-white"
                                                        : "text-sidebar-foreground hover:bg-slate-800/70 hover:text-white"
                                                    }`}
                                            >
                                                <span className="flex items-center gap-3">
                                                    <Icon
                                                        className={`h-4 w-4 ${isActive ? "text-blue-400" : "text-slate-400"
                                                            }`}
                                                    />
                                                    {item.label}
                                                </span>

                                                {item.badge && (
                                                    <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-blue-300">
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}