import { Navbar } from "@/components/navbar";
import { ShieldCheck, Clock, Award, Star } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Toaster } from "@/components/ui/toaster";
import dynamic from "next/dynamic";

// ⚡ Bolt Optimization: Lazy load heavy components below the fold
// This reduces the initial JavaScript payload by code-splitting these sections.
// Expected Impact: Faster initial page load (FCP/LCP) and lower Time to Interactive (TTI) since the browser only parses/executes this JS when needed.
const FleetShowcase = dynamic(() => import("@/components/fleet-showcase").then(mod => mod.FleetShowcase));
const BookingSystem = dynamic(() => import("@/components/booking-system").then(mod => mod.BookingSystem));
const Gallery = dynamic(() => import("@/components/gallery").then(mod => mod.Gallery));
const AITravelPlanner = dynamic(() => import("@/components/ai-travel-planner").then(mod => mod.AITravelPlanner));
const InquiryForm = dynamic(() => import("@/components/inquiry-form").then(mod => mod.InquiryForm));

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <main className="min-h-screen relative">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImage?.imageUrl && (
            <Image 
              src={heroImage.imageUrl} 
              alt="City night" 
              fill 
              className="object-cover opacity-30 scale-105"
              priority
              data-ai-hint="city night background"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex text-primary">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Top Rated Service in India</span>
          </div>

          <h1 className="font-headline text-5xl md:text-8xl font-bold leading-[1.1] tracking-tight">
            Your Premium <br />
            <span className="text-gradient font-body italic">Travel Partner</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed">
            Experience the gold standard of cab services. Seamless bookings, expert drivers, and a fleet that redefines comfort.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 pt-8 opacity-70">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary" size={24} />
              <span className="text-sm font-semibold">Safe & Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-primary" size={24} />
              <span className="text-sm font-semibold">24/7 Availability</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-primary" size={24} />
              <span className="text-sm font-semibold">Luxury Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Showcase Section */}
      <FleetShowcase />

      {/* Booking System Section */}
      <BookingSystem />

      {/* Gallery Section */}
      <Gallery />

      {/* AI Travel Planner Section */}
      <AITravelPlanner />

      {/* Inquiry Form Section */}
      <InquiryForm />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 glass">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="font-headline text-xl font-bold">
              Aaradhya <span className="text-primary">Cabs</span>
            </span>
            <span className="text-xs text-muted-foreground ml-4">© 2024 All Rights Reserved.</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
          </div>
          
          <div className="flex gap-4">
            <div className="h-8 w-8 rounded-full glass flex items-center justify-center hover:bg-primary/20 cursor-pointer text-white">
              <span className="sr-only">Social</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </div>
            <div className="h-8 w-8 rounded-full glass flex items-center justify-center hover:bg-primary/20 cursor-pointer text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259 0 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </div>
          </div>
        </div>
      </footer>
      <Toaster />
    </main>
  );
}
