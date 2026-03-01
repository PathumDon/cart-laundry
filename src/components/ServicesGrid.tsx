"use client";

import { useState } from "react";
import { SERVICES_DATA } from "@/constants/data";
import { Shirt, Sparkles, Droplets, Truck, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

// Map string icon names to Lucide icon components
const iconMap: Record<string, React.ElementType> = {
    Shirt,
    Sparkles,
    Droplets,
    Truck
};

interface ServicesGridProps {
    onBookNow: () => void;
}

const ServiceCard = ({ service, onBookNow }: { service: any, onBookNow: () => void }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const IconComponent = iconMap[service.iconName];

    return (
        <div
            className="relative w-full cursor-pointer md:cursor-default"
            style={{ perspective: "1000px" }}
            onClick={() => {
                if (window.innerWidth < 768) {
                    setIsFlipped(!isFlipped);
                }
            }}
        >
            <motion.div
                className="w-full relative h-[180px] md:h-auto md:transform-none"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
                {/* Front Side */}
                <div
                    className="absolute inset-0 md:static w-full h-full bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center will-change-transform"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                    <div className="w-12 h-12 mb-3 text-[#00AEEF] flex items-center justify-center shrink-0">
                        <IconComponent size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2 leading-tight">
                        {service.title}
                    </h3>
                    <p className="hidden md:block text-xs md:text-sm text-gray-500 mb-4 flex-grow line-clamp-3">
                        {service.description}
                    </p>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            if (window.innerWidth >= 768) onBookNow();
                        }}
                        className="flex items-center gap-1.5 text-xs font-semibold text-green-600 hover:text-green-700 transition-colors mt-auto md:pointer-events-auto pointer-events-none"
                    >
                        <span>WhatsApp Now</span>
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                            <MessageCircle size={12} className="text-green-600" />
                        </div>
                    </button>
                </div>

                {/* Back Side (Mobile Only) */}
                <div
                    className="absolute inset-0 w-full h-full bg-[#00AEEF] text-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center text-center gap-2 md:hidden will-change-transform"
                    style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)"
                    }}
                >
                    <h3 className="text-sm font-bold leading-tight line-clamp-2">
                        {service.title}
                    </h3>
                    <p className="text-[11px] leading-snug line-clamp-4 font-medium px-1">
                        {service.description}
                    </p>
                    <button
                        onClick={(e) => { e.stopPropagation(); onBookNow(); }}
                        className="bg-white text-[#00AEEF] text-xs font-bold py-2.5 px-4 rounded-lg mt-auto shadow-sm active:scale-95 transition-transform w-[90%]"
                    >
                        Schedule
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default function ServicesGrid({ onBookNow }: ServicesGridProps) {
    return (
        <section id="services" className="py-16 bg-[#F4F7F6]">
            <div className="container mx-auto px-4 md:px-6 max-w-md md:max-w-4xl">

                <div className="grid grid-cols-2 gap-4">
                    {SERVICES_DATA.map((service, idx) => (
                        <ServiceCard key={idx} service={service} onBookNow={onBookNow} />
                    ))}
                </div>

                <div className="mt-8">
                    <button
                        onClick={onBookNow}
                        className="w-full bg-[#00AEEF] hover:bg-[#0096ce] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-md transition-all transform hover:-translate-y-1 active:scale-95"
                    >
                        Schedule a Pickup
                    </button>
                </div>

            </div>
        </section>
    );
}
