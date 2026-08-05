
"use client";

import { useState } from "react";
import { Sparkles, MapPin, Compass, Loader2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { suggestDestinationPois, SuggestDestinationPoisOutput } from "@/ai/flows/suggest-destination-pois";
import { generateTravelTips, GenerateTravelTipsOutput } from "@/ai/flows/generate-travel-tips";
import { Badge } from "@/components/ui/badge";

// ⚡ Bolt Optimization: Hoisted static array outside of the render cycle
// Impact: Prevents recreation of the cities array on every re-render of AITravelPlanner
const SUGGESTED_CITIES = [
  { title: "Jaipur", desc: "Experience the Pink City's royal forts and vibrant markets." },
  { title: "Shimla", desc: "Escape to the foothills of the Himalayas for a refreshing trip." },
  { title: "Agra", desc: "Visit the iconic Taj Mahal and explore Mughal architecture." }
];

export function AITravelPlanner() {
  const [destination, setDestination] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [poiData, setPoiData] = useState<SuggestDestinationPoisOutput | null>(null);
  const [tipsData, setTipsData] = useState<GenerateTravelTipsOutput | null>(null);

  const handlePlanTrip = async () => {
    if (!destination) return;
    setIsLoading(true);
    try {
      const [pois, tips] = await Promise.all([
        suggestDestinationPois({ destination, tripType: "local" }),
        generateTravelTips({ destination, tripType: "local" })
      ]);
      setPoiData(pois);
      setTipsData(tips);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-travel" className="py-24 px-6 bg-primary/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1">AI Travel Assistant</Badge>
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Discover Your <span className="text-primary italic">Next Journey</span></h2>
            <p className="text-muted-foreground max-w-xl font-body">Ask our AI for local attractions, hidden gems, and travel tips for any destination in India.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-72">
              <MapPin className="absolute left-3 top-3 text-muted-foreground" size={18} />
              <Input 
                placeholder="Where to next?" 
                className="pl-10 h-12 glass border-primary/20 bg-background/50" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
            <Button className="h-12 px-6 rounded-lg font-bold gap-2" onClick={handlePlanTrip} disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              Ask AI
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 glass-card rounded-xl" />
            ))}
          </div>
        ) : (poiData || tipsData) ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Points of Interest */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                <Compass className="text-primary" /> Top Places to Visit in {destination}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {poiData?.pointsOfInterest.map((poi, idx) => (
                  <Card key={idx} className="glass border-0 hover:bg-white/5 transition-colors">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg font-bold">{poi.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{poi.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="space-y-8">
              <div className="glass-card p-6 space-y-6 border-primary/20">
                <h3 className="font-headline text-xl font-bold flex items-center gap-2">
                  <Info className="text-primary" /> Expert Travel Tips
                </h3>
                
                <div className="space-y-6">
                  {tipsData?.generalTips && (
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-widest text-primary font-bold">General Tips</h4>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        {tipsData.generalTips.slice(0, 3).map((tip, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-primary">•</span> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {tipsData?.weatherConsiderations && (
                    <div className="space-y-2">
                      <h4 className="text-xs uppercase tracking-widest text-primary font-bold">Weather & Packing</h4>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        {tipsData.weatherConsiderations.slice(0, 3).map((tip, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-primary">•</span> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Button variant="link" className="p-0 text-primary h-auto font-bold underline-offset-4 hover:underline">
                  View Full Travel Guide
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUGGESTED_CITIES.map((city, idx) => (
              <div 
                key={idx} 
                className="glass-card p-8 group cursor-pointer"
                onClick={() => {
                  setDestination(city.title);
                  handlePlanTrip();
                }}
              >
                <h4 className="font-headline text-xl font-bold group-hover:text-primary transition-colors">{city.title}</h4>
                <p className="text-sm text-muted-foreground mt-2">{city.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
