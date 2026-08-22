"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  updateBookingStatus,
  rescheduleBooking,
  completeBooking,
} from "@/lib/admin/bookings/actions";

type Props = {
  bookingId: string;
  status: string;
};

export default function BookingActions({
  bookingId,
  status,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [showReschedule, setShowReschedule] =
    useState(false);

  const [showComplete, setShowComplete] =
    useState(false);

  const [newDate, setNewDate] =
    useState("");

  const [newTime, setNewTime] =
    useState("");

  const [amount, setAmount] =
    useState("");

  async function changeStatus(
    nextStatus:
      | "confirmed"
      | "cancelled"
  ) {
    setError(null);
    setLoading(nextStatus);

    try {
      const result =
        await updateBookingStatus(
          bookingId,
          nextStatus
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not update booking."
        );
        return;
      }

      router.refresh();
    } catch {
      setError(
        "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  }

  async function handleReschedule() {
    setError(null);
    setLoading("reschedule");

    try {
      const result =
        await rescheduleBooking(
          bookingId,
          newDate,
          newTime
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not reschedule booking."
        );
        return;
      }

      setShowReschedule(false);
      router.refresh();
    } catch {
      setError(
        "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  }

  async function handleComplete() {
    const numericAmount =
      Number(amount);

    if (
      Number.isNaN(numericAmount) ||
      numericAmount < 0
    ) {
      setError(
        "Enter the amount Syd earned."
      );
      return;
    }

    setError(null);
    setLoading("complete");

    try {
      const result =
        await completeBooking(
          bookingId,
          numericAmount
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not complete booking."
        );
        return;
      }

      setShowComplete(false);
      router.refresh();
    } catch {
      setError(
        "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  }

  const isCompleted =
    status === "completed";

  const isCancelled =
    status === "cancelled";

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
        Booking management
      </p>

      <h3 className="mt-1 font-display text-xl font-semibold text-ink">
        Actions
      </h3>

      {error && (
        <div className="mt-4 rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-[12px] text-wine">
          {error}
        </div>
      )}

      {!isCompleted &&
        !isCancelled && (
          <div className="mt-5 flex flex-wrap gap-2">
            {(status === "requested" ||
              status === "pending") && (
              <button
                type="button"
                disabled={
                  loading !== null
                }
                onClick={() =>
                  changeStatus(
                    "confirmed"
                  )
                }
                className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white hover:bg-wine disabled:opacity-50"
              >
                {loading === "confirmed"
                  ? "Updating..."
                  : "Confirm booking"}
              </button>
            )}

            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() =>
                setShowReschedule(
                  !showReschedule
                )
              }
              className="rounded-xl border border-line bg-white px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-ink"
            >
              Reschedule
            </button>

            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() =>
                setShowComplete(
                  !showComplete
                )
              }
              className="rounded-xl bg-[#3E6B4A] px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white disabled:opacity-50"
            >
              Complete service
            </button>

            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() => {
                const confirmed =
                  window.confirm(
                    "Cancel this booking?"
                  );

                if (confirmed) {
                  changeStatus(
                    "cancelled"
                  );
                }
              }}
              className="rounded-xl border border-wine/30 bg-white px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-wine hover:bg-wine hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        )}

      {showReschedule && (
        <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
          <p className="text-sm font-semibold text-ink">
            New appointment
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              type="date"
              value={newDate}
              onChange={(e) =>
                setNewDate(
                  e.target.value
                )
              }
              className={inputClass}
            />

            <input
              type="time"
              value={newTime}
              onChange={(e) =>
                setNewTime(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </div>

          <button
            type="button"
            disabled={
              loading !== null
            }
            onClick={
              handleReschedule
            }
            className="mt-3 rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white disabled:opacity-50"
          >
            {loading ===
            "reschedule"
              ? "Saving..."
              : "Save new date"}
          </button>
        </div>
      )}

      {showComplete && (
        <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
          <p className="text-sm font-semibold text-ink">
            Complete service
          </p>

          <p className="mt-1 text-[10.5px] leading-4 text-soft">
            Enter how much Syd
            earned from this
            appointment.
          </p>

          <div className="mt-3 max-w-xs">
            <label className="mb-1.5 block font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
              Amount earned (₦)
            </label>

            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
              placeholder="25000"
              className={inputClass}
            />
          </div>

          <button
            type="button"
            disabled={
              loading !== null
            }
            onClick={
              handleComplete
            }
            className="mt-3 rounded-xl bg-[#3E6B4A] px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white disabled:opacity-50"
          >
            {loading ===
            "complete"
              ? "Saving..."
              : "Complete booking"}
          </button>
        </div>
      )}

      {(isCompleted ||
        isCancelled) && (
        <p className="mt-5 text-[12px] text-soft">
          This booking is{" "}
          <strong className="capitalize text-ink">
            {status}
          </strong>
          .
        </p>
      )}
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-ink outline-none transition focus:border-wine";