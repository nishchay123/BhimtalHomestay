"use client";

import { CheckAvailabilityModal } from "@/components/home/CheckAvailabilityModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CalendarDays, Maximize } from "lucide-react";
import { FloorPlan } from "./FloorPlan";
import { Calendar } from "@/components/ui/calendar";

type Room = {
    id: string;
    name: string;
    description: string;
    features: string[];
    amenities: string[];
    images: string[];
    price: number;
    weeklyDiscount: number;
};

export function RoomCard({ room, reverse }: { room: Room; reverse: boolean }) {
    return (
        <section className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-start`}>
            <div className="w-full md:w-1/2 space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
                    <img
                        src={room.images[0]}
                        alt={room.name}
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Maximize size={14} /> View Gallery (360°)
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {room.images.map((img, i) => (
                        <div key={i} className="aspect-video rounded-md overflow-hidden opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                            <img src={img} alt={`${room.name} view ${i}`} className="object-cover w-full h-full" />
                        </div>
                    ))}
                    <div className="aspect-video rounded-md overflow-hidden bg-muted flex flex-col items-center justify-center text-muted-foreground text-xs cursor-pointer hover:bg-muted/80 transition-colors">
                        <span>+5 Photos</span>
                    </div>
                </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
                <div>
                    <h2 className="text-3xl font-bold font-sans mb-3">{room.name}</h2>
                    <p className="text-muted-foreground leading-relaxed">{room.description}</p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg flex items-center justify-between">
                    <div>
                        <span className="text-3xl font-bold text-primary">₹{room.price}</span>
                        <span className="text-sm text-muted-foreground"> / night</span>
                        <div className="text-xs text-saffron font-medium mt-1">
                            * Save {room.weeklyDiscount}% on weekly stays
                        </div>
                    </div>
                    <CheckAvailabilityModal>
                        <Button size="lg" className="bg-saffron hover:bg-saffron/90 text-white">
                            <CalendarDays className="mr-2 h-4 w-4" /> Enquire Now
                        </Button>
                    </CheckAvailabilityModal>
                </div>

                <div>
                    <h4 className="font-semibold mb-3 flex items-center border-b pb-2">Layout & Features</h4>
                    <ul className="grid grid-cols-2 gap-2 text-sm">
                        {room.features.map((feature, i) => (
                            <li key={i} className="flex items-center text-muted-foreground">
                                <Check className="h-4 w-4 mr-2 text-primary" /> {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-3 border-b pb-2">Premium Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                        {room.amenities.map((amenity, i) => (
                            <Badge key={i} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                                {amenity}
                            </Badge>
                        ))}
                    </div>
                </div>

                <FloorPlan floorName={room.name} />

                <div className="w-full mt-6 bg-card border rounded-lg p-6">
                    <h4 className="font-semibold mb-4 text-center">Live Availability</h4>
                    <div className="flex justify-center">
                        <Calendar
                            mode="multiple"
                            selected={[
                                new Date(),
                                new Date(new Date().setDate(new Date().getDate() + 1)),
                                new Date(new Date().setDate(new Date().getDate() + 5)),
                            ]}
                            className="rounded-md border pointer-events-none opacity-80"
                        />
                    </div>
                    <p className="text-xs text-center text-muted-foreground mt-4">
                        Dates highlighted in black are pre-booked.
                    </p>
                </div>
            </div>
        </section>
    );
}
