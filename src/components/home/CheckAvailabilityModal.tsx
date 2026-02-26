"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, MessageSquare } from "lucide-react";

export function CheckAvailabilityModal({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock simulation
        setTimeout(() => {
            setLoading(false);
            setOpen(false);
            alert("Thanks! We will contact you via WhatsApp shortly.");
        }, 1500);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold font-sans">Check Availability</DialogTitle>
                    <DialogDescription>
                        Enter your details and preferred dates. Direct booking ensures the best rates.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="date">Arrival & Departure</Label>
                        <Button variant="outline" className="w-full justify-start text-left font-normal" type="button">
                            <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>Select dates... (Mock)</span>
                        </Button>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="floor">Preferred Floor</Label>
                        <Select defaultValue="any">
                            <SelectTrigger>
                                <SelectValue placeholder="Select floor" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any Available (2BHK)</SelectItem>
                                <SelectItem value="floor1">Floor 1 (Garden Suite)</SelectItem>
                                <SelectItem value="floor2">Floor 2 (Mountain Penthouse)</SelectItem>
                                <SelectItem value="both">Entire Property (4BHK)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="guests">Guests</Label>
                            <Select defaultValue="2">
                                <SelectTrigger>
                                    <SelectValue placeholder="Guests" />
                                </SelectTrigger>
                                <SelectContent>
                                    {[1, 2, 3, 4, 5, 6].map(n => (
                                        <SelectItem key={n} value={n.toString()}>{n} Guest{n > 1 ? 's' : ''}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="whatsapp">WhatsApp / Phone</Label>
                            <Input id="whatsapp" required placeholder="+91..." type="tel" />
                        </div>
                    </div>

                    <div className="p-3 bg-muted rounded-md text-sm">
                        <div className="flex justify-between mb-1 text-muted-foreground">
                            <span>₹3,500 x 2 nights (Mock)</span>
                            <span>₹7,000</span>
                        </div>
                        <div className="flex justify-between font-bold text-foreground mt-2 border-t border-border pt-2">
                            <span>Estimated Total</span>
                            <span>₹7,000</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 text-center">
                            Payment processing coming soon. Final rates may vary based on floor and season.
                            {/* Stripe placeholder hook: window.Stripe('pk_test_...') */}
                        </p>
                    </div>

                    <Button type="submit" className="w-full bg-saffron hover:bg-saffron/90 text-white mt-4" disabled={loading}>
                        {loading ? "Processing..." : (
                            <span className="flex items-center">
                                <MessageSquare className="mr-2 h-4 w-4" /> Enquire via WhatsApp
                            </span>
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
