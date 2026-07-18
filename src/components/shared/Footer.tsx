import { Mail, MessageCircle, PackageSearch, Phone } from "lucide-react";
import Link from "next/link";
import { LiveCounter } from "@/components/LiveCounter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background py-8 md:py-10 relative z-10 px-4 border-t border-border">
      <div className="container mx-auto px-4 md:px-0 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="hover:opacity-80 transition-opacity cursor-pointer flex items-center shrink-0"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-linear-to-br from-primary to-blue-500 text-white shadow-lg shadow-primary/20">
            <PackageSearch className="w-6 h-6" strokeWidth={2.5} />
          </div>
        </Link>

        {/* Contact Info (Middle) */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 lg:gap-x-8 gap-y-4 text-slate-500 text-sm font-medium order-2 lg:order-0">
          <Link
            href="/contact"
            className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message Us</span>
          </Link>
          <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
            <Mail className="w-4 h-4" />
            <span>hello@parcelkothay.com</span>
          </div>
          <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
            <Phone className="w-4 h-4" />
            <span>+1 234 567 890</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center lg:items-end gap-3 order-3 lg:order-0 text-center lg:text-right shrink-0">
          <div className="text-slate-400 text-xs sm:text-sm font-medium tracking-wide">
            &copy; {currentYear} ParcelKothay. All rights reserved.
          </div>
          <LiveCounter />
        </div>
      </div>
    </footer>
  );
}
