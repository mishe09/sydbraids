"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import PortfolioImageUploader from "@/components/admin/PortfolioImageUploader";
import { updatePortfolioItem } from "@/lib/admin/portfolio/actions";

type Service = {
  id: string;
  name: string;
};

type PortfolioItem = {
  id: string;
  title: string;
  description: string | null;
  service_id: string | null;
  image_urls: string[];
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
};

export default function EditPortfolioForm({
  item,
  services,
}: {
  item: PortfolioItem;
  services: Service[];
}) {
  const router = useRouter();

  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(
    item.description ?? ""
  );
  const [serviceId, setServiceId] = useState(
    item.service_id ?? ""
  );
  const [images, setImages] = useState<string[]>(
    item.image_urls ?? []
  );
  const [featured, setFeatured] = useState(
    item.is_featured
  );
  const [active, setActive] = useState(
    item.is_active
  );
  const [sortOrder, setSortOrder] = useState(
    String(item.sort_order ?? 0)
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setSuccess(false);
    setLoading(true);

    try {
      const result = await updatePortfolioItem(
        item.id,
        {
          title,
          description,
          service_id: serviceId || null,
          image_urls: images,
          is_featured: featured,
          is_active: active,
          sort_order: Number(sortOrder || 0),
        }
      );

      if (!result.success) {
        setError(
          result.error ??
            "Could not update portfolio item."
        );
        return;
      }

      setSuccess(true);
      router.refresh();
    } catch {
      setError(
        "Something went wrong while saving."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* DETAILS */}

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
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className={inputClass}
            />
          </Field>

          <Field label="Related service">
            <select
              value={serviceId}
              onChange={(e) =>
                setServiceId(e.target.value)
              }
              className={inputClass}
            >
              <option value="">
                No service linked
              </option>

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
              className={inputClass}
            />
          </Field>

          <Field label="Display order">
            <input
              type="number"
              min="0"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value)
              }
              className={inputClass}
            />
          </Field>
        </div>
      </section>

      {/* IMAGES */}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Photos"
          title="Portfolio images"
        />

        <p className="mt-2 text-[10.5px] leading-5 text-soft">
          The first image is used as the cover.
        </p>

        <div className="mt-5">
          <PortfolioImageUploader
            value={images}
            onChange={setImages}
          />
        </div>
      </section>

      {/* VISIBILITY */}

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

      {/* FEEDBACK */}

      {error && (
        <div className="rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-sm text-wine">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-[#3E6B4A]/20 bg-[#3E6B4A]/5 px-4 py-3 text-sm text-[#3E6B4A]">
          Portfolio work updated successfully.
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
        onChange={(e) =>
          onChange(e.target.checked)
        }
        className="h-5 w-5 accent-[#6E1630]"
      />
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition focus:border-wine focus:bg-white";