"use client";

import {
  useState,
  useTransition,
} from "react";

import {
  submitReview,
} from "@/app/actions/reviews";

export default function ReviewForm({
  token,
  customerName,
  serviceName,
}: {
  token: string;
  customerName: string;
  serviceName: string;
}) {
  const [rating, setRating] =
    useState(0);

  const [comment, setComment] =
    useState("");

  const [error, setError] =
    useState<string | null>(
      null
    );

  const [submitted, setSubmitted] =
    useState(false);

  const [
    pending,
    startTransition,
  ] = useTransition();

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);

    if (rating < 1) {
      setError(
        "Please choose a star rating."
      );
      return;
    }

    startTransition(
      async () => {
        const result =
          await submitReview(
            token,
            rating,
            comment
          );

        if (!result.success) {
          setError(
            result.error
          );
          return;
        }

        setSubmitted(true);
      }
    );
  }

  if (submitted) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-canvas px-5">
        <div className="max-w-md text-center">
          <div className="eyebrow text-wine">
            Syd Braids
          </div>

          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
            Thank you.
          </h1>

          <p className="mt-4 text-sm leading-6 text-soft">
            Your review has been submitted and will appear after it has been reviewed.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-canvas px-5 py-14">
      <div className="mx-auto max-w-xl">
        <p className="eyebrow text-wine">
          Syd Braids
        </p>

        <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink">
          How was your experience?
        </h1>

        <p className="mt-4 text-sm leading-6 text-soft">
          Hi {customerName}. Thank you for trusting Syd with {serviceName}.
        </p>

        <form
          onSubmit={
            handleSubmit
          }
          className="mt-8 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-7"
        >
          <label className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
            Your rating
          </label>

          <div className="mt-3 flex gap-2">
            {[1, 2, 3, 4, 5].map(
              (star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() =>
                    setRating(star)
                  }
                  className={`text-3xl transition ${
                    star <= rating
                      ? "text-[#B98545]"
                      : "text-line"
                  }`}
                  aria-label={`${star} stars`}
                >
                  ★
                </button>
              )
            )}
          </div>

          <label className="mt-7 block">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
              Tell us about your experience
            </span>

            <textarea
              required
              rows={6}
              value={comment}
              onChange={(e) =>
                setComment(
                  e.target.value
                )
              }
              placeholder="What did you like about your experience with Syd?"
              className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm leading-6 text-ink outline-none transition focus:border-wine focus:bg-white"
            />
          </label>

          {error && (
            <p className="mt-4 text-sm text-wine">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-6 w-full rounded-xl bg-ink px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
          >
            {pending
              ? "Submitting..."
              : "Submit review"}
          </button>
        </form>
      </div>
    </main>
  );
}