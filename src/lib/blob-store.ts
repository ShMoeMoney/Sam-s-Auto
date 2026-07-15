import "server-only";
import { get, put } from "@vercel/blob";
import type { Car, CarInput } from "./types";

const CARS_KEY = "data/cars.json";

const SEED_CARS: Car[] = [
  {
    id: "seed-buick-enclave-2022",
    make: "Buick",
    model: "Enclave Avenir",
    year: 2022,
    price: 34999,
    mileage: 28450,
    color: "White",
    description:
      "Certified pre-owned 2022 Buick Enclave Avenir. Loaded with premium features including leather heated/ventilated seats, panoramic sunroof, adaptive cruise control, and a best-in-class 3-row seating layout. Clean history, dealership serviced, and ready for its next family road trip.",
    images: [
      "/cars/seed-buick-enclave/07.jpg",
      "/cars/seed-buick-enclave/01.jpg",
      "/cars/seed-buick-enclave/02.jpg",
      "/cars/seed-buick-enclave/03.jpg",
      "/cars/seed-buick-enclave/04.jpg",
      "/cars/seed-buick-enclave/05.jpg",
      "/cars/seed-buick-enclave/06.jpg",
      "/cars/seed-buick-enclave/08.jpg",
      "/cars/seed-buick-enclave/09.jpg",
    ],
    status: "available",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function readRaw(): Promise<Car[] | null> {
  // Stored as a private blob and read with useCache:false so every read
  // hits origin storage directly. Vercel Blob's public CDN clamps
  // cache-control to a 60s minimum and ignores query strings for
  // cache-busting, and useCache:false is only honored for private blobs -
  // so this is the only reliable way to always see the latest write.
  const result = await get(CARS_KEY, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200) return null;

  const text = await new Response(result.stream).text();
  return JSON.parse(text) as Car[];
}

async function writeRaw(cars: Car[]): Promise<void> {
  await put(CARS_KEY, JSON.stringify(cars, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export async function getAllCars(): Promise<Car[]> {
  let cars = await readRaw();
  if (cars === null) {
    cars = SEED_CARS;
    await writeRaw(cars);
  }
  return [...cars].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export async function getCarById(id: string): Promise<Car | null> {
  const cars = await getAllCars();
  return cars.find((c) => c.id === id) ?? null;
}

export async function createCar(input: CarInput, images: string[]): Promise<Car> {
  const cars = (await readRaw()) ?? [];
  const now = new Date().toISOString();
  const car: Car = {
    id: crypto.randomUUID(),
    ...input,
    images,
    createdAt: now,
    updatedAt: now,
  };
  cars.push(car);
  await writeRaw(cars);
  return car;
}

export async function updateCar(
  id: string,
  input: Partial<CarInput>,
  images?: string[]
): Promise<Car | null> {
  const cars = (await readRaw()) ?? [];
  const idx = cars.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const updated: Car = {
    ...cars[idx],
    ...input,
    images: images ?? cars[idx].images,
    updatedAt: new Date().toISOString(),
  };
  cars[idx] = updated;
  await writeRaw(cars);
  return updated;
}

export async function deleteCar(id: string): Promise<void> {
  const cars = (await readRaw()) ?? [];
  await writeRaw(cars.filter((c) => c.id !== id));
}

export async function uploadCarImages(
  carId: string,
  files: File[]
): Promise<string[]> {
  const mediaToken = process.env.MEDIA_BLOB_READ_WRITE_TOKEN;
  const uploads = files
    .filter((f) => f.size > 0)
    .map(async (file) => {
      const blob = await put(`cars/${carId}/${crypto.randomUUID()}-${file.name}`, file, {
        access: "public",
        token: mediaToken,
      });
      return blob.url;
    });
  return Promise.all(uploads);
}
