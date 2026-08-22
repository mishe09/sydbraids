"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  value: string[];
  onChange: (urls: string[]) => void;
};

export default function PortfolioImageUploader({
  value,
  onChange,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function uploadFiles(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) return;

    setError(null);
    setUploading(true);

    try {
      const supabase = createClient();

      const uploadedUrls: string[] = [];

      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          setError("Please select image files only.");
          continue;
        }

        if (file.size > 5 * 1024 * 1024) {
          setError("Each image must be smaller than 5MB.");
          continue;
        }

        const extension =
          file.name.split(".").pop()?.toLowerCase() ?? "jpg";

        const path = `syd-braids/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } =
          await supabase.storage
            .from("portfolio")
            .upload(path, file, {
              cacheControl: "3600",
              upsert: false,
            });

        if (uploadError) {
          setError(uploadError.message);
          continue;
        }

        const { data } = supabase.storage
          .from("portfolio")
          .getPublicUrl(path);

        if (data.publicUrl) {
          uploadedUrls.push(data.publicUrl);
        }
      }

      if (uploadedUrls.length > 0) {
        onChange([...value, ...uploadedUrls]);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Image upload failed."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function removeImage(url: string) {
    onChange(value.filter((item) => item !== url));
  }

  function makeCover(index: number) {
    const copy = [...value];
    const selected = copy.splice(index, 1)[0];

    onChange([selected, ...copy]);
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {value.map((url, index) => (
          <div
            key={url}
            className="overflow-hidden rounded-xl border border-line bg-white"
          >
            <div className="aspect-[4/5] bg-canvasDeep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Portfolio image ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-2">
              {index === 0 ? (
                <span className="inline-flex rounded-full bg-[#D8B07A]/15 px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-wide text-[#8C632E]">
                  Cover
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => makeCover(index)}
                  className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft hover:text-ink"
                >
                  Make cover
                </button>
              )}

              <button
                type="button"
                onClick={() => removeImage(url)}
                className="mt-2 block font-mono text-[8px] font-bold uppercase tracking-wide text-wine"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <label className="mt-4 flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-canvas p-5 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg shadow-sm">
          +
        </div>

        <p className="mt-3 text-sm font-semibold text-ink">
          Upload hairstyle photos
        </p>

        <p className="mt-1 text-[10.5px] text-soft">
          JPG, PNG or WebP · up to 5MB each
        </p>

        <span className="mt-3 rounded-xl bg-ink px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-wide text-white">
          {uploading ? "Uploading..." : "Choose images"}
        </span>

        <input
          type="file"
          accept="image/*"
          multiple
          disabled={uploading}
          onChange={uploadFiles}
          className="hidden"
        />
      </label>

      {error && (
        <div className="mt-3 rounded-xl border border-wine/20 bg-wine/5 px-3 py-2 text-[11px] text-wine">
          {error}
        </div>
      )}
    </div>
  );
}