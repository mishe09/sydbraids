// "use server";

// import { revalidatePath } from "next/cache";
// import { createAdminClient } from "@/lib/supabase/server";
// import { getCurrentUser } from "@/lib/admin/auth";

// type CreateProductInput = {
//   name: string;
//   description?: string;
//   colour?: string;
//   price: number;
//   stock_quantity: number;
//   low_stock_threshold: number;
//   is_featured: boolean;
//   is_active: boolean;
//   image_url?: string;
// };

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
//     throw new Error("Could not determine admin business.");
//   }

//   return {
//     adminClient,
//     businessId: data.business_id as string,
//   };
// }

// export async function createProduct(input: CreateProductInput) {
//   try {
//     const { adminClient, businessId } =
//       await getAdminBusinessId();

//     const productId = crypto.randomUUID();

//     const { error: productError } =
//       await adminClient
//         .from("products")
//         .insert({
//           id: productId,
//           business_id: businessId,
//           name: input.name.trim(),
//           description:
//             input.description?.trim() || null,
//           colour:
//             input.colour?.trim() || null,
//           price: input.price,
//           stock_quantity:
//             input.stock_quantity,
//           low_stock_threshold:
//             input.low_stock_threshold,
//           is_featured:
//             input.is_featured,
//           is_active:
//             input.is_active,
//         });

//     if (productError) {
//       return {
//         success: false,
//         error: productError.message,
//       };
//     }

//     if (input.image_url?.trim()) {
//       const { error: mediaError } =
//         await adminClient
//           .from("product_media")
//           .insert({
//             product_id: productId,
//             storage_path:
//               input.image_url.trim(),
//             alt_text: input.name.trim(),
//             sort_order: 0,
//           });

//       if (mediaError) {
//         return {
//           success: false,
//           error:
//             "Product created, but image could not be linked: " +
//             mediaError.message,
//         };
//       }
//     }

//     revalidatePath("/admin");
//     revalidatePath("/admin/products");
//     revalidatePath("/shop");

//     return {
//       success: true,
//       productId,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       error:
//         error instanceof Error
//           ? error.message
//           : "Could not create product.",
//     };
//   }
// }

"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

type ProductInput = {
  name: string;
  description?: string;
  colour?: string;
  price: number;
  stock_quantity: number;
  low_stock_threshold: number;
  is_featured: boolean;
  is_active: boolean;
  image_url?: string;
};

async function getAdminBusiness() {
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
      "Could not determine admin business."
    );
  }

  return {
    adminClient,
    businessId: data.business_id as string,
  };
}

/* =========================================================
   CREATE PRODUCT
========================================================= */

export async function createProduct(
  input: ProductInput
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    const productId =
      crypto.randomUUID();

    const { error: productError } =
      await adminClient
        .from("products")
        .insert({
          id: productId,
          business_id: businessId,

          name: input.name.trim(),

          description:
            input.description?.trim() ||
            null,

          colour:
            input.colour?.trim() || null,

          price: input.price,

          stock_quantity:
            input.stock_quantity,

          low_stock_threshold:
            input.low_stock_threshold,

          is_featured:
            input.is_featured,

          is_active:
            input.is_active,
        });

    if (productError) {
      return {
        success: false,
        error: productError.message,
      };
    }

    if (input.image_url?.trim()) {
      const { error: mediaError } =
        await adminClient
          .from("product_media")
          .insert({
            product_id: productId,

            storage_path:
              input.image_url.trim(),

            alt_text:
              input.name.trim(),

            sort_order: 0,
          });

      if (mediaError) {
        return {
          success: false,
          error:
            "Product created, but image could not be linked: " +
            mediaError.message,
        };
      }
    }

    revalidatePath("/admin");
    revalidatePath(
      "/admin/products"
    );
    revalidatePath("/shop");

    return {
      success: true,
      productId,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Could not create product.",
    };
  }
}

/* =========================================================
   UPDATE PRODUCT
========================================================= */

export async function updateProduct(
  productId: string,
  input: ProductInput
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    /* Make sure Syd owns this product */

    const {
      data: existingProduct,
      error: lookupError,
    } = await adminClient
      .from("products")
      .select("id")
      .eq("id", productId)
      .eq("business_id", businessId)
      .maybeSingle();

    if (lookupError) {
      return {
        success: false,
        error: lookupError.message,
      };
    }

    if (!existingProduct) {
      return {
        success: false,
        error: "Product not found.",
      };
    }

    /* Update product */

    const { error: updateError } =
      await adminClient
        .from("products")
        .update({
          name: input.name.trim(),

          description:
            input.description?.trim() ||
            null,

          colour:
            input.colour?.trim() || null,

          price: input.price,

          stock_quantity:
            input.stock_quantity,

          low_stock_threshold:
            input.low_stock_threshold,

          is_featured:
            input.is_featured,

          is_active:
            input.is_active,
        })
        .eq("id", productId)
        .eq(
          "business_id",
          businessId
        );

    if (updateError) {
      return {
        success: false,
        error: updateError.message,
      };
    }

    /*
     * Image handling:
     *
     * For now each product has one primary image.
     * Replace the product_media record whenever
     * Syd selects another image.
     */

    if (input.image_url?.trim()) {
      const {
        data: currentMedia,
      } = await adminClient
        .from("product_media")
        .select("id, storage_path")
        .eq("product_id", productId)
        .order("sort_order", {
          ascending: true,
        })
        .limit(1)
        .maybeSingle();

      if (currentMedia) {
        const { error: mediaError } =
          await adminClient
            .from("product_media")
            .update({
              storage_path:
                input.image_url.trim(),

              alt_text:
                input.name.trim(),

              sort_order: 0,
            })
            .eq(
              "id",
              currentMedia.id
            );

        if (mediaError) {
          return {
            success: false,
            error:
              "Product updated, but image could not be updated: " +
              mediaError.message,
          };
        }
      } else {
        const { error: mediaError } =
          await adminClient
            .from("product_media")
            .insert({
              product_id:
                productId,

              storage_path:
                input.image_url.trim(),

              alt_text:
                input.name.trim(),

              sort_order: 0,
            });

        if (mediaError) {
          return {
            success: false,
            error:
              "Product updated, but image could not be linked: " +
              mediaError.message,
          };
        }
      }
    }

    revalidatePath("/admin");
    revalidatePath(
      "/admin/products"
    );
    revalidatePath(
      `/admin/products/${productId}`
    );
    revalidatePath("/shop");

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,

      error:
        error instanceof Error
          ? error.message
          : "Could not update product.",
    };
  }
}