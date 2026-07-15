import { verifySession } from "@/lib/auth/dal";
import { createCarAction } from "@/lib/actions/car-actions";
import { CarForm } from "@/components/admin/CarForm";

export default async function NewCarPage() {
  await verifySession();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Add New Car</h1>
      <p className="mt-1 text-sm text-zinc-400">
        Fill in the details below to list a new vehicle.
      </p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-white/10 bg-zinc-900 p-6">
        <CarForm action={createCarAction} submitLabel="Add Car" />
      </div>
    </div>
  );
}
