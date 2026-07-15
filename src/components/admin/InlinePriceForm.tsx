"use client";

import { useTransition } from "react";
import { updatePriceAction } from "@/lib/actions/car-actions";

export function InlinePriceForm({
  carId,
  price,
}: {
  carId: string;
  price: number | null;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(() => {
          updatePriceAction(carId, formData);
        });
      }}
      className="flex items-center gap-1.5"
    >
      <span className="text-zinc-500">$</span>
      <input
        type="number"
        name="price"
        min={0}
        step={1}
        defaultValue={price ?? ""}
        placeholder="Call"
        className="w-24 rounded-lg border border-white/10 bg-zinc-800 px-2 py-1 text-sm text-white"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
      >
        {isPending ? "…" : "Save"}
      </button>
    </form>
  );
}
