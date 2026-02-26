import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-secondary">Bhimtal 2BHK Homestay</h3>
                        <p className="text-sm text-primary-foreground/80 leading-relaxed">
                            Experience the serene beauty of the Kumaon hills from our independent, fully-equipped 2BHK homestays. Perfect for families and long stays.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider">Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-sm hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link href="/rooms" className="text-sm hover:text-secondary transition-colors">Our Rooms</Link></li>
                            <li><Link href="/about" className="text-sm hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link href="/location" className="text-sm hover:text-secondary transition-colors">Location</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-2 text-sm text-primary-foreground/80">
                            <li>📍 June Estate Road, Bhimtal, Uttarakhand 263136</li>
                            <li>📞 +91 98765 43210</li>
                            <li>✉️ bookings@bhimtalhomestay.com</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wider">Trust Signals</h4>
                        <ul className="space-y-2 text-sm text-primary-foreground/80">
                            <li>✅ GST Registered</li>
                            <li>✅ Owner Managed</li>
                            <li>✅ 24x7 On-call Support</li>
                            <li>⭐ 4.8+ Rating (80+ Reviews)</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60 flex flex-col md:flex-row justify-between items-center">
                    <p>&copy; {new Date().getFullYear()} Bhimtal Homestay. All rights reserved.</p>
                    <p className="mt-2 md:mt-0 font-devanagari">अतिथि देवो भव:</p>
                </div>
            </div>
        </footer>
    );
}
