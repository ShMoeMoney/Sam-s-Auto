import Image from "next/image";
import { getAllCars } from "@/lib/blob-store";
import { CarCard } from "@/components/CarCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cars = await getAllCars();

  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        <Image
          src="/cars/seed-buick-enclave/07.jpg"
          alt="Featured vehicle at Sam's Auto"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <Image
            src="/images/logo.png"
            alt="Sam's Auto"
            width={96}
            height={96}
            className="mb-6 h-20 w-20 rounded-full sm:h-24 sm:w-24"
            priority
          />
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Quality Pre-Owned Vehicles.
            <span className="block text-red-600">Honest Prices.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-300">
            Every vehicle on our lot is inspected, priced fairly, and ready to
            drive home today.
          </p>
          <a
            href="#inventory"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
          >
            View Inventory
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-4 w-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      <section id="inventory" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">Current Inventory</h2>
            <p className="mt-1 text-zinc-400">
              {cars.length} vehicle{cars.length === 1 ? "" : "s"} available
            </p>
          </div>
        </div>

        {cars.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 py-24 text-center text-zinc-500">
            New inventory coming soon. Check back shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
