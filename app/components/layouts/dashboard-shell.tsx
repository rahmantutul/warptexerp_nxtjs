"use client";

import { useState } from "react";
import { Header } from "@/app/components/layouts/header";
import { Sidebar } from "@/app/components/layouts/sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 p-4 sm:p-6">{children}</main>
            </div>
        </div>
    );
}