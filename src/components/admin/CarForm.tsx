"use client";

import Image from "next/image";
import { useActionState } from "react";
import type { Car } from "@/lib/types";
import type { CarFormState } from "@/lib/actions/car-actions";

type CarFormAction = (
  state: CarFormState,
  formData: FormData
) => Promise<CarFormState>;

export function CarForm({
  car,
  action,
  submitLabel,
}: {
  car?: Car;
  action: CarFormAction;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  const inputClass =
    "mt-1 w-full rounded-lg border border-white/10 bg-zinc-800 px-3 py-2 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none";
  const labelClass = "block text-sm font-medium text-zinc-300";

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Make</label>
          <input
            name="make"
            required
            defaultValue={car?.make}
            placeholder="Buick"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Model</label>
          <input
            name="model"
            required
            defaultValue={car?.model}
            placeholder="Enclave Avenir"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Year</label>
          <input
            name="year"
            type="number"
            defaultValue={car?.year ?? ""}
            placeholder="2022"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input
            name="color"
            defaultValue={car?.color}
            placeholder="White"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Price (USD, leave blank for &ldquo;Call for Price&rdquo;)</label>
          <input
            name="price"
            type="number"
            min={0}
            defaultValue={car?.price ?? ""}
            placeholder="24999"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Mileage</label>
          <input
            name="mileage"
            type="number"
            min={0}
            defaultValue={car?.mileage ?? ""}
            placeholder="28450"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select
            name="status"
            defaultValue={car?.status ?? "available"}
            className={inputClass}
          >
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="sold">Sold</option>
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={car?.featured ?? false}
              className="h-4 w-4 rounded border-white/20 bg-zinc-800 text-red-600 focus:ring-red-600"
            />
            Feature this vehicle first
          </label>
        </div>
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          name="description"
          rows={5}
          defaultValue={car?.description}
          placeholder="Tell buyers about this vehicle's condition, features, and history…"
          className={inputClass}
        />
      </div>

      {car && car.images.length > 0 && (
        <div>
          <label className={labelClass}>Current Photos</label>
          <p className="mt-1 text-xs text-zinc-500">
            Uncheck a photo to remove it when you save.
          </p>
          <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {car.images.map((src) => (
              <label key={src} className="group relative block cursor-pointer">
                <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-zinc-800">
                  <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                </div>
                <input
                  type="checkbox"
                  name="keepImages"
                  value={src}
                  defaultChecked
                  className="absolute right-1.5 top-1.5 h-4 w-4 rounded border-white/30 bg-black/60 text-red-600 focus:ring-red-600"
                />
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className={labelClass}>
          {car ? "Add More Photos" : "Photos"}
        </label>
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-800 px-3 py-2 text-sm text-zinc-300 file:mr-3 file:rounded-full file:border-0 file:bg-red-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
      </div>

      {state?.error && (
        <p className="rounded-lg bg-red-950/50 px-3 py-2 text-sm text-red-400">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
