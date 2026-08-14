
"use client";

import Image from "next/image";
import { Users, Briefcase, Zap, Car } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface VehicleProps {
  id: string;
  name: string;
  type: string;
  seats: number;
  luggage: number;
  pricePerKm: number;
  imageUrl: string;
  imageHint: string;
  selected?: boolean;
  onSelect: (id: string) => void;
}

export function VehicleCard({ id, name, type, seats, luggage, pricePerKm, imageUrl, imageHint, selected, onSelect }: VehicleProps) {
  return (
    <Card className={`glass-card overflow-hidden transition-all duration-300 ${selected ? 'ring-2 ring-primary border-primary/50 scale-[1.02]' : ''}`}>
      <div className="relative h-48 w-full">
        {imageUrl ? (
          <>
            {/* ⚡ Bolt: Adding sizes attribute for optimized image loading and to prevent downloading full-resolution images on smaller screens */}
            <Image
              src={imageUrl}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              data-ai-hint={imageHint}
            />
          </>
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Car className="text-muted-foreground opacity-20" size={48} />
          </div>
        )}
        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground font-semibold">
          ₹{pricePerKm}/km
        </Badge>
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-xl">{name}</CardTitle>
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">{type}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users size={16} className="text-primary" />
            <span>{seats} Seats</span>
          </div>
          <div className="flex items-center gap-1">
            <Briefcase size={16} className="text-primary" />
            <span>{luggage} Bags</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={16} className="text-primary" />
            <span>AC</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={() => onSelect(id)} 
          variant={selected ? "default" : "secondary"}
          className="w-full rounded-full font-bold"
        >
          {selected ? "Selected" : "Select Vehicle"}
        </Button>
      </CardFooter>
    </Card>
  );
}
