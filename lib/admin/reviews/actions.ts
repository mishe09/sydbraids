// "use server";

// import { revalidatePath } from "next/cache";
// import { createAdminClient } from "@/lib/supabase/server";
// import { getCurrentUser } from "@/lib/admin/auth";

// async function getAdminBusiness() {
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
//     throw new Error(
//       "Could not determine admin business."
//     );
//   }

//   return {
//     adminClient,
//     businessId: data.business_id as string,
//   };
// }

// /* ================================================= */
// /* APPROVE / UNAPPROVE REVIEW                        */
// /* ================================================= */

// export async function setReviewApproval(
//   reviewId: string,
//   approved: boolean
// ) {
//   try {
//     const {
//       adminClient,
//       businessId,
//     } = await getAdminBusiness();

//     const updates: {
//       is_approved: boolean;
//       is_featured?: boolean;
//     } = {
//       is_approved: approved,
//     };

//     // A review cannot remain featured if it is unpublished.
//     if (!approved) {
//       updates.is_featured = false;
//     }

//     const { error } = await adminClient
//       .from("reviews")
//       .update(updates)
//       .eq("id", reviewId)
//       .eq("business_id", businessId);

//     if (error) {
//       return {
//         success: false as const,
//         error: error.message,
//       };
//     }

//     revalidatePath("/admin");
//     revalidatePath("/admin/reviews");
//     revalidatePath("/");
//     revalidatePath("/reviews");

//     return {
//       success: true as const,
//     };
//   } catch (error) {
//     return {
//       success: false as const,
//       error:
//         error instanceof Error
//           ? error.message
//           : "Could not update review.",
//     };
//   }
// }

// /* ================================================= */
// /* FEATURE / UNFEATURE                               */
// /* ================================================= */

// export async function setReviewFeatured(
//   reviewId: string,
//   featured: boolean
// ) {
//   try {
//     const {
//       adminClient,
//       businessId,
//     } = await getAdminBusiness();

//     const { data: review, error: lookupError } =
//       await adminClient
//         .from("reviews")
//         .select("is_approved")
//         .eq("id", reviewId)
//         .eq("business_id", businessId)
//         .maybeSingle();

//     if (lookupError) {
//       return {
//         success: false as const,
//         error: lookupError.message,
//       };
//     }

//     if (!review) {
//       return {
//         success: false as const,
//         error: "Review not found.",
//       };
//     }

//     if (featured && !review.is_approved) {
//       return {
//         success: false as const,
//         error:
//           "Approve this review before featuring it.",
//       };
//     }

//     const { error } = await adminClient
//       .from("reviews")
//       .update({
//         is_featured: featured,
//       })
//       .eq("id", reviewId)
//       .eq("business_id", businessId);

//     if (error) {
//       return {
//         success: false as const,
//         error: error.message,
//       };
//     }

//     revalidatePath("/admin");
//     revalidatePath("/admin/reviews");
//     revalidatePath("/");
//     revalidatePath("/reviews");

//     return {
//       success: true as const,
//     };
//   } catch (error) {
//     return {
//       success: false as const,
//       error:
//         error instanceof Error
//           ? error.message
//           : "Could not update review.",
//     };
//   }
// }


"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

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
   APPROVE / UNPUBLISH
========================================================= */

export async function setReviewApproval(
  reviewId: string,
  approved: boolean
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    const updates: {
      is_approved: boolean;
      is_featured?: boolean;
    } = {
      is_approved: approved,
    };

    /*
     * If a review is unpublished,
     * it should not stay featured.
     */
    if (!approved) {
      updates.is_featured = false;
    }

    const { error } = await adminClient
      .from("reviews")
      .update(updates)
      .eq("id", reviewId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/reviews");
    revalidatePath("/");
    revalidatePath("/reviews");

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not update review.",
    };
  }
}

/* =========================================================
   FEATURE / UNFEATURE
========================================================= */

export async function setReviewFeatured(
  reviewId: string,
  featured: boolean
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    /*
     * Load review first so we don't allow
     * an unpublished review to become featured.
     */
    const {
      data: review,
      error: lookupError,
    } = await adminClient
      .from("reviews")
      .select("id, is_approved")
      .eq("id", reviewId)
      .eq("business_id", businessId)
      .maybeSingle();

    if (lookupError) {
      return {
        success: false as const,
        error: lookupError.message,
      };
    }

    if (!review) {
      return {
        success: false as const,
        error: "Review not found.",
      };
    }

    if (
      featured &&
      !review.is_approved
    ) {
      return {
        success: false as const,
        error:
          "Approve this review before featuring it.",
      };
    }

    const { error } = await adminClient
      .from("reviews")
      .update({
        is_featured: featured,
      })
      .eq("id", reviewId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/reviews");
    revalidatePath("/");
    revalidatePath("/reviews");

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not update review.",
    };
  }
}