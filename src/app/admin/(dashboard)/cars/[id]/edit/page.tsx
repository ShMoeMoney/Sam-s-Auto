import { notFound } from "next/navigation";
import { verifySession } from "@/lib/auth/dal";
import { getCarById } from "@/lib/blob-store";
import { updateCarAction } from "@/lib/actions/car-actions";
import { CarForm } from "@/components/admin/CarForm";

export default async function EditCarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;
  const car = await getCarById(id);

  if (!car) {
    notFound();
  }

  const boundAction = updateCarAction.bind(null, car.id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">
        Edit {car.year ? `${car.year} ` : ""}
        {car.make} {car.model}
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Update details, price, or photos for this vehicle.
      </p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-white/10 bg-zinc-900 p-6">
        <CarForm car={car} action={boundAction} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
