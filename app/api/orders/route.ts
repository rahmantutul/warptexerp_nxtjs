import { NextResponse } from "next/server";
import { mockOrders, type Order } from "@/app/data/orders";

// GET /api/orders  (like OrderController@index)
export async function GET() {
    return NextResponse.json({
        data: mockOrders,
        total: mockOrders.length,
    });
}

// POST /api/orders  (like OrderController@store)
export async function POST(request: Request) {
    const body = await request.json();

    if (!body.buyer || !body.fabric || !body.quantity || !body.amount) {
        return NextResponse.json(
            { error: "buyer, fabric, quantity, and amount are required" },
            { status: 400 },
        );
    }

    const newOrder: Order = {
        id: `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        buyer: body.buyer,
        fabric: body.fabric,
        quantity: body.quantity,
        amount: body.amount,
        status: body.status ?? "Pending Yarn",
        dueDate: body.dueDate ?? "Feb 01, 2027",
    };

    // Stored in server memory for now (later this will be a DB INSERT)
    mockOrders.unshift(newOrder);

    return NextResponse.json(
        { message: "Order created", data: newOrder },
        { status: 201 },
    );
}