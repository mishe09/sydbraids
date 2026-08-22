"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import AdminHeader from "@/components/admin/AdminHeader";
import PortfolioImageUploader from "@/components/admin/PortfolioImageUploader";

import {
  createPortfolioItem,
} from "@/lib/admin/portfolio/actions";

type Service = {
  id: string;
  name: string;
};

export default function NewPortfolioForm({
  services,
  adminEmail,
}: {
  services: Service[];
  adminEmail?: string | null;
}) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [sortOrder, setSortOrder] = useState("0");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const result = await createPortfolioItem({
        title,
        description,
        service_id: serviceId || null,
        image_urls: images,
        is_featured: featured,
        is_active: active,
        sort_order: Number(sortOrder || 0),
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      router.push(`/admin/portfolio/${result.itemId}`);
      router.refresh();
    } catch {
      setError("Could not create portfolio work.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Add portfolio work"
        subtitle="Upload a finished look and connect it to the correct service."
        adminEmail={adminEmail}
      />

      <main className="mx-auto max-w-4xl p-4 sm:p-5 md:p-8">
        <Link
          href="/admin/portfolio"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft hover:text-wine"
        >
          ← Back to portfolio
        </Link>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-6"
        >
          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Work"
              title="Portfolio details"
            />

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Field label="Title">
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Boho Braids"
                  className={inputClass}
                />
              </Field>

              <Field label="Related service">
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">No service linked</option>

                  {services.map((service) => (
                    <option
                      key={service.id}
                      value={service.id}
                    >
                      {service.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label="Description"
                className="md:col-span-2"
              >
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Describe the finished look..."
                  className={inputClass}
                />
              </Field>

              <Field label="Display order">
                <input
                  type="number"
                  min="0"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Photos"
              title="Portfolio images"
            />

            <p className="mt-2 text-[10.5px] leading-5 text-soft">
              The first image becomes the cover image.
            </p>

            <div className="mt-5">
              <PortfolioImageUploader
                value={images}
                onChange={setImages}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <SectionTitle
              eyebrow="Website"
              title="Visibility"
            />

            <div className="mt-5 space-y-3">
              <ToggleRow
                title="Visible"
                description="Show this work on the public portfolio."
                checked={active}
                onChange={setActive}
              />

              <ToggleRow
                title="Featured"
                description="Allow this look to appear in featured sections."
                checked={featured}
                onChange={setFeatured}
              />
            </div>
          </section>

          {error && (
            <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-sm text-wine">
              {error}
            </div>
          )}

          <div className="flex justify-end border-t border-line pt-5">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-ink px-6 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white hover:bg-wine disabled:opacity-50"
            >
              {loading ? "Saving..." : "Add portfolio work"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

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

      <h2 className="mt-1 font-display text-xl font-semibold text-ink">
        {title}
      </h2>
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
    <label className={`block ${className}`}>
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
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line px-4 py-4">
      <div>
        <p className="text-sm font-semibold text-ink">
          {title}
        </p>

        <p className="mt-1 text-[10.5px] text-soft">
          {description}
        </p>
      </div>

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 accent-[#6E1630]"
      />
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition focus:border-wine focus:bg-white";