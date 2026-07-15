import Link from "next/link";
import { notFound } from "next/navigation";
import { getCarById } from "@/lib/blob-store";
import { Gallery } from "@/components/Gallery";
import { formatMileage, formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = await getCarById(id);

  if (!car) {
    notFound();
  }

  const title = `${car.year ? `${car.year} ` : ""}${car.make} ${car.model}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/#inventory" className="text-sm text-zinc-400 hover:text-white">
        &larr; Back to Inventory
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Gallery images={car.images} alt={title} />
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            {car.status !== "available" && (
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {car.status === "sold" ? "Sold" : "Pending"}
              </span>
            )}
          </div>

          <p className="mt-2 text-3xl font-bold text-red-500">
            {formatPrice(car.price)}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-zinc-900 p-5 text-sm">
            <div>
              <dt className="text-zinc-500">Mileage</dt>
              <dd className="mt-1 font-medium text-white">
                {formatMileage(car.mileage)}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Color</dt>
              <dd className="mt-1 font-medium text-white">{car.color || "—"}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Year</dt>
              <dd className="mt-1 font-medium text-white">{car.year ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Status</dt>
              <dd className="mt-1 font-medium capitalize text-white">
                {car.status}
              </dd>
            </div>
          </dl>

          {car.description && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Description
              </h2>
              <p className="mt-2 whitespace-pre-line text-zinc-300">
                {car.description}
              </p>
            </div>
          )}

          <a
            href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
            className="mt-8 flex w-full items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
          >
            Call {siteConfig.phone} About This Vehicle
          </a>
        </div>
      </div>
    </div>
  );
}
