import Link from "next/link";
import { PackageSearch } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-500 text-white shadow-lg shadow-primary/20">
            <PackageSearch className="w-6 h-6" strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-xl tracking-tight hidden sm:block text-foreground">
            Parcel<span className="text-primary">Kothay</span>
          </span>
        </Link>

        {/* Navigation Links - Single Focus */}
        <div className="flex items-center gap-8 text-sm font-semibold text-primary">
          <Link href="/" className="transition-colors hover:text-primary/80">
            Track Parcel
          </Link>
        </div>

      </div>
    </nav>
  );
}
