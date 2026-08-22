"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import ProductImageUploader from "@/components/admin/ProductImageUploader";

import { updateProduct } from "@/lib/admin/products/actions";

type Product = {
  id: string;
  name: string;
  description: string | null;
  colour: string | null;
  price: number | null;

  stock_quantity:
    | number
    | null;

  low_stock_threshold:
    | number
    | null;

  is_active:
    | boolean
    | null;

  is_featured:
    | boolean
    | null;

  image_url:
    | string
    | null;
};

export default function EditProductForm({
  product,
}: {
  product: Product;
}) {
  const router = useRouter();

  const [name, setName] =
    useState(product.name);

  const [
    description,
    setDescription,
  ] = useState(
    product.description ?? ""
  );

  const [colour, setColour] =
    useState(
      product.colour ?? ""
    );

  const [price, setPrice] =
    useState(
      String(product.price ?? 0)
    );

  const [
    stockQuantity,
    setStockQuantity,
  ] = useState(
    String(
      product.stock_quantity ?? 0
    )
  );

  const [
    lowStockThreshold,
    setLowStockThreshold,
  ] = useState(
    String(
      product.low_stock_threshold ??
        2
    )
  );

  const [
    imageUrl,
    setImageUrl,
  ] = useState(
    product.image_url ?? ""
  );

  const [active, setActive] =
    useState(
      product.is_active !== false
    );

  const [
    featured,
    setFeatured,
  ] = useState(
    product.is_featured === true
  );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(
      null
    );

  const [success, setSuccess] =
    useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setSuccess(false);
    setLoading(true);

    const numericPrice =
      Number(price);

    const numericStock =
      Number(stockQuantity);

    const numericThreshold =
      Number(
        lowStockThreshold
      );

    if (!name.trim()) {
      setError(
        "Product name is required."
      );

      setLoading(false);

      return;
    }

    if (
      Number.isNaN(
        numericPrice
      ) ||
      numericPrice < 0
    ) {
      setError(
        "Enter a valid price."
      );

      setLoading(false);

      return;
    }

    if (
      Number.isNaN(
        numericStock
      ) ||
      numericStock < 0
    ) {
      setError(
        "Enter a valid stock quantity."
      );

      setLoading(false);

      return;
    }

    try {
      const result =
        await updateProduct(
          product.id,
          {
            name,
            description,
            colour,

            price:
              numericPrice,

            stock_quantity:
              numericStock,

            low_stock_threshold:
              numericThreshold,

            is_active:
              active,

            is_featured:
              featured,

            image_url:
              imageUrl,
          }
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not save product."
        );

        return;
      }

      setSuccess(true);

      router.refresh();
    } catch {
      setError(
        "Something went wrong while saving the product."
      );
    } finally {
      setLoading(false);
    }
  }

  const stockStatus =
    getStockState(
      Number(
        stockQuantity || 0
      ),
      Number(
        lowStockThreshold || 0
      )
    );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* PRODUCT DETAILS */}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Product"
          title="Product details"
        />

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Product name">
            <input
              required
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field label="Colour">
            <input
              value={colour}
              onChange={(e) =>
                setColour(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field
            label="Description"
            className="md:col-span-2"
          >
            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className={
                inputClass
              }
            />
          </Field>
        </div>
      </section>

      {/* PRICE / STOCK */}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

          <SectionTitle
            eyebrow="Inventory"
            title="Price & stock"
          />

          <StockBadge
            status={
              stockStatus
            }
          />
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">

          <Field label="Price (₦)">
            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) =>
                setPrice(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field label="Stock quantity">
            <input
              type="number"
              min="0"
              value={
                stockQuantity
              }
              onChange={(e) =>
                setStockQuantity(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field label="Low-stock warning">
            <input
              type="number"
              min="0"
              value={
                lowStockThreshold
              }
              onChange={(e) =>
                setLowStockThreshold(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>
        </div>

        <p className="mt-4 text-[10.5px] leading-5 text-soft">
          When new stock arrives,
          simply update the stock
          quantity here.
        </p>
      </section>

      {/* IMAGE */}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Media"
          title="Product image"
        />

        <div className="mt-5">
          <ProductImageUploader
            value={imageUrl}
            onChange={
              setImageUrl
            }
          />
        </div>
      </section>

      {/* VISIBILITY */}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Shop"
          title="Visibility"
        />

        <div className="mt-5 space-y-3">

          <ToggleRow
            title="Active product"
            description="Customers can see this product in the shop."
            checked={active}
            onChange={
              setActive
            }
          />

          <ToggleRow
            title="Featured product"
            description="Feature this extension in promotional shop sections."
            checked={
              featured
            }
            onChange={
              setFeatured
            }
          />
        </div>
      </section>

      {/* FEEDBACK */}

      {error && (
        <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-sm text-wine">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-[#3E6B4A]/20 bg-[#3E6B4A]/5 px-4 py-3 text-sm text-[#3E6B4A]">
          Product updated
          successfully.
        </div>
      )}

      {/* SAVE */}

      <div className="sticky bottom-3 flex justify-end rounded-2xl border border-line bg-white/95 p-3 shadow-lg backdrop-blur">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-ink px-6 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : "Save changes"}
        </button>
      </div>
    </form>
  );
}

/* ========================================================= */

function SectionTitle({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
        {eyebrow}
      </p>

      <h3 className="mt-1 font-display text-xl font-semibold text-ink">
        {title}
      </h3>
    </div>
  );
}

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`block ${className}`}
    >
      <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
        {label}
      </span>

      {children}
    </label>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;

  onChange: (
    value: boolean
  ) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line px-4 py-4">
      <div>
        <p className="text-sm font-semibold text-ink">
          {title}
        </p>

        <p className="mt-1 text-[10.5px] leading-4 text-soft">
          {description}
        </p>
      </div>

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) =>
          onChange(
            e.target.checked
          )
        }
        className="h-5 w-5 accent-[#6E1630]"
      />
    </label>
  );
}

function StockBadge({
  status,
}: {
  status:
    | "in_stock"
    | "low_stock"
    | "out_of_stock";
}) {
  const label =
    status ===
    "out_of_stock"
      ? "Out of stock"
      : status ===
          "low_stock"
        ? "Low stock"
        : "In stock";

  const styles =
    status ===
    "out_of_stock"
      ? "bg-wine/10 text-wine"
      : status ===
          "low_stock"
        ? "bg-[#D8B07A]/15 text-[#8C632E]"
        : "bg-[#3E6B4A]/10 text-[#3E6B4A]";

  return (
    <span
      className={`inline-flex w-fit rounded-full px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-wide ${styles}`}
    >
      {label}
    </span>
  );
}

function getStockState(
  stock: number,
  threshold: number
):
  | "in_stock"
  | "low_stock"
  | "out_of_stock" {
  if (stock <= 0) {
    return "out_of_stock";
  }

  if (
    threshold > 0 &&
    stock <= threshold
  ) {
    return "low_stock";
  }

  return "in_stock";
}

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition focus:border-wine focus:bg-white";