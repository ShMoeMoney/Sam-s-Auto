import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/types";
import { formatMileage, formatPrice } from "@/lib/format";

export function CarCard({ car }: { car: Car }) {
  const cover = car.images[0];
  const isSold = car.status === "sold";

  return (
    <Link
      href={`/cars/${car.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all hover:-translate-y-1 hover:border-red-600/50 hover:shadow-xl hover:shadow-red-950/30"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-800">
        {cover ? (
          <Image
            src={cover}
            alt={`${car.year ?? ""} ${car.make} ${car.model}`.trim()}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              isSold ? "grayscale" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.2}
              className="h-16 w-16"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 13l1.5-4.5A2 2 0 0 1 6.4 7h11.2a2 2 0 0 1 1.9 1.5L21 13m-18 0v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-5m-18 0h18M6.5 16.5h.01M17.5 16.5h.01"
              />
            </svg>
          </div>
        )}

        {car.status !== "available" && (
          <div className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {car.status === "sold" ? "Sold" : "Pending"}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-base font-semibold text-white">
          {car.year ? `${car.year} ` : ""}
          {car.make} {car.model}
        </h3>
        <p className="text-sm text-zinc-400">{formatMileage(car.mileage)}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-red-500">
            {formatPrice(car.price)}
          </span>
          <span className="text-xs font-medium text-zinc-500 transition-colors group-hover:text-white">
            View Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
