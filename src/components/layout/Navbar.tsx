import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckAvailabilityModal } from "@/components/home/CheckAvailabilityModal";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="flex flex-col">
                    <span className="text-xl font-bold text-primary">Bhimtal Homestay</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Independent 2BHK Floors</span>
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/rooms" className="text-sm font-medium hover:text-primary transition-colors">
                        Our Rooms
                    </Link>
                    <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                        About Us
                    </Link>
                    <Link href="/location" className="text-sm font-medium hover:text-primary transition-colors">
                        Location
                    </Link>
                    <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                        Contact
                    </Link>
                    <CheckAvailabilityModal>
                        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
                            Check Availability
                        </Button>
                    </CheckAvailabilityModal>
                </div>
            </div>
        </nav>
    );
}
