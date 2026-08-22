// "use server";

// import { revalidatePath } from "next/cache";
// import { createAdminClient } from "@/lib/supabase/server";
// import { getCurrentUser } from "@/lib/admin/auth";

// type OrderStatus =
//   | "requested"
//   | "confirmed"
//   | "ready"
//   | "completed"
//   | "cancelled";

// /* =========================================================
//    GET ADMIN BUSINESS
// ========================================================= */

// async function getAdminBusinessId() {
//   const user = await getCurrentUser();

//   if (!user) {
//     throw new Error("You must be logged in.");
//   }

//   const adminClient = createAdminClient();

//   const { data, error } = await adminClient
//     .from("business_admins")
//     .select("business_id")
//     .eq("user_id", user.id)
//     .maybeSingle();

//   if (error) {
//     throw new Error(error.message);
//   }

//   if (!data?.business_id) {
//     throw new Error("Admin business could not be determined.");
//   }

//   return {
//     adminClient,
//     businessId: data.business_id as string,
//   };
// }

// /* =========================================================
//    MARK ORDER PAID
// ========================================================= */

// export async function markOrderPaid(orderId: string) {
//   const { adminClient, businessId } =
//     await getAdminBusinessId();

//   /*
//    * First retrieve the order.
//    *
//    * We only allow stock deduction if payment_status is
//    * currently pending.
//    */
//   const { data: order, error: orderError } =
//     await adminClient
//       .from("orders")
//       .select(`
//         id,
//         payment_status,
//         order_status,
//         order_items (
//           id,
//           product_id,
//           quantity
//         )
//       `)
//       .eq("id", orderId)
//       .eq("business_id", businessId)
//       .maybeSingle();

//   if (orderError) {
//     return {
//       success: false,
//       error: orderError.message,
//     };
//   }

//   if (!order) {
//     return {
//       success: false,
//       error: "Order not found.",
//     };
//   }

//   if (order.order_status === "cancelled") {
//     return {
//       success: false,
//       error: "A cancelled order cannot be marked as paid.",
//     };
//   }

//   /*
//    * IMPORTANT:
//    *
//    * If already paid, stop here.
//    *
//    * This prevents the normal UI flow from deducting stock
//    * twice.
//    */
//   if (order.payment_status === "paid") {
//     return {
//       success: false,
//       error: "This order has already been marked as paid.",
//     };
//   }

//   const items = order.order_items ?? [];

//   /*
//    * Validate every product before changing anything.
//    */
//   for (const item of items) {
//     if (!item.product_id) {
//       continue;
//     }

//     const { data: product, error: productError } =
//       await adminClient
//         .from("products")
//         .select("id, name, stock_quantity")
//         .eq("id", item.product_id)
//         .eq("business_id", businessId)
//         .maybeSingle();

//     if (productError) {
//       return {
//         success: false,
//         error: productError.message,
//       };
//     }

//     if (!product) {
//       return {
//         success: false,
//         error: "One of the ordered products could not be found.",
//       };
//     }

//     const currentStock = Number(
//       product.stock_quantity ?? 0
//     );

//     const orderedQuantity = Number(
//       item.quantity ?? 0
//     );

//     if (currentStock < orderedQuantity) {
//       return {
//         success: false,
//         error: `${product.name} only has ${currentStock} left in stock.`,
//       };
//     }
//   }

//   /*
//    * Deduct stock.
//    */
//   for (const item of items) {
//     if (!item.product_id) {
//       continue;
//     }

//     const { data: product, error: productError } =
//       await adminClient
//         .from("products")
//         .select("stock_quantity")
//         .eq("id", item.product_id)
//         .eq("business_id", businessId)
//         .maybeSingle();

//     if (productError || !product) {
//       return {
//         success: false,
//         error:
//           productError?.message ??
//           "Product could not be loaded.",
//       };
//     }

//     const currentStock = Number(
//       product.stock_quantity ?? 0
//     );

//     const orderedQuantity = Number(
//       item.quantity ?? 0
//     );

