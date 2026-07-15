import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-black px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-8">
        <div className="flex flex-col items-center">
          <Image
            src="/images/logo.png"
            alt="Sam's Auto"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full"
            priority
          />
          <h1 className="mt-4 text-xl font-bold text-white">Dealer Login</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Sign in to manage your inventory
          </p>
        </div>

        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
