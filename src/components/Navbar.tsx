"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Logo() {
    return (
        <div className="flex items-center gap-2 select-none">
            <div className="relative text-[#00AEEF]">
                {/* Custom Cart + Hanger Logo */}
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Cart Body */}
                    <path d="M3 4H5L7.5 15H16.5L19.5 8H8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Wheels */}
                    <circle cx="9" cy="19" r="2" fill="currentColor" />
                    <circle cx="16" cy="19" r="2" fill="currentColor" />
                    {/* Hanger Hook intersecting the cart */}
                    <path d="M12 4.5V8M12 4.5C12 3 13.5 2 14.5 3.5C15.1 4.4 14 6 12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <div className="flex flex-col -mt-1">
                <span className="font-black text-xl text-gray-900 leading-none tracking-tight">Cart</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none mt-0.5">Laundry Service</span>
            </div>
        </div>
    );
}

interface NavbarProps {
    onBookNow: () => void;
}

export default function Navbar({ onBookNow }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleMobileLinkClick = () => {
        setIsMenuOpen(false);
    };

    const handleMobileBookNow = () => {
        setIsMenuOpen(false);
        onBookNow();
    };

    return (
        <>
            <nav className="absolute top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between max-w-4xl">
                    <Logo />

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#services" className="font-semibold text-gray-600 hover:text-[#00AEEF] transition-colors">Services</a>
                        <a href="#pricing" className="font-semibold text-gray-600 hover:text-[#00AEEF] transition-colors">Pricing</a>
                        <a href="#about" className="font-semibold text-gray-600 hover:text-[#00AEEF] transition-colors">About</a>
                        <button
                            onClick={onBookNow}
                            className="bg-[#00AEEF] hover:bg-[#0096ce] text-white font-bold py-2.5 px-6 rounded-lg transition-transform active:scale-95"
                        >
                            Book Now
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-gray-900 p-2 -mr-2"
                        onClick={() => setIsMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 bg-white md:hidden flex flex-col pt-6 px-4"
                    >
                        <div className="flex items-center justify-between mb-12">
                            <Logo />
                            <button
                                className="text-gray-900 p-2 -mr-2 bg-gray-50 rounded-full"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <X size={28} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-6 text-2xl font-bold text-gray-900">
                            <a href="#how-it-works" onClick={handleMobileLinkClick} className="hover:text-[#00AEEF] transition-colors">How it works</a>
                            <a href="#services" onClick={handleMobileLinkClick} className="hover:text-[#00AEEF] transition-colors">Services</a>
                            <a href="#pricing" onClick={handleMobileLinkClick} className="hover:text-[#00AEEF] transition-colors">Pricing</a>
                            <a href="#about" onClick={handleMobileLinkClick} className="hover:text-[#00AEEF] transition-colors">About Us</a>
                        </div>

                        <div className="mt-auto pb-12">
                            <button
                                onClick={handleMobileBookNow}
                                className="w-full bg-[#00AEEF] text-white font-bold text-xl py-5 rounded-2xl shadow-xl shadow-[#00AEEF]/30 active:scale-95 transition-transform"
                            >
                                Schedule a Pickup
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
