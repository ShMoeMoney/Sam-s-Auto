import Image from "next/image";
import Link from "next/link";
import { verifySession } from "@/lib/auth/dal";
import { getAllCars } from "@/lib/blob-store";
import { formatMileage } from "@/lib/format";
import { InlinePriceForm } from "@/components/admin/InlinePriceForm";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { DeleteCarButton } from "@/components/admin/DeleteCarButton";

export default async function AdminDashboardPage() {
  await verifySession();
  const cars = await getAllCars();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Inventory</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {cars.length} vehicle{cars.length === 1 ? "" : "s"} listed
          </p>
        </div>
        <Link
          href="/admin/cars/new"
          className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500"
        >
          + Add New Car
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Mileage</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {cars.map((car) => (
              <tr key={car.id} className="bg-zinc-950/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                      {car.images[0] && (
                        <Image
                          src={car.images[0]}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <span className="font-medium text-white">
                      {car.year ? `${car.year} ` : ""}
                      {car.make} {car.model}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-zinc-300">
                  {formatMileage(car.mileage)}
                </td>
                <td className="px-4 py-3">
                  <InlinePriceForm carId={car.id} price={car.price} />
                </td>
                <td className="px-4 py-3">
                  <StatusSelect carId={car.id} status={car.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/cars/${car.id}/edit`}
                      className="rounded-lg border border-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-red-600 hover:text-white"
                    >
                      Edit
                    </Link>
                    <DeleteCarButton
                      carId={car.id}
                      carName={`${car.year ?? ""} ${car.make} ${car.model}`.trim()}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {cars.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                  No cars yet. Click &ldquo;Add New Car&rdquo; to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
