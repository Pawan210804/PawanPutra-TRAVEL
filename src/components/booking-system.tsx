
"use client";

import { useState, useMemo, useEffect } from "react";
import { MapPin, Calendar, Clock, ArrowRightLeft, Plane, Map, ChevronRight, CheckCircle2, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "./vehicle-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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

export function BookingSystem() {
  const [tripType, setTripType] = useState("one-way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("12:00");
  const [selectedVehicle, setSelectedVehicle] = useState(FLEET[0].id);
  const [step, setStep] = useState(1);
  const [isEstimated, setIsEstimated] = useState(false);

  const vehicle = FLEET.find(v => v.id === selectedVehicle);

  const estimatedFare = useMemo(() => {
    if (!vehicle) return 0;
    // Simple mock calculation logic
    const baseKm = tripType === 'round-trip' ? 150 : 50;
    const factor = tripType === 'airport-transfer' ? 1.5 : 1;
    return baseKm * vehicle.pricePerKm * factor;
  }, [tripType, vehicle]);

  const handleBookNow = () => {
    setStep(3);
  };

  return (
    <section id="booking" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Book Your <span className="text-primary">Ride</span></h2>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body">Transparent pricing, premium vehicles, and expert drivers at your doorstep.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Booking Form Side */}
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="one-way" className="w-full" onValueChange={setTripType}>
            <TabsList className="grid w-full grid-cols-4 glass h-auto p-1 mb-8">
              <TabsTrigger value="one-way" className="flex items-center gap-2 py-3 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                <MapPin size={16} /> One Way
              </TabsTrigger>
              <TabsTrigger value="round-trip" className="flex items-center gap-2 py-3 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                <ArrowRightLeft size={16} /> Round Trip
              </TabsTrigger>
              <TabsTrigger value="local" className="flex items-center gap-2 py-3 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                <Map size={16} /> Local
              </TabsTrigger>
              <TabsTrigger value="airport-transfer" className="flex items-center gap-2 py-3 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                <Plane size={16} /> Airport
              </TabsTrigger>
            </TabsList>

            <Card className="glass border-0 overflow-visible">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold uppercase tracking-wider text-primary">Pickup Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-muted-foreground" size={18} />
                      <Input 
                        placeholder="Enter pickup city/point" 
                        className="pl-10 h-12 glass border-white/10"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold uppercase tracking-wider text-primary">Drop Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-muted-foreground" size={18} />
                      <Input 
                        placeholder="Enter destination" 
                        className="pl-10 h-12 glass border-white/10"
                        value={drop}
                        onChange={(e) => setDrop(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold uppercase tracking-wider text-primary">Travel Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full h-12 pl-3 text-left font-normal glass border-white/10",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold uppercase tracking-wider text-primary">Pickup Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 text-muted-foreground" size={18} />
                      <Input 
                        type="time" 
                        className="pl-10 h-12 glass border-white/10" 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <Button 
                    className="rounded-full px-8 py-6 text-lg font-bold transition-all hover:scale-105 active:scale-95"
                    disabled={!pickup || !drop}
                    onClick={() => setIsEstimated(true)}
                  >
                    Check Estimates
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Tabs>

          {/* Vehicle Showcase */}
          <div className="space-y-6 pt-12" id="fleet">
            <h3 className="font-headline text-3xl font-bold">Select Your <span className="text-primary">Comfort</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
        </div>

        {/* Fare Estimate Side */}
        <div className="space-y-8">
          <Card className="glass border-primary/20 sticky top-32 overflow-hidden">
            <div className="bg-primary/10 py-6 px-8 border-b border-primary/20">
              <h3 className="font-headline text-2xl font-bold">Booking <span className="text-primary">Summary</span></h3>
            </div>
            <CardContent className="p-8 space-y-6">
              {!isEstimated ? (
                <div className="text-center py-12 text-muted-foreground italic">
                  Complete trip details to see fare estimation...
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Trip Type</span>
                      <span className="font-bold uppercase">{tripType.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Vehicle</span>
                      <span className="font-bold">{vehicle?.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Route</span>
                      <span className="font-bold text-right">{pickup} → {drop}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-bold">{date ? format(date, "dd MMM") : ''} at {time}</span>
                    </div>
                  </div>

                  <hr className="border-white/10" />

                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-muted-foreground">Estimated Fare</span>
                      <span className="text-3xl font-bold text-primary">₹{estimatedFare}*</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic">
                      *Toll, parking, and state taxes extra as per actuals.
                    </p>
                  </div>

                  <Button className="w-full rounded-full py-6 text-lg font-bold" onClick={handleBookNow}>
                    Confirm Booking
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {step === 3 && (
            <Card className="glass border-green-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardContent className="p-8 text-center space-y-4">
                <CheckCircle2 size={64} className="text-green-500 mx-auto" />
                <h4 className="font-headline text-2xl font-bold">Trip Confirmed!</h4>
                <p className="text-sm text-muted-foreground">Our representative will call you shortly to confirm the driver details.</p>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 rounded-full text-xs">
                    <FileText size={14} className="mr-2" /> Download
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-full text-xs">
                    Share Link
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