//     const newStock =
//       currentStock - orderedQuantity;

//     const { error: stockError } =
//       await adminClient
//         .from("products")
//         .update({
//           stock_quantity: newStock,
//         })
//         .eq("id", item.product_id)
//         .eq("business_id", businessId);

//     if (stockError) {
//       return {
//         success: false,
//         error: stockError.message,
//       };
//     }
//   }

//   /*
//    * Finally mark the order paid.
//    */
//   const { error: paymentError } =
//     await adminClient
//       .from("orders")
//       .update({
//         payment_status: "paid",
//         paid_at: new Date().toISOString(),
//       })
//       .eq("id", orderId)
//       .eq("business_id", businessId)
//       .eq("payment_status", "pending");

//   if (paymentError) {
//     return {
//       success: false,
//       error: paymentError.message,
//     };
//   }

//   revalidatePath("/admin");
//   revalidatePath("/admin/orders");
//   revalidatePath(`/admin/orders/${orderId}`);
//   revalidatePath("/admin/products");

//   return {
//     success: true,
//   };
// }

// /* =========================================================
//    UPDATE ORDER STATUS
// ========================================================= */

// export async function updateOrderStatus(
//   orderId: string,
//   status: OrderStatus
// ) {
//   const { adminClient, businessId } =
//     await getAdminBusinessId();

//   const allowedStatuses: OrderStatus[] = [
//     "requested",
//     "confirmed",
//     "ready",
//     "completed",
//     "cancelled",
//   ];

//   if (!allowedStatuses.includes(status)) {
//     return {
//       success: false,
//       error: "Invalid order status.",
//     };
//   }

//   const { data: order, error: orderError } =
//     await adminClient
//       .from("orders")
//       .select("id, order_status")
//       .eq("id", orderId)
//       .eq("business_id", businessId)
//       .maybeSingle();

//   if (orderError) {
//     return {
//       success: false,
//       error: orderError.message,
//     };
//   }

//   if (!order) {
//     return {
//       success: false,
//       error: "Order not found.",
//     };
//   }

//   const { error } = await adminClient
//     .from("orders")
//     .update({
//       order_status: status,
//     })
//     .eq("id", orderId)
//     .eq("business_id", businessId);

//   if (error) {
//     return {
//       success: false,
//       error: error.message,
//     };
//   }

//   revalidatePath("/admin");
//   revalidatePath("/admin/orders");
//   revalidatePath(`/admin/orders/${orderId}`);

//   return {
//     success: true,
//   };
// }



"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

type OrderStatus =
  | "requested"
  | "confirmed"
  | "preparing"
  | "ready_for_pickup"
  | "out_for_delivery"
  | "completed"
  | "cancelled";

/* =========================================================
   GET ADMIN BUSINESS
========================================================= */

async function getAdminBusinessId() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("You must be logged in.");
  }

  const adminClient = createAdminClient();

  const { data, error } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.business_id) {
    throw new Error(
      "Admin business could not be determined."
    );
  }

  return {
    adminClient,
    businessId: data.business_id as string,
  };
}

/* =========================================================
   MARK ORDER PAID
========================================================= */

