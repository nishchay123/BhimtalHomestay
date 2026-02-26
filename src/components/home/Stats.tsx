import { Star, Car, MapPin } from "lucide-react";

export function Stats() {
    return (
        <section className="py-12 bg-white border-b border-border">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">

                    <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                        <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center text-saffron mb-2">
                            <Star className="w-6 h-6 fill-current" />
                        </div>
                        <h3 className="text-3xl font-bold text-foreground">4.8</h3>
                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                            Based on 89+ Reviews
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                            <Car className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">Free Parking</h3>
                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                            Secure On-Site Facility
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary mb-2">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">Prime Location</h3>
                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                            5 mins to Bhimtal Lake
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
