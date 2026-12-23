import { NextResponse } from "next/server";
import { desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { DELIVERY_FEE_UZS } from "@/lib/format";

interface OrderItemInput {
  productSlug: string;
  productName: string;
  sizeLabel: string;
  addons?: string[];
  quantity: number;
  unitPriceUzs: number;
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Buyurtmalarni koʻrish uchun tizimga kiring." },
        { status: 401 }
      );
    }

    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, user.id))
      .orderBy(desc(orders.id))
      .limit(20);

    const orderIds = userOrders.map((o) => o.id);
    const items =
      orderIds.length > 0
        ? await db
            .select()
            .from(orderItems)
            .where(inArray(orderItems.orderId, orderIds))
        : [];

    const enriched = userOrders.map((o) => ({
      ...o,
      items: items.filter((item) => item.orderId === o.id),
    }));

    return NextResponse.json({ orders: enriched });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json(
      { error: "Buyurtmalarni olishda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Buyurtma berish uchun avval tizimga kiring." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const customerName = String(body.customerName || user.name).trim();
    const customerPhone = String(body.customerPhone || user.phone).trim();
    const fulfillmentMode = body.fulfillmentMode === "delivery" ? "delivery" : "pickup";
    const branchName = String(body.branchName || "Markaziy Kafe (Namuna)").trim();
    const deliveryAddress = String(body.deliveryAddress || "").trim();
    const paymentMethod = ["payme", "click", "card", "cash"].includes(body.paymentMethod)
      ? body.paymentMethod
      : "payme";
    const items: OrderItemInput[] = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Ism va telefon raqami majburiy." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Savat boʻsh boʻlishi mumkin emas." },
        { status: 400 }
      );
    }

    if (fulfillmentMode === "delivery" && !deliveryAddress) {
      return NextResponse.json(
        { error: "Yetkazib berish manzilini kiriting." },
        { status: 400 }
      );
    }

    const subtotalUzs = items.reduce(
      (sum, item) => sum + Number(item.unitPriceUzs) * Number(item.quantity),
      0
    );
    const deliveryFeeUzs = fulfillmentMode === "delivery" ? DELIVERY_FEE_UZS : 0;
    const totalUzs = subtotalUzs + deliveryFeeUzs;
    const orderCode = `CC-${Math.floor(400 + Math.random() * 599)}`;

    const [createdOrder] = await db
      .insert(orders)
      .values({
        userId: user.id,
        orderCode,
        customerName,
        customerPhone,
        fulfillmentMode,
        branchName,
        deliveryAddress,
        paymentMethod,
        subtotalUzs,
        deliveryFeeUzs,
        totalUzs,
        status: "received",
        createdAt: new Date().toISOString(),
      })
      .returning();

    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity));
      const unit = Math.max(0, Number(item.unitPriceUzs));
      await db.insert(orderItems).values({
        orderId: createdOrder.id,
        productSlug: String(item.productSlug || "custom"),
        productName: String(item.productName),
        sizeLabel: String(item.sizeLabel || "Oʻrta"),
        addonsText: Array.isArray(item.addons) ? item.addons.join(", ") : "",
        quantity: qty,
        unitPriceUzs: unit,
        lineTotalUzs: unit * qty,
      });
    }

    return NextResponse.json(
      {
        orderCode: createdOrder.orderCode,
        totalUzs: createdOrder.totalUzs,
        estimatedTime: fulfillmentMode === "delivery" ? "30–40 daqiqa" : "10–15 daqiqa",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "Buyurtmani saqlashda xatolik yuz berdi." },
      { status: 500 }
    );
  }
}
