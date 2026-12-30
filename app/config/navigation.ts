export interface NavItem {
  label: string;
  href: string;
  icon: "dashboard" | "orders" | "inventory" | "production" | "buyers" | "settings";
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const dashboardNavigation: NavGroup[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", href: "/", icon: "dashboard" }],
  },
  {
    title: "Operations",
    items: [
      { label: "Orders", href: "/orders", icon: "orders", badge: "12" },
      { label: "Inventory", href: "/inventory", icon: "inventory" },
      { label: "Production", href: "/production", icon: "production" },
      { label: "Buyers", href: "/buyers", icon: "buyers" },
    ],
  },
  {
    title: "System",
    items: [{ label: "Settings", href: "/settings", icon: "settings" }],
  },
];