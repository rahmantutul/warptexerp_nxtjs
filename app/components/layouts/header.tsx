"use client";
import { ThemeToggle } from "@/app/components/layouts/theme-toggle";
import { Bell, Menu, Search } from "lucide-react";

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="rounded-lg border border-border p-2 text-muted hover:bg-surface-hover hover:text-foreground lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu className="h-5 w-5" />
                </button>

                <div className="relative hidden sm:block">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                        type="search"
                        placeholder="Search orders, lots, buyers..."
                        className="h-9 w-64 rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none md:w-80"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    className="relative rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-foreground"
                    aria-label="Notifications"
                >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
                </button>

                <div className="h-6 w-px bg-border" />

                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                        AD
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm leading-none font-medium text-foreground">
                            Admin User
                        </p>
                        <p className="mt-1 text-xs leading-none text-muted">
                            Production Manager
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        type="button"
                        className="relative rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-foreground"
                        aria-label="Notifications"
                    ></button>
                </div>
            </div>
            
        </header>
    );
}