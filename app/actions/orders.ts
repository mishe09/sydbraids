// // "use server";

// // import { createClient } from "@/lib/supabase/server";
// // import type { CreateOrderInput } from "@/types/database";

// // export async function createOrder(input: CreateOrderInput) {
// //   const supabase = createClient();

// //   const { data: order, error: orderError } = await supabase
// //     .from("orders")
// //     .insert({
// //       business_id: input.business_id,
// //       customer_name: input.customer_name,
// //       whatsapp_number: input.whatsapp_number,
// //       fulfillment_type: input.fulfillment_type,
// //       delivery_address: input.delivery_address ?? null,
// //       delivery_area: input.delivery_area ?? null,
// //       delivery_note: input.delivery_note ?? null,
// //       total_amount: input.total_amount,
// //       wants_braiding: input.wants_braiding,
// //       requested_service_id: input.requested_service_id ?? null,
// //       preferred_appointment_date: input.preferred_appointment_date ?? null,
// //       notes: input.notes ?? null,
// //       order_status: "requested",
// //       payment_status: "pending",
// //     })
// //     .select()
// //     .single();

// //   if (orderError || !order) {
// //     console.error("createOrder: failed to insert order", orderError);
// //     return { success: false as const, error: orderError?.message ?? "Could not save order" };
// //   }

// //   const itemsPayload = input.items.map((item) => ({
// //     order_id: order.id,
// //     product_id: item.product_id,
// //     product_name_snapshot: item.product_name_snapshot,
// //     unit_price: item.unit_price,
// //     quantity: item.quantity,
// //     line_total: item.line_total,
// //   }));

// //   const { error: itemsError } = await supabase.from("order_items").insert(itemsPayload);

// //   if (itemsError) {
// //     console.error("createOrder: failed to insert order_items", itemsError);
// //     return { success: false as const, error: itemsError.message };
// //   }

// //   return { success: true as const, orderId: order.id as string };
// // }


// "use server";

// import { createClient } from "@/lib/supabase/server";
// import type { CreateOrderInput } from "@/types/database";

// export async function createOrder(input: CreateOrderInput) {
//   const supabase = createClient();

//   // Generate the order ID ourselves.
//   // This means we do not need to SELECT the order after inserting it.
//   const orderId = crypto.randomUUID();

//   // -----------------------------------
//   // 1. CREATE THE ORDER
//   // -----------------------------------

//   const { error: orderError } = await supabase
//     .from("orders")
//     .insert({
//       id: orderId,

//       business_id: input.business_id,

//       customer_name: input.customer_name,

//       whatsapp_number: input.whatsapp_number,

//       fulfillment_type: input.fulfillment_type,

//       delivery_address:
//         input.delivery_address ?? null,

//       delivery_area:
//         input.delivery_area ?? null,

//       delivery_note:
//         input.delivery_note ?? null,

//       total_amount: input.total_amount,

//       // Shop purchase only.
//       // Braiding is handled separately through the booking system.
//       wants_braiding: false,

//       requested_service_id: null,

//       preferred_appointment_date: null,

//       notes: input.notes ?? null,

//       order_status: "requested",

//       payment_status: "pending",
//     });

//   if (orderError) {
//     console.error(
//       "createOrder: failed to insert order",
//       orderError
//     );

//     return {
//       success: false as const,
//       error:
//         orderError.message ??
//         "Could not save order"
//     };
//   }

//   // -----------------------------------
//   // 2. CREATE ORDER ITEMS
//   // -----------------------------------

//   const itemsPayload = input.items.map(
//     (item) => ({
//       order_id: orderId,

//       product_id: item.product_id,

//       product_name_snapshot:
//         item.product_name_snapshot,

//       unit_price: item.unit_price,

//       quantity: item.quantity,

//       line_total: item.line_total
//     })
//   );

//   const { error: itemsError } =
//     await supabase
//       .from("order_items")
//       .insert(itemsPayload);

//   if (itemsError) {
//     console.error(
//       "createOrder: failed to insert order_items",
//       itemsError
//     );

//     return {
//       success: false as const,
//       error: itemsError.message
//     };
//   }

//   // -----------------------------------
//   // 3. SUCCESS
//   // -----------------------------------

//   return {
//     success: true as const,
//     orderId
//   };
// }




"use server";

import { createClient } from "@/lib/supabase/server";
import type { CreateOrderInput } from "@/types/database";

