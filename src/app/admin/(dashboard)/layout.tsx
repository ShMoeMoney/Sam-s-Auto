import Image from "next/image";
import Link from "next/link";
import { logout } from "@/lib/actions/auth-actions";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-white/10 bg-zinc-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Sam's Auto"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full"
            />
            <span className="text-base font-semibold text-white">
              Dealer Admin
            </span>
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-zinc-400 hover:text-white">
              View Site
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-full border border-white/15 px-4 py-1.5 text-zinc-300 transition-colors hover:border-red-600 hover:text-white"
              >
                Log Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
