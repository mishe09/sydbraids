"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

type PortfolioInput = {
  title: string;
  description?: string;
  service_id?: string | null;
  image_urls: string[];
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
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

  if (error) throw new Error(error.message);

  if (!data?.business_id) {
    throw new Error("Could not determine admin business.");
  }

  return {
    adminClient,
    businessId: data.business_id as string,
  };
}

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createPortfolioItem(
  input: PortfolioInput
) {
  try {
    const { adminClient, businessId } =
      await getAdminBusiness();

    if (!input.title.trim()) {
      return {
        success: false as const,
        error: "Title is required.",
      };
    }

    if (input.image_urls.length === 0) {
      return {
        success: false as const,
        error: "Upload at least one image.",
      };
    }

    const id = crypto.randomUUID();

    const { error } = await adminClient
      .from("portfolio_items")
      .insert({
        id,
        business_id: businessId,
        service_id: input.service_id || null,
        title: input.title.trim(),
        slug: `${makeSlug(input.title)}-${id.slice(0, 6)}`,
        description: input.description?.trim() || null,
        cover_image_url: input.image_urls[0],
        image_urls: input.image_urls,
        is_featured: input.is_featured,
        is_active: input.is_active,
        sort_order: input.sort_order,
      });

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/portfolio");
    revalidatePath("/portfolio");
    revalidatePath("/");

    return {
      success: true as const,
      itemId: id,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not create portfolio item.",
    };
  }
}

export async function updatePortfolioItem(
  itemId: string,
  input: PortfolioInput
) {
  try {
    const { adminClient, businessId } =
      await getAdminBusiness();

    if (!input.title.trim()) {
      return {
        success: false as const,
        error: "Title is required.",
      };
    }

    if (input.image_urls.length === 0) {
      return {
        success: false as const,
        error: "Portfolio work needs at least one image.",
      };
    }

    const { error } = await adminClient
      .from("portfolio_items")
      .update({
        service_id: input.service_id || null,
        title: input.title.trim(),
        description: input.description?.trim() || null,
        cover_image_url: input.image_urls[0],
        image_urls: input.image_urls,
        is_featured: input.is_featured,
        is_active: input.is_active,
        sort_order: input.sort_order,
      })
      .eq("id", itemId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/portfolio");
    revalidatePath(`/admin/portfolio/${itemId}`);
    revalidatePath("/portfolio");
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
          : "Could not update portfolio item.",
    };
  }
}