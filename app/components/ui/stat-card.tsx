interface StatCardProps {
    title: string;
    value: string;
    change: string;
    trend?: "up" | "down" | "neutral";
    icon: React.ReactNode;
}

export function StatCard({
    title,
    value,
    change,
    trend = "neutral",
    icon,
}: StatCardProps) {
    const trendColor =
        trend === "up"
            ? "text-emerald-600 dark:text-emerald-400"
            : trend === "down"
                ? "text-rose-600 dark:text-rose-400"
                : "text-muted";

    return (
        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted">{title}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-hover text-foreground">
                    {icon}
                </div>
            </div>

            <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">
                {value}
            </p>

            <p className={`mt-1 text-xs font-medium ${trendColor}`}>{change}</p>
        </div>
    );
}