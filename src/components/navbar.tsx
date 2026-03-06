
"use client";

import Link from "next/link";
import { Car, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-white/10">
      <div className="flex items-center gap-2">
        <div className="bg-primary p-2 rounded-lg">
          <Car className="text-primary-foreground" size={24} />
        </div>
        <span className="font-headline text-2xl font-bold tracking-tight">
          Aaradhya <span className="text-primary">Cabs</span>
        </span>
      </div>
      
      <div className="hidden lg:flex items-center gap-8 font-body font-medium">
        <Link href="#home" className="hover:text-primary transition-colors">Home</Link>
        <Link href="#booking" className="hover:text-primary transition-colors">Book Now</Link>
        <Link href="#gallery" className="hover:text-primary transition-colors">Gallery</Link>
        <Link href="#fleet" className="hover:text-primary transition-colors">Our Fleet</Link>
        <Link href="#ai-travel" className="hover:text-primary transition-colors">Travel Planner</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link href="tel:+919650473759">
          <Button variant="outline" className="hidden sm:flex gap-2 rounded-full border-primary/50 hover:bg-primary/10">
            <Phone size={16} />
            +91 96504 73759
          </Button>
        </Link>
        <Button className="rounded-full px-6 font-semibold">
          Book Taxi
        </Button>
      </div>
    </nav>
  );
}
