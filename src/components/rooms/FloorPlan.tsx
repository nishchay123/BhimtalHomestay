import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Maximize2 } from "lucide-react";

export function FloorPlan({ floorName }: { floorName: string }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="w-full mt-4 flex items-center justify-center">
                    <Maximize2 className="mr-2 h-4 w-4" /> View Layout Plan
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{floorName} - 2BHK Layout</DialogTitle>
                </DialogHeader>
                <div className="w-full aspect-[4/3] bg-muted rounded-lg border flex items-center justify-center p-8">
                    <svg viewBox="0 0 800 600" className="w-full h-full stroke-primary text-background fill-muted" strokeWidth="4">
                        {/* Base Outline */}
                        <rect x="50" y="50" width="700" height="500" rx="10" />

                        {/* Rooms */}
                        {/* Living Room */}
                        <rect x="50" y="50" width="350" height="300" className="fill-white" />
                        <text x="225" y="200" textAnchor="middle" className="stroke-none fill-foreground text-2xl font-sans opacity-50">Living Room</text>

                        {/* Kitchen */}
                        <rect x="400" y="50" width="350" height="200" className="fill-white" />
                        <text x="575" y="150" textAnchor="middle" className="stroke-none fill-foreground text-2xl font-sans opacity-50">Kitchen</text>

                        {/* Bedroom 1 */}
                        <rect x="50" y="350" width="300" height="200" className="fill-white" />
                        <text x="200" y="450" textAnchor="middle" className="stroke-none fill-foreground text-2xl font-sans opacity-50">Master Bedroom</text>

                        {/* Bathroom 1 */}
                        <rect x="350" y="350" width="150" height="200" className="fill-white" />
                        <text x="425" y="450" textAnchor="middle" className="stroke-none fill-foreground text-lg font-sans opacity-50">Bath 1</text>

                        {/* Bedroom 2 */}
                        <rect x="500" y="250" width="250" height="300" className="fill-white" />
                        <text x="625" y="400" textAnchor="middle" className="stroke-none fill-foreground text-2xl font-sans opacity-50">Guest Bedroom</text>

                        {/* Doors */}
                        <path d="M 400 150 Q 370 150 370 180" strokeDasharray="5,5" fill="none" className="stroke-saffron" />
                        <path d="M 200 350 Q 200 320 230 320" strokeDasharray="5,5" fill="none" className="stroke-saffron" />
                        <path d="M 500 350 Q 470 350 470 320" strokeDasharray="5,5" fill="none" className="stroke-saffron" />
                        <path d="M 450 350 Q 450 320 420 320" strokeDasharray="5,5" fill="none" className="stroke-saffron" />

                        {/* Entry Door */}
                        <path d="M 50 200 Q 20 200 20 230" strokeDasharray="5,5" fill="none" className="stroke-saffron" />

                    </svg>
                </div>
            </DialogContent>
        </Dialog>
    );
}
