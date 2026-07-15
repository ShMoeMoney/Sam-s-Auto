export type CarStatus = "available" | "pending" | "sold";

export type Car = {
  id: string;
  make: string;
  model: string;
  year: number | null;
  price: number | null;
  mileage: number | null;
  color: string;
  description: string;
  images: string[];
  status: CarStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CarInput = {
  make: string;
  model: string;
  year: number | null;
  price: number | null;
  mileage: number | null;
  color: string;
  description: string;
  status: CarStatus;
  featured: boolean;
};
