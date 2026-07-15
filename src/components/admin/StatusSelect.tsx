"use client";

import { useTransition } from "react";
import { updateStatusAction } from "@/lib/actions/car-actions";
import type { CarStatus } from "@/lib/types";

export function StatusSelect({
  carId,
  status,
}: {
  carId: string;
  status: CarStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      defaultValue={status}
      disabled={isPending}
      onChange={(e) => {
        const next = e.target.value as CarStatus;
        startTransition(() => {
          updateStatusAction(carId, next);
        });
      }}
      className="rounded-lg border border-white/10 bg-zinc-800 px-2 py-1 text-sm text-white disabled:opacity-50"
    >
      <option value="available">Available</option>
      <option value="pending">Pending</option>
      <option value="sold">Sold</option>
    </select>
  );
}
