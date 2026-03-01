"use client";

import { Calendar, ShoppingBag, Truck, Shirt, Wind } from "lucide-react";
import { motion } from "framer-motion";

const FlowingArrows = () => (
    <div className="flex justify-center items-center w-1/3 gap-1 relative h-6">
        {[0, 1, 2].map((i) => (
            <motion.div
                key={i}
                animate={{
                    opacity: [0.1, 1, 0.1],
                    x: [0, 4, 0]
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.3
                }}
                className="text-[#00AEEF]/50"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </motion.div>
        ))}
    </div>
);

export default function ProcessSection() {
    return (
        <section id="how-it-works" className="py-16 bg-white relative z-20">
            <div className="container mx-auto px-4 md:px-6 max-w-sm md:max-w-2xl">

                <div className="flex flex-col w-full">

                    {/* Row 1: Book -> Collect */}
                    <div className="flex items-center justify-between w-full py-10">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col items-center gap-5 w-1/3"
                        >
                            <div className="text-[#00AEEF]">
                                <Calendar size={56} strokeWidth={1.2} />
                            </div>
                            <span className="text-sm md:text-base font-medium text-[#001F3F] text-center">Book in Seconds</span>
                        </motion.div>

                        <FlowingArrows />

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col items-center gap-5 w-1/3"
                        >
                            <div className="text-[#00AEEF]">
                                <ShoppingBag size={56} strokeWidth={1.2} />
                            </div>
                            <span className="text-sm md:text-base font-medium text-[#001F3F] text-center">We Collect</span>
                        </motion.div>
                    </div>

                    {/* Row 2: Vans */}
                    <div className="w-full py-10 flex items-center justify-between border-y border-gray-50 overflow-hidden relative group">
                        <div className="flex justify-center w-1/3">
                            <motion.div
                                animate={{ x: [-5, 5, -5] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="text-[#00AEEF]"
                            >
                                <Truck size={48} strokeWidth={1.2} />
                            </motion.div>
                        </div>
                        <div className="w-1/3"></div>
                        <div className="flex justify-center w-1/3">
                            <motion.div
                                animate={{ x: [5, -5, 5] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                className="text-[#00AEEF]"
                            >
                                <Truck size={48} strokeWidth={1.2} className="transform -scale-x-100" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Row 3: Care -> Delivered */}
                    <div className="flex items-center justify-between w-full py-10">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col items-center gap-5 w-1/3"
                        >
                            <div className="text-[#00AEEF]">
                                <Wind size={56} strokeWidth={1.2} />
                            </div>
                            <span className="text-sm md:text-base font-medium text-[#001F3F] text-center">Expert Care</span>
                        </motion.div>

                        <FlowingArrows />

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col items-center gap-5 w-1/3"
                        >
                            <div className="text-[#00AEEF]">
                                <Shirt size={56} strokeWidth={1.2} />
                            </div>
                            <span className="text-sm md:text-base font-medium text-[#001F3F] text-center">Delivered Fresh</span>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
