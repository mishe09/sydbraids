"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import AdminHeader from "@/components/admin/AdminHeader";
import ProductImageUploader from "@/components/admin/ProductImageUploader";
import { createProduct } from "@/lib/admin/products/actions";

export default function NewProductPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");
  const [colour, setColour] =
    useState("");
  const [price, setPrice] =
    useState("");
  const [stockQuantity, setStockQuantity] =
    useState("0");
  const [
    lowStockThreshold,
    setLowStockThreshold,
  ] = useState("2");

  const [imageUrl, setImageUrl] =
    useState("");

  const [featured, setFeatured] =
    useState(false);

  const [active, setActive] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setLoading(true);

    const numericPrice =
      Number(price);

    const numericStock =
      Number(stockQuantity);

    const numericThreshold =
      Number(lowStockThreshold);

    if (!name.trim()) {
      setError("Product name is required.");
      setLoading(false);
      return;
    }

    if (
      Number.isNaN(numericPrice) ||
      numericPrice < 0
    ) {
      setError(
        "Enter a valid product price."
      );
      setLoading(false);
      return;
    }

    if (
      Number.isNaN(numericStock) ||
      numericStock < 0
    ) {
      setError(
        "Enter a valid stock quantity."
      );
      setLoading(false);
      return;
    }

    if (
      Number.isNaN(numericThreshold) ||
      numericThreshold < 0
    ) {
      setError(
        "Enter a valid low-stock threshold."
      );
      setLoading(false);
      return;
    }

    try {
      const result =
        await createProduct({
          name,
          description,
          colour,
          price: numericPrice,
          stock_quantity:
            numericStock,
          low_stock_threshold:
            numericThreshold,
          is_featured:
            featured,
          is_active:
            active,
          image_url:
            imageUrl,
        });

      if (!result.success) {
        setError(
          result.error ??
            "Could not create product."
        );

        return;
      }

      router.push(
        `/admin/products/${result.productId}`
      );

      router.refresh();
    } catch {
      setError(
        "Something went wrong while creating the product."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Add product"
        subtitle="Add a new extension to Syd Braids shop."
      />

      <main className="mx-auto max-w-4xl p-4 sm:p-5 md:p-8">
        <Link
          href="/admin/products"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to products
        </Link>

        <div className="mt-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Inventory
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            New product
          </h2>

          <p className="mt-1 text-sm text-soft">
            Add the product information,
            inventory level and shop image.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-6"
        >
          {/* BASIC DETAILS */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Product"
              title="Basic details"
            />

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Field
                label="Product name"
                required
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  placeholder="e.g. French Curl Extension"
                  className={inputClass}
                />
              </Field>

              <Field label="Colour">
                <input
                  type="text"
                  value={colour}
                  onChange={(e) =>
                    setColour(
                      e.target.value
                    )
                  }
                  placeholder="e.g. Wine / Burgundy"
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
                  placeholder="Describe the extension..."
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* PRICE + INVENTORY */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Stock"
              title="Price & inventory"
            />

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              <Field
                label="Price (₦)"
                required
              >
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={price}
                  onChange={(e) =>
                    setPrice(
                      e.target.value
                    )
                  }
                  placeholder="7000"
                  className={inputClass}
                />
              </Field>

              <Field
                label="Stock quantity"
                required
              >
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={stockQuantity}
                  onChange={(e) =>
                    setStockQuantity(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </Field>

              <Field
                label="Low-stock warning"
                required
              >
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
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

                <p className="mt-1.5 text-[10px] leading-4 text-soft">
                  The dashboard warns Syd
                  when stock reaches this
                  number.
                </p>
              </Field>
            </div>
          </section>

          {/* IMAGE */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Media"
              title="Product image"
            />

            <div className="mt-5">
              <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
  <SectionTitle
    eyebrow="Media"
    title="Product image"
  />

  <div className="mt-5">
    <ProductImageUploader
      value={imageUrl}
      onChange={setImageUrl}
    />
  </div>
</section>

              {imageUrl && (
                <div className="mt-4 h-52 w-full max-w-[220px] overflow-hidden rounded-xl bg-canvasDeep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt="Product preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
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
                description="Show this product in the public shop."
                checked={active}
                onChange={setActive}
              />

              <ToggleRow
                title="Featured product"
                description="Allow this product to appear in featured shop sections."
                checked={featured}
                onChange={setFeatured}
              />
            </div>
          </section>

          {/* ERROR */}

          {error && (
            <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-sm text-wine">
              {error}
            </div>
          )}

          {/* SUBMIT */}

          <div className="flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:justify-end">
            <Link
              href="/admin/products"
              className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-ink"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-xl bg-ink px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Creating..."
                : "Create product"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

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
  required = false,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`block ${className}`}
    >
      <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
        {label}
        {required && (
          <span className="text-wine">
            {" "}
            *
          </span>
        )}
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

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-soft/60 focus:border-wine focus:bg-white";