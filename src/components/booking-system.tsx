
"use client";

import { useState, useMemo, useEffect } from "react";
import { MapPin, Calendar, Clock, ArrowRightLeft, Plane, Map, CheckCircle2, User, Phone, Mail, Loader2, Calculator, Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitBookingInquiry } from "@/app/actions/booking";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const FLEET = [
  {
    id: "sedan",
    name: "Swift Dzire / Etios",
    pricePerKm: 15,
  },
  {
    id: "suv",
    name: "Innova Crysta / Ertiga",
    pricePerKm: 22,
  },
  {
    id: "luxury",
    name: "Mercedes / Audi",
    pricePerKm: 45,
  }
];

export function BookingSystem() {
  const { toast } = useToast();
  const [tripType, setTripType] = useState("one-way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("12:00");
  const [selectedVehicle, setSelectedVehicle] = useState(FLEET[0].id);
  const [isEstimating, setIsEstimating] = useState(false);
  const [isEstimated, setIsEstimated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [distance, setDistance] = useState(0);
  const [step, setStep] = useState(1); // 1: Details, 2: Customer Info, 3: Success

  // Customer state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const vehicle = FLEET.find(v => v.id === selectedVehicle);

  const handleCalculateFare = () => {
    if (!pickup || !drop) {
      toast({
        title: "Incomplete Details",
        description: "Please enter both pickup and drop locations.",
        variant: "destructive",
      });
      return;
    }

    setIsEstimating(true);
    
    // Simulate distance calculation
    setTimeout(() => {
      let mockDistance = 0;
      const p = pickup.toLowerCase();
      const d = drop.toLowerCase();

      // Simple logic for common local pairs (like Delhi-Rohini)
      if ((p.includes("delhi") && d.includes("rohini")) || (p.includes("rohini") && d.includes("delhi"))) {
        mockDistance = 25; // More realistic for Delhi-Rohini
      } else if (tripType === 'local') {
        mockDistance = Math.floor(Math.random() * 40) + 10; // Shorter distance for local
      } else if (tripType === 'airport-transfer') {
        mockDistance = Math.floor(Math.random() * 30) + 20; // Moderate for airport
      } else {
        mockDistance = Math.floor(Math.random() * 300) + 50; // Larger for one-way/round-trip
      }

      setDistance(mockDistance);
      setIsEstimated(true);
      setIsEstimating(false);
      
      toast({
        title: "Distance Calculated",
        description: `Estimated distance: ${mockDistance} km.`,
      });
    }, 1200);
  };

  const calculationDetails = useMemo(() => {
    if (!vehicle || !distance) return null;
    
    const baseFare = distance * vehicle.pricePerKm;
    let total = baseFare;
    let adjustment = 0;
    let message = "";

    if (tripType === 'round-trip') {
      total = baseFare * 1.8;
      adjustment = total - baseFare;
      message = "Round trip discount applied (1.8x base)";
    } else if (tripType === 'airport-transfer') {
      if (baseFare < 800) {
        total = 800;
        adjustment = 800 - baseFare;
        message = "Min. airport transfer fare applied";
      }
    } else if (tripType === 'local') {
      if (baseFare < 1500) {
        total = 1500;
        adjustment = 1500 - baseFare;
        message = "Min. local city daily rate applied";
      }
    }

    return {
      base: baseFare,
      total: Math.round(total),
      adjustment: Math.round(adjustment),
      message
    };
  }, [tripType, vehicle, distance]);

  const handleFinalSubmit = async () => {
    if (!customerName || !customerPhone || !customerEmail) {
      toast({
        title: "Missing Information",
        description: "Please fill in all contact details to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitBookingInquiry({
        tripDetails: {
          type: tripType,
          pickup,
          drop: drop,
          date: date ? format(date, "PPP") : "N/A",
          time,
          vehicle: vehicle?.name || "Standard",
          estimatedFare: calculationDetails?.total || 0,
        },
        customerDetails: {
          name: customerName,
          phone: customerPhone,
          email: customerEmail,
        }
      });

      if (response.success) {
        setStep(3);
        toast({
          title: "Booking Requested!",
          description: "We've received your details and will contact you shortly.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">Fast & Easy <span className="text-primary">Booking</span></h2>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body">Get transparent pricing based on actual distance and vehicle class.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {step === 1 ? (
            <Tabs defaultValue="one-way" className="w-full" onValueChange={(val) => { setTripType(val); setIsEstimated(false); }}>
              <TabsList className="grid w-full grid-cols-4 glass h-auto p-1 mb-8">
                <TabsTrigger value="one-way" className="flex items-center gap-2 py-3 rounded-md transition-all">
                  <MapPin size={16} /> One Way
                </TabsTrigger>
                <TabsTrigger value="round-trip" className="flex items-center gap-2 py-3 rounded-md transition-all">
                  <ArrowRightLeft size={16} /> Round Trip
                </TabsTrigger>
                <TabsTrigger value="local" className="flex items-center gap-2 py-3 rounded-md transition-all">
                  <Map size={16} /> Local
                </TabsTrigger>
                <TabsTrigger value="airport-transfer" className="flex items-center gap-2 py-3 rounded-md transition-all">
                  <Plane size={16} /> Airport
                </TabsTrigger>
              </TabsList>

              <Card className="glass border-0 overflow-visible">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="pickup-location" className="text-xs font-bold uppercase tracking-wider text-primary">Pickup Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="pickup-location" placeholder="Enter pickup city/point" className="pl-10 h-12 glass border-white/10" value={pickup} onChange={(e) => { setPickup(e.target.value); setIsEstimated(false); }} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="drop-location" className="text-xs font-bold uppercase tracking-wider text-primary">Drop Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="drop-location" placeholder="Enter destination" className="pl-10 h-12 glass border-white/10" value={drop} onChange={(e) => { setDrop(e.target.value); setIsEstimated(false); }} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="travel-date" className="text-xs font-bold uppercase tracking-wider text-primary">Travel Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button id="travel-date" variant={"outline"} className={cn("w-full h-12 pl-3 text-left font-normal glass border-white/10", !date && "text-muted-foreground")}>
                            <Calendar className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pickup-time" className="text-xs font-bold uppercase tracking-wider text-primary">Pickup Time</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="pickup-time" type="time" className="pl-10 h-12 glass border-white/10" value={time} onChange={(e) => setTime(e.target.value)} />
                      </div>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="vehicle-preference" className="text-xs font-bold uppercase tracking-wider text-primary">Vehicle Preference</Label>
                      <Select value={selectedVehicle} onValueChange={(val) => { setSelectedVehicle(val); setIsEstimated(false); }}>
                        <SelectTrigger id="vehicle-preference" className="h-12 glass border-white/10">
                          <SelectValue placeholder="Select vehicle" />
                        </SelectTrigger>
                        <SelectContent className="glass">
                          {FLEET.map(v => (
                            <SelectItem key={v.id} value={v.id}>{v.name} (₹{v.pricePerKm}/km)</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <Button 
                      className="rounded-full px-10 py-6 text-lg font-bold gap-2" 
                      disabled={!pickup || !drop || isEstimating} 
                      onClick={handleCalculateFare}
                    >
                      {isEstimating ? <Loader2 className="animate-spin" /> : <Calculator size={20} />}
                      {isEstimating ? "Estimating..." : "Calculate Fare"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Tabs>
          ) : step === 2 ? (
            <Card className="glass border-primary/20 animate-in fade-in slide-in-from-left-4">
              <CardContent className="p-8 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-headline">Contact Information</h3>
                  <p className="text-sm text-muted-foreground">Please provide your details so we can send the driver information to you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                      <Label htmlFor="customer-name" className="text-xs font-bold uppercase tracking-wider text-primary">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="customer-name" placeholder="John Doe" className="pl-10 h-12 glass border-white/10" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                    </div>
                  </div>

                  <div className="space-y-2">
                      <Label htmlFor="customer-phone" className="text-xs font-bold uppercase tracking-wider text-primary">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="customer-phone" placeholder="+91 96504 73759" className="pl-10 h-12 glass border-white/10" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="customer-email" className="text-xs font-bold uppercase tracking-wider text-primary">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-muted-foreground" size={18} />
                        <Input id="customer-email" type="email" placeholder="john@example.com" className="pl-10 h-12 glass border-white/10" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <Button variant="ghost" onClick={() => setStep(1)} className="hover:bg-primary/10">
                    Back to Details
                  </Button>
                  <Button className="rounded-full px-10 py-6 text-lg font-bold" onClick={handleFinalSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : null}
                    Confirm Booking
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass border-green-500/20 py-12 animate-in zoom-in duration-500">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-20 w-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={48} className="text-green-500" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-3xl font-bold">Booking Request Sent!</h4>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Thank you, <strong>{customerName}</strong>. Your inquiry for a {vehicle?.name} from {pickup} to {drop} has been sent. We'll contact you at {customerPhone} within 30 minutes.
                  </p>
                </div>
                <Button variant="outline" onClick={() => { setStep(1); setIsEstimated(false); setDistance(0); }} className="rounded-full border-primary/50">
                  Make Another Booking
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-8">
          <Card className="glass border-primary/20 sticky top-32 overflow-hidden">
            <div className="bg-primary/10 py-6 px-8 border-b border-primary/20 flex justify-between items-center">
              <h3 className="font-headline text-2xl font-bold">Trip <span className="text-primary">Summary</span></h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="text-muted-foreground cursor-help" size={18} />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs glass">
                    <p className="text-xs">Final fare includes fuel, driver allowance, and basic insurance. Tolls and parking taxes are extra.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <CardContent className="p-8 space-y-6">
              {!isEstimated ? (
                <div className="text-center py-12 text-muted-foreground italic flex flex-col items-center gap-4">
                  <MapPin size={32} className="opacity-20" />
                  <span>Enter locations and vehicle to see your customized fare breakdown...</span>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Vehicle</span>
                      <span className="font-bold">{vehicle?.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Estimated Distance</span>
                      <span className="font-bold text-primary">{distance} KM</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Base Rate</span>
                      <span className="font-bold">₹{vehicle?.pricePerKm}/km</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-bold">{date ? format(date, "dd MMM") : ''} at {time}</span>
                    </div>
                  </div>
                  
                  <hr className="border-white/10" />

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Base Calculation ({distance} x {vehicle?.pricePerKm})</span>
                      <span>₹{calculationDetails?.base}</span>
                    </div>
                    {calculationDetails?.adjustment !== 0 && (
                      <div className="flex justify-between text-xs text-primary font-medium">
                        <span>{calculationDetails?.message}</span>
                        <span>+ ₹{calculationDetails?.adjustment}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 text-center pt-4">
                    <span className="text-muted-foreground block text-sm">Estimated Total</span>
                    <span className="text-4xl font-bold text-primary">₹{calculationDetails?.total}</span>
                    <p className="text-[10px] text-muted-foreground italic">Excl. tolls & state taxes</p>
                  </div>
                  {step === 1 && (
                    <Button className="w-full rounded-full py-6 text-lg font-bold" onClick={() => setStep(2)}>
                      Proceed to Contact
                    </Button>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
