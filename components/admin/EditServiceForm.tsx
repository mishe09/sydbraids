"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  updateService,
} from "@/lib/admin/services/actions";

type Service = {
  id: string;
  name: string;
  description: string | null;

  estimated_duration_min:
    | number
    | null;

  estimated_duration_max:
    | number
    | null;

  available_lengths:
    | string[]
    | null;

  home_service_available:
    | boolean
    | null;

  is_active:
    | boolean
    | null;

  is_featured:
    | boolean
    | null;
};

export default function EditServiceForm({
  service,
}: {
  service: Service;
}) {
  const router = useRouter();

  const [name, setName] =
    useState(service.name);

  const [
    description,
    setDescription,
  ] = useState(
    service.description ?? ""
  );

  const [
    minDuration,
    setMinDuration,
  ] = useState(
    service.estimated_duration_min != null
      ? String(
          service.estimated_duration_min
        )
      : ""
  );

  const [
    maxDuration,
    setMaxDuration,
  ] = useState(
    service.estimated_duration_max != null
      ? String(
          service.estimated_duration_max
        )
      : ""
  );

  const [
    lengthsText,
    setLengthsText,
  ] = useState(
    service.available_lengths?.join(
      ", "
    ) ?? ""
  );

  const [
    homeService,
    setHomeService,
  ] = useState(
    service.home_service_available === true
  );

  const [active, setActive] =
    useState(
      service.is_active !== false
    );

  const [
    featured,
    setFeatured,
  ] = useState(
    service.is_featured === true
  );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [success, setSuccess] =
    useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setSuccess(false);
    setLoading(true);

    const availableLengths =
      lengthsText
        .split(",")
        .map((value) =>
          value.trim()
        )
        .filter(Boolean);

    try {
      const result =
        await updateService(
          service.id,
          {
            name,
            description,

            estimated_duration_min:
              minDuration
                ? Number(
                    minDuration
                  )
                : null,

            estimated_duration_max:
              maxDuration
                ? Number(
                    maxDuration
                  )
                : null,

            available_lengths:
              availableLengths,

            home_service_available:
              homeService,

            is_active:
              active,

            is_featured:
              featured,
          }
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not update service."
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
      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Service"
          title="Service details"
        />

        <div className="mt-5 grid gap-5 md:grid-cols-2">

          <Field
            label="Service name"
            className="md:col-span-2"
          >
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

          <Field
            label="Description"
            className="md:col-span-2"
          >
            <textarea
              rows={5}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field label="Minimum duration (minutes)">
            <input
              type="number"
              min="0"
              value={minDuration}
              onChange={(e) =>
                setMinDuration(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field label="Maximum duration (minutes)">
            <input
              type="number"
              min="0"
              value={maxDuration}
              onChange={(e) =>
                setMaxDuration(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </Field>

          <Field
            label="Available lengths"
            className="md:col-span-2"
          >
            <input
              value={lengthsText}
              onChange={(e) =>
                setLengthsText(
                  e.target.value
                )
              }
              placeholder="Short, Medium, Long"
              className={inputClass}
            />

            <p className="mt-1.5 text-[10px] text-soft">
              Separate lengths with commas.
            </p>
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
        <SectionTitle
          eyebrow="Booking"
          title="Availability"
        />

        <div className="mt-5 space-y-3">
          <ToggleRow
            title="Home service available"
            description="Customers may request this service at their location."
            checked={homeService}
            onChange={
              setHomeService
            }
          />

          <ToggleRow
            title="Active service"
            description="Customers can see and request this service."
            checked={active}
            onChange={setActive}
          />

          <ToggleRow
            title="Featured service"
            description="Allow this service to appear in highlighted sections."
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

      {success && (
        <div className="rounded-xl border border-[#3E6B4A]/20 bg-[#3E6B4A]/5 px-4 py-3 text-sm text-[#3E6B4A]">
          Service updated successfully.
        </div>
      )}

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
  "w-full rounded-xl border border-line bg-canvas px-3.5 py-3 text-sm text-ink outline-none transition focus:border-wine focus:bg-white";