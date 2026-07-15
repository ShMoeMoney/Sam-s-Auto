"use client";

import { useTransition } from "react";
import { deleteCarAction } from "@/lib/actions/car-actions";

export function DeleteCarButton({
  carId,
  carName,
}: {
  carId: string;
  carName: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        if (!confirm(`Delete "${carName}"? This cannot be undone.`)) return;
        startTransition(() => {
          deleteCarAction(carId);
        });
      }}
      className="rounded-lg border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-400 transition-colors hover:border-red-600 hover:text-red-500 disabled:opacity-50"
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
