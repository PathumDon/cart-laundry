"use client";

import { motion } from "framer-motion";

interface HeroSectionProps {
    onBookNow: () => void;
}

export default function HeroSection({ onBookNow }: HeroSectionProps) {
    return (
        <section className="relative w-full min-h-[90vh] bg-white pt-24 pb-12 overflow-hidden flex flex-col justify-center">
            <div className="container mx-auto px-4 md:px-6 h-full flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-2xl text-left md:text-center mt-12 mb-8"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.15] mb-4">
                        Freshness at <br className="hidden md:block" />
                        Your Doorstep. <br className="hidden md:block" />
                        Time Back in <br className="hidden md:block" />
                        Your Day.
                    </h1>

                    <p className="text-gray-600 text-lg md:text-xl max-w-md md:mx-auto">
                        Premium laundry and dry cleaning across Dubai.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="w-full max-w-md mx-auto relative z-10"
                >
                    <div className="relative w-full aspect-[4/3] md:aspect-video rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('/hero-image.png')" }}
                        ></div>
                    </div>

                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={onBookNow}
                            className="w-full bg-[#00AEEF] hover:bg-[#0096ce] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg shadow-[#00AEEF]/30 transition-all transform hover:-translate-y-1 active:scale-95"
                        >
                            Schedule a Pickup via WhatsApp
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
