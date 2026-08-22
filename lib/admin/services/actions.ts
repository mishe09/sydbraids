// "use server";

// import { revalidatePath } from "next/cache";
// import { createAdminClient } from "@/lib/supabase/server";
// import { getCurrentUser } from "@/lib/admin/auth";

// type UpdateServiceInput = {
//   name: string;
//   description?: string;
//   estimated_duration_min?: number | null;
//   estimated_duration_max?: number | null;
//   available_lengths: string[];
//   home_service_available: boolean;
//   is_active: boolean;
//   is_featured: boolean;
// };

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

// export async function updateService(
//   serviceId: string,
//   input: UpdateServiceInput
// ) {
//   try {
//     const {
//       adminClient,
//       businessId,
//     } = await getAdminBusiness();

//     if (!input.name.trim()) {
//       return {
//         success: false as const,
//         error: "Service name is required.",
//       };
//     }

//     const { error } = await adminClient
//       .from("services")
//       .update({
//         name: input.name.trim(),

//         description:
//           input.description?.trim() || null,

//         estimated_duration_min:
//           input.estimated_duration_min ?? null,

//         estimated_duration_max:
//           input.estimated_duration_max ?? null,

//         available_lengths:
//           input.available_lengths,

//         home_service_available:
//           input.home_service_available,

//         is_active:
//           input.is_active,

//         is_featured:
//           input.is_featured,
//       })
//       .eq("id", serviceId)
//       .eq("business_id", businessId);

//     if (error) {
//       return {
//         success: false as const,
//         error: error.message,
//       };
//     }

//     revalidatePath("/admin/services");
//     revalidatePath(
//       `/admin/services/${serviceId}`
//     );

//     revalidatePath("/services");
//     revalidatePath("/book");
//     revalidatePath("/");

//     return {
//       success: true as const,
//     };
//   } catch (error) {
//     return {
//       success: false as const,
//       error:
//         error instanceof Error
//           ? error.message
//           : "Could not update service.",
//     };
//   }
// }

"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

type UpdateServiceInput = {
  name: string;
  description?: string;
  estimated_duration_min?: number | null;
  estimated_duration_max?: number | null;
  available_lengths: string[];
  home_service_available: boolean;
  is_active: boolean;
  is_featured: boolean;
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

export async function updateService(
  serviceId: string,
  input: UpdateServiceInput
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    if (!input.name.trim()) {
      return {
        success: false as const,
        error: "Service name is required.",
      };
    }

    const { error } = await adminClient
      .from("services")
      .update({
        name: input.name.trim(),

        description:
          input.description?.trim() || null,

        estimated_duration_min:
          input.estimated_duration_min ?? null,

        estimated_duration_max:
          input.estimated_duration_max ?? null,

        available_lengths:
          input.available_lengths,

        home_service_available:
          input.home_service_available,

        is_active:
          input.is_active,

        is_featured:
          input.is_featured,
      })
      .eq("id", serviceId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin/services");
    revalidatePath(
      `/admin/services/${serviceId}`
    );

    revalidatePath("/services");
    revalidatePath("/book");
    revalidatePath("/");

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,

      error:
        error instanceof Error
          ? error.message
          : "Could not update service.",
    };
  }
}