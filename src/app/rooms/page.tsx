import { RoomCard } from "@/components/rooms/RoomCard";

const rooms = [
    {
        id: "floor-1",
        name: "The Garden Suite (Floor 1)",
        description: "Experience serene comfort in our ground floor 2BHK featuring a private garden view, spacious living area, and immediate access to the outdoors.",
        features: ["2 Bedrooms (King + Queen)", "2 Bathrooms", "Living Room", "Kitchenette", "Balcony", "Private Garden Access"],
        amenities: ["AC", "Smart TV", "Washing Machine", "Fridge", "High-speed WiFi", "Power Backup"],
        images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"],
        price: 3500,
        weeklyDiscount: 15,
    },
    {
        id: "floor-2",
        name: "The Mountain Penthouse (Floor 2)",
        description: "Elevate your stay with our top-floor luxury 2BHK. Enjoy exclusive access to the sunset terrace with panoramic views of the Bhimtal valley.",
        features: ["2 Bedrooms (King + King)", "2 Bathrooms", "Living Room", "Full Kitchen", "Mountain View Terrace", "Independent Entrance"],
        amenities: ["AC", "Smart TV", "Washing Machine", "Fridge", "High-speed WiFi", "BBQ Grill"],
        images: ["https://images.unsplash.com/photo-1499916078039-956f40eb42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", "https://images.unsplash.com/photo-1502672260266-1c1c24226133?ixlib=rb-4.0.3&auto=format&fit=crop&w=1980&q=80"],
        price: 4500,
        weeklyDiscount: 20,
    }
];

export default function RoomsPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold font-sans mb-6">Our Accommodations</h1>
                <p className="text-lg text-muted-foreground">
                    Choose between two independent, fully-equipped 2BHK floors or book the entire property for larger groups up to 12 guests.
                </p>
            </div>

            <div className="space-y-24">
                {rooms.map((room, index) => (
                    <RoomCard key={room.id} room={room} reverse={index % 2 !== 0} />
                ))}
            </div>
        </div>
    );
}
