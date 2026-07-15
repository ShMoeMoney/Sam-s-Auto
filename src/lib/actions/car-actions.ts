"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/dal";
import {
  createCar,
  deleteCar,
  getCarById,
  updateCar,
  uploadCarImages,
} from "@/lib/blob-store";
import type { CarInput, CarStatus } from "@/lib/types";

export type CarFormState = { error?: string } | undefined;

const carSchema = z.object({
  make: z.string().trim().min(1, "Make is required"),
  model: z.string().trim().min(1, "Model is required"),
  year: z.coerce.number().int().min(1900).max(2100).nullable().optional(),
  price: z.coerce.number().nonnegative().nullable().optional(),
  mileage: z.coerce.number().int().nonnegative().nullable().optional(),
  color: z.string().trim().optional().default(""),
  description: z.string().trim().optional().default(""),
  status: z.enum(["available", "pending", "sold"]),
  featured: z.boolean().optional().default(false),
});

function emptyToNull(value: FormDataEntryValue | null): string | null {
  const str = String(value ?? "").trim();
  return str === "" ? null : str;
}

function parseCarForm(formData: FormData) {
  const raw = {
    make: String(formData.get("make") ?? ""),
    model: String(formData.get("model") ?? ""),
    year: emptyToNull(formData.get("year")),
    price: emptyToNull(formData.get("price")),
    mileage: emptyToNull(formData.get("mileage")),
    color: String(formData.get("color") ?? ""),
    description: String(formData.get("description") ?? ""),
    status: String(formData.get("status") ?? "available"),
    featured: formData.get("featured") === "on",
  };

  return carSchema.safeParse(raw);
}

async function assertAdmin() {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return { error: "You must be logged in as an admin to do that." };
  }
  return null;
}

export async function createCarAction(
  _prevState: CarFormState,
  formData: FormData
): Promise<CarFormState> {
  const denied = await assertAdmin();
  if (denied) return denied;

  const parsed = parseCarForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form data." };
  }

  const input: CarInput = {
    make: parsed.data.make,
    model: parsed.data.model,
    year: parsed.data.year ?? null,
    price: parsed.data.price ?? null,
    mileage: parsed.data.mileage ?? null,
    color: parsed.data.color,
    description: parsed.data.description,
    status: parsed.data.status as CarStatus,
    featured: parsed.data.featured,
  };

  const files = formData
    .getAll("images")
    .filter((v): v is File => v instanceof File);

  // Create the car first so uploaded images can be namespaced under its id.
  const car = await createCar(input, []);
  const imageUrls = await uploadCarImages(car.id, files);
  if (imageUrls.length > 0) {
    await updateCar(car.id, {}, imageUrls);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateCarAction(
  carId: string,
  _prevState: CarFormState,
  formData: FormData
): Promise<CarFormState> {
  const denied = await assertAdmin();
  if (denied) return denied;

  const existing = await getCarById(carId);
  if (!existing) {
    return { error: "Car not found." };
  }

  const parsed = parseCarForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid form data." };
  }

  const keepImages = formData.getAll("keepImages").map(String);
  const newFiles = formData
    .getAll("images")
    .filter((v): v is File => v instanceof File);
  const newImageUrls = await uploadCarImages(carId, newFiles);
  const images = [...keepImages, ...newImageUrls];

  const input: CarInput = {
    make: parsed.data.make,
    model: parsed.data.model,
    year: parsed.data.year ?? null,
    price: parsed.data.price ?? null,
    mileage: parsed.data.mileage ?? null,
    color: parsed.data.color,
    description: parsed.data.description,
    status: parsed.data.status as CarStatus,
    featured: parsed.data.featured,
  };

  await updateCar(carId, input, images);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/cars/${carId}`);
  redirect("/admin");
}

export async function deleteCarAction(carId: string) {
  const denied = await assertAdmin();
  if (denied) throw new Error(denied.error);

  await deleteCar(carId);

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updatePriceAction(carId: string, formData: FormData) {
  const denied = await assertAdmin();
  if (denied) throw new Error(denied.error);

  const priceValue = emptyToNull(formData.get("price"));
  const price = priceValue === null ? null : Number(priceValue);

  await updateCar(carId, { price: price ?? null });

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/cars/${carId}`);
}

export async function updateStatusAction(carId: string, status: CarStatus) {
  const denied = await assertAdmin();
  if (denied) throw new Error(denied.error);

  await updateCar(carId, { status });

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/cars/${carId}`);
}
