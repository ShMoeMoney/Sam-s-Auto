export function formatPrice(price: number | null): string {
  if (price === null || price === undefined) return "Call for Price";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number | null): string {
  if (mileage === null || mileage === undefined) return "—";
  return `${new Intl.NumberFormat("en-US").format(mileage)} mi`;
}