export async function markOrderPaid(
  orderId: string
) {
  const { adminClient, businessId } =
    await getAdminBusinessId();

  const { data: order, error: orderError } =
    await adminClient
      .from("orders")
      .select(`
        id,
        payment_status,
        order_status,
        order_items (
          id,
          product_id,
          quantity
        )
      `)
      .eq("id", orderId)
      .eq("business_id", businessId)
      .maybeSingle();

  if (orderError) {
    return {
      success: false,
      error: orderError.message,
    };
  }

  if (!order) {
    return {
      success: false,
      error: "Order not found.",
    };
  }

  if (order.order_status === "cancelled") {
    return {
      success: false,
      error:
        "A cancelled order cannot be marked as paid.",
    };
  }

  /*
   * Prevent stock deduction twice.
   */
  if (order.payment_status === "paid") {
    return {
      success: false,
      error:
        "This order has already been marked as paid.",
    };
  }

  const items = order.order_items ?? [];

  /* =====================================================
     CHECK STOCK FIRST
  ===================================================== */

  for (const item of items) {
    if (!item.product_id) continue;

    const {
      data: product,
      error: productError,
    } = await adminClient
      .from("products")
      .select(
        "id, name, stock_quantity"
      )
      .eq("id", item.product_id)
      .eq("business_id", businessId)
      .maybeSingle();

    if (productError) {
      return {
        success: false,
        error: productError.message,
      };
    }

    if (!product) {
      return {
        success: false,
        error:
          "One of the ordered products could not be found.",
      };
    }

    const currentStock = Number(
      product.stock_quantity ?? 0
    );

    const orderedQuantity = Number(
      item.quantity ?? 0
    );

    if (
      currentStock <
      orderedQuantity
    ) {
      return {
        success: false,
        error: `${product.name} only has ${currentStock} left in stock.`,
      };
    }
  }

  /* =====================================================
     DEDUCT STOCK
  ===================================================== */

  for (const item of items) {
    if (!item.product_id) continue;

    const {
      data: product,
      error: productError,
    } = await adminClient
      .from("products")
      .select("stock_quantity")
      .eq("id", item.product_id)
      .eq("business_id", businessId)
      .maybeSingle();

    if (
      productError ||
      !product
    ) {
      return {
        success: false,
        error:
          productError?.message ??
          "Product could not be loaded.",
      };
    }

    const currentStock = Number(
      product.stock_quantity ?? 0
    );

    const orderedQuantity = Number(
      item.quantity ?? 0
    );

    const newStock =
      currentStock -
      orderedQuantity;

    const { error: stockError } =
      await adminClient
        .from("products")
        .update({
          stock_quantity:
            newStock,
        })
        .eq("id", item.product_id)
        .eq(
          "business_id",
          businessId
        );

    if (stockError) {
      return {
        success: false,
        error: stockError.message,
      };
    }
  }

  /* =====================================================
     MARK PAYMENT AS PAID
  ===================================================== */

  const { error: paymentError } =
    await adminClient
      .from("orders")
      .update({
        payment_status: "paid",
        paid_at:
          new Date().toISOString(),
      })
      .eq("id", orderId)
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "payment_status",
        "pending"
      );

  if (paymentError) {
    return {
      success: false,
      error: paymentError.message,
    };
  }

  revalidatePath("/admin");
  revalidatePath(
    "/admin/orders"
  );
  revalidatePath(
    `/admin/orders/${orderId}`
  );
  revalidatePath(
    "/admin/products"
  );

  return {
    success: true,
  };
}

/* =========================================================
   UPDATE ORDER STATUS
========================================================= */

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
) {
  const {
    adminClient,
    businessId,
  } =
    await getAdminBusinessId();

  const allowedStatuses: OrderStatus[] =
    [
      "requested",
      "confirmed",
      "preparing",
      "ready_for_pickup",
      "out_for_delivery",
      "completed",
      "cancelled",
    ];

  if (
    !allowedStatuses.includes(
      status
    )
  ) {
    return {
      success: false,
      error:
        "Invalid order status.",
    };
  }

  const {
    data: order,
    error: orderError,
  } = await adminClient
    .from("orders")
    .select(
      "id, order_status"
    )
    .eq("id", orderId)
    .eq(
      "business_id",
      businessId
    )
    .maybeSingle();

  if (orderError) {
    return {
      success: false,
      error: orderError.message,
    };
  }

  if (!order) {
    return {
      success: false,
      error: "Order not found.",
    };
  }

  const { error } =
    await adminClient
      .from("orders")
      .update({
        order_status: status,
      })
      .eq("id", orderId)
      .eq(
        "business_id",
        businessId
      );

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  revalidatePath("/admin");
  revalidatePath(
    "/admin/orders"
  );
  revalidatePath(
    `/admin/orders/${orderId}`
  );

  return {
    success: true,
  };
}