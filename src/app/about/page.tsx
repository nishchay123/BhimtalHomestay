import { PlayCircle } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-sans mb-6">About Bhimtal Homestay</h1>
                <p className="text-lg text-muted-foreground">
                    A tranquil escape in the heart of the Kumaon hills. Discover our story and what makes our independent 2BHK floors the perfect retreat.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                <div className="relative aspect-video bg-muted rounded-xl overflow-hidden flex items-center justify-center group cursor-pointer border shadow-lg">
                    <img
                        src="https://images.unsplash.com/photo-1542284905-188820c5717b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Virtual Tour Placeholder"
                        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                    <PlayCircle className="w-16 h-16 text-white absolute z-10 opacity-90 group-hover:scale-110 transition-transform" />
                    <span className="absolute bottom-4 font-semibold text-white z-10 tracking-widest uppercase text-sm">Play Property Video Tour</span>
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-sans">The Host Story</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        Welcome! We designed Bhimtal Homestay as a labor of love to share the unparalleled beauty and peace of the hills. What started as our family&apos;s summer home has now been meticulously redesigned into two independent, fully-equipped 2BHK floors.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                        Whether you choose the Garden Suite on Floor 1 or the Mountain Penthouse on Floor 2, our goal is to provide a seamless &quot;home away from home&quot; experience. We manage the property directly to ensure the highest standards of hospitality and cleanliness.
                    </p>
                    <div className="bg-saffron/10 p-4 border-l-4 border-saffron rounded-r-lg">
                        <p className="font-semibold text-saffron-foreground">&quot;Our doors are always open to those seeking the serene embrace of Bhimtal.&quot;</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
