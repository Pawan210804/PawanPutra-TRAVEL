
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Camera, User, Car } from "lucide-react";

export function Gallery() {
  const ownerImage = PlaceHolderImages.find(img => img.id === "owner-photo");
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith("gallery-") || ["sedan", "suv", "luxury"].includes(img.id));

  return (
    <section id="gallery" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1">Our Showcase</Badge>
          <h2 className="font-headline text-4xl md:text-5xl font-bold">The Faces & <span className="text-primary">Fleet</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">Meet the dedicated team and view the premium vehicles that make every journey special.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Owner Spotlight */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden glass border-primary/20 group">
              <Image 
                src={ownerImage?.imageUrl || ""} 
                alt="Owner of Aaradhya Cabs" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="professional man portrait"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 p-6 glass rounded-xl border-white/10">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <User size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Founder & CEO</span>
                </div>
                <h3 className="font-headline text-2xl font-bold">Mr. Aaradhya Sharma</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  "Our mission is to provide more than just a ride; we aim to deliver an experience of comfort, safety, and reliability for every traveler."
                </p>
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {galleryImages.slice(0, 4).map((img, idx) => (
              <div key={idx} className={`relative rounded-xl overflow-hidden glass border-white/5 group ${idx === 0 ? 'col-span-2 aspect-video' : 'aspect-square'}`}>
                <Image 
                  src={img.imageUrl} 
                  alt={img.description} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-background/80 p-3 rounded-full">
                    <Camera className="text-primary" size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
          {[
            { label: "Fleet Size", value: "25+", icon: Car },
            { label: "Total KMs", value: "1.2M+", icon: Camera },
            { label: "Happy Clients", value: "5000+", icon: User },
            { label: "Years Exp", value: "10+", icon: Badge }
          ].map((stat, idx) => (
            <div key={idx} className="glass-card p-6 text-center space-y-2">
              <div className="text-primary mx-auto w-fit">
                {typeof stat.icon === 'function' ? <stat.icon size={20} /> : null}
              </div>
              <h4 className="text-3xl font-bold font-headline">{stat.value}</h4>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