export async function createOrder(input: CreateOrderInput) {
  const supabase = createClient();

  /* =====================================================
     1. BASIC VALIDATION
  ===================================================== */

  if (!input.business_id) {
    return {
      success: false as const,
      error: "Business could not be determined.",
    };
  }

  if (!input.customer_name?.trim()) {
    return {
      success: false as const,
      error: "Customer name is required.",
    };
  }

  if (!input.whatsapp_number?.trim()) {
    return {
      success: false as const,
      error: "WhatsApp number is required.",
    };
  }

  if (!input.items || input.items.length === 0) {
    return {
      success: false as const,
      error: "Your order has no products.",
    };
  }

  if (
    input.fulfillment_type === "delivery" &&
    !input.delivery_address?.trim()
  ) {
    return {
      success: false as const,
      error: "Delivery address is required.",
    };
  }

  /* =====================================================
     2. VERIFY PRODUCTS + STOCK + REAL PRICE
  ===================================================== */

  const verifiedItems: {
    product_id: string;
    product_name_snapshot: string;
    unit_price: number;
    quantity: number;
    line_total: number;
  }[] = [];

  let verifiedTotal = 0;

  for (const item of input.items) {
    const quantity = Number(item.quantity);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return {
        success: false as const,
        error: "Invalid product quantity.",
      };
    }

    const {
      data: product,
      error: productError,
    } = await supabase
      .from("products")
      .select(`
        id,
        business_id,
        name,
        price,
        stock_quantity,
        is_active
      `)
      .eq("id", item.product_id)
      .eq("business_id", input.business_id)
      .maybeSingle();

    if (productError) {
      console.error(
        "createOrder: product lookup failed",
        productError
      );

      return {
        success: false as const,
        error:
          "Could not verify one of the products.",
      };
    }

    if (!product) {
      return {
        success: false as const,
        error:
          "One of the selected products could not be found.",
      };
    }

    if (product.is_active === false) {
      return {
        success: false as const,
        error: `${product.name} is currently unavailable.`,
      };
    }

    const availableStock = Number(
      product.stock_quantity ?? 0
    );

    if (availableStock <= 0) {
      return {
        success: false as const,
        error: `${product.name} is currently out of stock.`,
      };
    }

    if (quantity > availableStock) {
      return {
        success: false as const,
        error: `Only ${availableStock} ${
          availableStock === 1
            ? "item is"
            : "items are"
        } available for ${product.name}.`,
      };
    }

    const realPrice = Number(
      product.price ?? 0
    );

    const lineTotal =
      realPrice * quantity;

    verifiedItems.push({
      product_id: product.id,
      product_name_snapshot:
        product.name,
      unit_price: realPrice,
      quantity,
      line_total: lineTotal,
    });

    verifiedTotal += lineTotal;
  }

  /* =====================================================
     3. CREATE ORDER
  ===================================================== */

  const orderId = crypto.randomUUID();

  const {
    error: orderError,
  } = await supabase
    .from("orders")
    .insert({
      id: orderId,

      business_id:
        input.business_id,

      customer_name:
        input.customer_name.trim(),

      whatsapp_number:
        input.whatsapp_number.trim(),

      fulfillment_type:
        input.fulfillment_type,

      delivery_address:
        input.fulfillment_type ===
        "delivery"
          ? input.delivery_address?.trim() ||
            null
          : null,

      delivery_area:
        input.fulfillment_type ===
        "delivery"
          ? input.delivery_area?.trim() ||
            null
          : null,

      delivery_note:
        input.fulfillment_type ===
        "delivery"
          ? input.delivery_note?.trim() ||
            null
          : null,

      /*
       * IMPORTANT:
       * We use the server-calculated total.
       * Never trust input.total_amount.
       */
      total_amount:
        verifiedTotal,

      wants_braiding: false,

      requested_service_id:
        null,

      preferred_appointment_date:
        null,

      notes:
        input.notes?.trim() ||
        null,

      order_status:
        "requested",

      payment_status:
        "pending",
    });

  if (orderError) {
    console.error(
      "createOrder: failed to insert order",
      orderError
    );

    return {
      success: false as const,
      error:
        orderError.message ||
        "Could not save order.",
    };
  }

  /* =====================================================
     4. CREATE ORDER ITEMS
  ===================================================== */

  const itemsPayload =
    verifiedItems.map((item) => ({
      order_id: orderId,

      product_id:
        item.product_id,

      product_name_snapshot:
        item.product_name_snapshot,

      unit_price:
        item.unit_price,

      quantity:
        item.quantity,

      line_total:
        item.line_total,
    }));

  const {
    error: itemsError,
  } = await supabase
    .from("order_items")
    .insert(itemsPayload);

  if (itemsError) {
    console.error(
      "createOrder: failed to insert order_items",
      itemsError
    );

    /*
     * Clean up the empty order if the items fail.
     */
    await supabase
      .from("orders")
      .delete()
      .eq("id", orderId)
      .eq(
        "business_id",
        input.business_id
      );

    return {
      success: false as const,
      error:
        itemsError.message ||
        "Could not save order items.",
    };
  }

  /* =====================================================
     5. SUCCESS
  ===================================================== */

  return {
    success: true as const,
    orderId,
    total_amount:
      verifiedTotal,
  };
}