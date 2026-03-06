
"use client";

import { useState } from "react";
import { VehicleCard } from "./vehicle-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const FLEET = [
  {
    id: "sedan",
    name: "Swift Dzire / Etios",
    type: "Sedan",
    seats: 4,
    luggage: 2,
    pricePerKm: 15,
    imageUrl: PlaceHolderImages.find(img => img.id === "sedan")?.imageUrl || "",
    imageHint: "silver sedan car"
  },
  {
    id: "suv",
    name: "Innova Crysta / Ertiga",
    type: "SUV",
    seats: 7,
    luggage: 4,
    pricePerKm: 22,
    imageUrl: PlaceHolderImages.find(img => img.id === "suv")?.imageUrl || "",
    imageHint: "black suv car"
  },
  {
    id: "luxury",
    name: "Mercedes / Audi",
    type: "Luxury",
    seats: 4,
    luggage: 3,
    pricePerKm: 45,
    imageUrl: PlaceHolderImages.find(img => img.id === "luxury")?.imageUrl || "",
    imageHint: "luxury car white"
  }
];

export function FleetShowcase() {
  const [selectedVehicle, setSelectedVehicle] = useState(FLEET[0].id);

  return (
    <section id="fleet" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1">Our Premium Fleet</Badge>
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Select Your <span className="text-primary">Comfort</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">Choose from our wide range of well-maintained vehicles for a safe and luxurious journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLEET.map(v => (
            <VehicleCard 
              key={v.id} 
              {...v} 
              selected={selectedVehicle === v.id}
              onSelect={setSelectedVehicle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
