export type OrderStatus =
    | "In Production"
    | "QC Passed"
    | "Pending Yarn"
    | "Dispatched";

export interface Order {
    id: string;
    buyer: string;
    fabric: string;
    quantity: string;
    status: OrderStatus;
    dueDate: string;
    amount: string;
}

export const mockOrders: Order[] = [
    {
        id: "PO-2026-0412",
        buyer: "Nordic Loom Co.",
        fabric: "100% Cotton Twill · 240 GSM",
        quantity: "12,500 yds",
        status: "In Production",
        dueDate: "Jan 14, 2027",
        amount: "$42,500",
    },
    {
        id: "PO-2026-0411",
        buyer: "Atelier Verde",
        fabric: "Organic Linen Blend · 180 GSM",
        quantity: "8,200 yds",
        status: "QC Passed",
        dueDate: "Jan 10, 2027",
        amount: "$31,900",
    },
    {
        id: "PO-2026-0410",
        buyer: "Pacific Apparel",
        fabric: "Indigo Selvedge Denim · 14 oz",
        quantity: "18,000 yds",
        status: "Pending Yarn",
        dueDate: "Jan 22, 2027",
        amount: "$75,600",
    },
    {
        id: "PO-2026-0409",
        buyer: "Harbor Textiles",
        fabric: "Combed Cotton Poplin · 130 GSM",
        quantity: "6,400 yds",
        status: "Dispatched",
        dueDate: "Jan 05, 2027",
        amount: "$19,800",
    },
];