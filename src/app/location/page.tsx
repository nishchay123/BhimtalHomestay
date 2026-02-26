import { MapPin, Navigation, Compass } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LocationPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-sans mb-6">Location & Neighborhood</h1>
                <p className="text-lg text-muted-foreground">
                    Perfectly situated for peace, yet close enough to all major attractions in Bhimtal.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 h-[600px] mb-12">
                <div className="lg:col-span-2 relative bg-muted rounded-xl border overflow-hidden shadow-lg flex items-center justify-center">
                    {/* Mock Google Maps iframe embed visual */}
                    <div className="text-center space-y-4 relative z-10 bg-background/90 p-6 rounded-lg backdrop-blur-sm border shadow-xl">
                        <MapPin className="w-12 h-12 text-primary mx-auto animate-bounce" />
                        <h3 className="font-bold text-xl">Interactive Map Placeholder</h3>
                        <p className="text-muted-foreground text-sm max-w-xs">Live Google Maps will be inserted here. Showcases our exact pin at June Estate, Bhimtal.</p>
                    </div>
                    {/* Background map pattern simulation */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#065f46_1px,transparent_1px)] [background-size:16px_16px]"></div>
                </div>

                <div className="flex flex-col space-y-6">
                    <Card>
                        <CardContent className="p-6">
                            <h3 className="text-xl font-bold mb-4 flex items-center"><Navigation className="mr-2 text-saffron" /> Distances</h3>
                            <ul className="space-y-3 text-muted-foreground text-sm">
                                <li className="flex justify-between border-b pb-2"><span>Bhimtal Lake</span> <span>1.5 km (5 mins)</span></li>
                                <li className="flex justify-between border-b pb-2"><span>Local Market</span> <span>2.0 km (7 mins)</span></li>
                                <li className="flex justify-between border-b pb-2"><span>Nainital</span> <span>22 km (45 mins)</span></li>
                                <li className="flex justify-between border-b pb-2"><span>Pantnagar Airport</span> <span>55 km (1.5 hrs)</span></li>
                                <li className="flex justify-between"><span>Kathgodam Station</span> <span>25 km (50 mins)</span></li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="flex-1 bg-primary text-primary-foreground">
                        <CardContent className="p-6 flex flex-col justify-center h-full">
                            <Compass className="w-8 h-8 mb-4 text-saffron" />
                            <h3 className="text-xl font-bold mb-2">Getting Here</h3>
                            <p className="text-sm opacity-90 leading-relaxed mb-4">
                                The property is accessible via a fully paved road directly off the main Bhimtal-Bhowali highway. Ample private parking is available on-site for both floors. Detailed directions will be shared upon booking.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
