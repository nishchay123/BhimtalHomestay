"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { CheckAvailabilityModal } from "./CheckAvailabilityModal";

const slides = [
    {
        id: 1,
        floor: "Floor 1",
        title: "The Garden Suite",
        subtitle: "2BHK with Balcony View",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        color: "bg-earthyGreen/80",
    },
    {
        id: 2,
        floor: "Floor 2",
        title: "The Mountain Penthouse",
        subtitle: "2BHK with Terrace Sunset",
        image: "https://images.unsplash.com/photo-1499916078039-956f40eb42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        color: "bg-saffron/80",
    }
];

export function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    return (
        <div className="relative h-[80vh] w-full overflow-hidden bg-black">
            <AnimatePresence initial={false}>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
                <motion.div
                    key={`text-${currentSlide}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-center max-w-3xl"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-sm font-semibold tracking-wide uppercase mb-6">
                        {slides[currentSlide].floor}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 font-sans tracking-tight">
                        {slides[currentSlide].title}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
                        Bhimtal Homestay — Independent 2BHK Floors | Direct Owner Booking
                    </p>
                    <CheckAvailabilityModal>
                        <button className="px-8 py-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg font-bold rounded-md shadow-lg transition-transform hover:scale-105 active:scale-95">
                            Check Availability
                        </button>
                    </CheckAvailabilityModal>
                </motion.div>
            </div>

            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all z-10"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all z-10"
            >
                <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-12 h-1.5 rounded-full transition-all ${index === currentSlide ? "bg-white" : "bg-white/30"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
