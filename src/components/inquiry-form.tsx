
"use client";

import { useState } from "react";
import { Send, PhoneCall, Mail, MessageSquare, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export function InquiryForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inquiry Sent!",
        description: "Our team will reach out to you within 30 minutes.",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="font-headline text-4xl md:text-5xl font-bold leading-tight">Need a <span className="text-primary">Custom Quote?</span></h2>
            <p className="text-muted-foreground text-lg font-body">Have a specific itinerary or group travel requirement? Get in touch with our travel experts for personalized packages and discounts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4 p-4 glass-card">
              <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                <PhoneCall className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Call Us Anytime</h4>
                <p className="text-xs text-muted-foreground">+91 96504 73759</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 glass-card">
              <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Email Support</h4>
                <p className="text-xs text-muted-foreground">pawanrai210804@gmail.com</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 glass-card sm:col-span-2">
              <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                <MessageSquare className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">WhatsApp Chat</h4>
                <p className="text-xs text-muted-foreground">Instant support for ongoing bookings.</p>
              </div>
            </div>
          </div>
        </div>

        <Card className="glass border-primary/10 overflow-hidden">
          <CardContent className="p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="inquiry-name">Your Name</Label>
                  <Input id="inquiry-name" placeholder="John Doe" className="h-12 glass" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inquiry-phone">Phone Number</Label>
                  <Input id="inquiry-phone" placeholder="+91 96504 73759" className="h-12 glass" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="inquiry-email">Email Address</Label>
                <Input id="inquiry-email" type="email" placeholder="john@example.com" className="h-12 glass" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="inquiry-message">Your Inquiry / Message</Label>
                <Textarea id="inquiry-message" placeholder="Tell us about your trip plan..." className="min-h-[120px] glass" required />
              </div>
              <Button type="submit" className="w-full h-14 text-lg font-bold rounded-full transition-all group" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Inquiry
                    <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
