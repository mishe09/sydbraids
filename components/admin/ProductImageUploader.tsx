"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  value: string;
  onChange: (url: string) => void;
};

export default function ProductImageUploader({
  value,
  onChange,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();

      const extension =
        file.name.split(".").pop()?.toLowerCase() ?? "jpg";

      const fileName = `${crypto.randomUUID()}.${extension}`;

      const storagePath = `admin/${fileName}`;

      const {
        error: uploadError,
      } = await supabase.storage
        .from("products")
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const {
        data: publicUrlData,
      } = supabase.storage
        .from("products")
        .getPublicUrl(storagePath);

      const publicUrl =
        publicUrlData.publicUrl;

      if (!publicUrl) {
        setError(
          "Image uploaded, but the public URL could not be created."
        );
        return;
      }

      onChange(publicUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Image upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
          Product image
        </span>

        <div className="rounded-2xl border border-dashed border-line bg-canvas p-4">
          {value ? (
            <div>
              <div className="aspect-square w-full max-w-[240px] overflow-hidden rounded-xl bg-canvasDeep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={value}
                  alt="Product preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <label className="cursor-pointer rounded-xl border border-line bg-white px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-wide text-ink transition hover:border-ink">
                  {uploading
                    ? "Uploading..."
                    : "Replace image"}

                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => onChange("")}
                  disabled={uploading}
                  className="rounded-xl border border-wine/20 bg-white px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-wide text-wine"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <label className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-sm">
                +
              </div>

              <p className="mt-3 text-sm font-semibold text-ink">
                Upload product image
              </p>

              <p className="mt-1 max-w-xs text-[10.5px] leading-4 text-soft">
                JPG, PNG or WebP. Maximum 5MB.
              </p>

              <span className="mt-3 rounded-xl bg-ink px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-wide text-white">
                {uploading
                  ? "Uploading..."
                  : "Choose image"}
              </span>

              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      </label>

      {error && (
        <div className="mt-2 rounded-xl border border-wine/20 bg-wine/5 px-3 py-2 text-[11px] text-wine">
          {error}
        </div>
      )}
    </div>
  );
}