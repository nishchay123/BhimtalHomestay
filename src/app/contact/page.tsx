import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-sans mb-6">Get In Touch</h1>
                <p className="text-lg text-muted-foreground">
                    Have a question about availability, pricing, or the property? We&apos;re here to help you plan the perfect stay.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

                <div className="space-y-8">
                    <Card className="bg-primary/5 border-none shadow-none">
                        <CardContent className="p-6 flex items-start space-x-4">
                            <Phone className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Call Us</h3>
                                <p className="text-muted-foreground mb-2">Available Daily: 9 AM to 8 PM</p>
                                <a href="tel:+919876543210" className="text-xl font-semibold hover:text-saffron transition-colors">+91 98765 43210</a>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary/5 border-none shadow-none">
                        <CardContent className="p-6 flex items-start space-x-4">
                            <MessageSquare className="w-6 h-6 text-[#25D366] mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">WhatsApp Support</h3>
                                <p className="text-muted-foreground mb-4">Fastest way to get availability & quote</p>
                                <Button className="bg-[#25D366] hover:bg-[#1EBE5A] text-white">
                                    Chat on WhatsApp
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary/5 border-none shadow-none">
                        <CardContent className="p-6 flex items-start space-x-4">
                            <Mail className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Email</h3>
                                <p className="text-muted-foreground mb-2">For corporate/bulk bookings</p>
                                <a href="mailto:bookings@bhimtalhomestay.com" className="font-medium hover:text-saffron transition-colors">bookings@bhimtalhomestay.com</a>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Send an Enquiry</CardTitle>
                            <CardDescription>Fill out the form and we&apos;ll reply within 2 hours.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" type="email" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="+91..." />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Message / Enquiry</Label>
                                    <Textarea id="message" placeholder="I'm looking to book the Floor 1 suite for..." className="min-h-[120px] resize-none" />
                                </div>
                                <Button className="w-full bg-primary hover:bg-primary/90 text-white mt-2">
                                    Send Message
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
