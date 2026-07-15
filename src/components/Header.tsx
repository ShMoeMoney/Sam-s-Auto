import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Sam's Auto"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full"
            priority
          />
          <span className="hidden text-lg font-semibold tracking-wide text-white sm:block">
            SAM&apos;S <span className="text-red-600">AUTO</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-300">
          <Link href="/#inventory" className="transition-colors hover:text-white">
            Inventory
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-white">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
