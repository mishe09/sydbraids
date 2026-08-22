import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ProductDetailClient from "@/components/ProductDetailClient";
import type { ProductWithMedia, RelatedStyle } from "@/types/database";

export const revalidate = 60;

interface Props {
  params: { slug: string };
}

async function getProduct(slug: string) {
  const supabase = createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*, product_media(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !product) return null;

  const { data: links } = await supabase
    .from("service_products")
    .select("is_recommended, note, service:services(id, name, slug, cover_image_path)")
    .eq("product_id", product.id)
    .order("is_recommended", { ascending: false });

  const relatedStyles: RelatedStyle[] = (links ?? [])
    .filter((l: any) => l.service)
    .map((l: any) => ({
      service: l.service,
      is_recommended: l.is_recommended,
      note: l.note,
    }));

  return { product: product as ProductWithMedia, relatedStyles };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getProduct(params.slug);
  if (!data) return {};

  return {
    title: `${data.product.name} in Makurdi | Syd Braids Shop`,
    description: data.product.description ?? `${data.product.name} — ${data.product.colour}, available at Syd Braids, Makurdi.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const data = await getProduct(params.slug);
  if (!data) notFound();

  return <ProductDetailClient product={data.product} relatedStyles={data.relatedStyles} />;
}
