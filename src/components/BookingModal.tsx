"use client";

import { useState } from "react";
import { generateWhatsAppLink } from "@/utils/whatsapp";
import { X } from "lucide-react";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultService?: string;
}

export default function BookingModal({ isOpen, onClose, defaultService = "Wash & Fold" }: BookingModalProps) {
    const [formData, setFormData] = useState({
        service: defaultService,
        building: "",
        apartment: "",
        date: "",
        time: "Morning",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = generateWhatsAppLink(formData);
        window.open(url, "_blank");
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-900">Schedule Pickup</h2>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent outline-none transition-all"
                        >
                            <option value="Wash & Fold">Wash & Fold</option>
                            <option value="Dry Cleaning">Dry Cleaning</option>
                            <option value="Ironing Only">Ironing Only</option>
                            <option value="Quick Service">Quick Service</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Villa/Apartment No</label>
                            <input
                                required
                                type="text"
                                name="apartment"
                                placeholder="e.g. Villa 12 or 402"
                                value={formData.apartment}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Building/Area</label>
                            <input
                                required
                                type="text"
                                name="building"
                                placeholder="e.g. Marina Gate"
                                value={formData.building}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Date</label>
                            <input
                                required
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent outline-none transition-all text-gray-600"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                            <select
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent outline-none transition-all"
                            >
                                <option value="Morning (9AM - 1PM)">Morning (9AM - 1PM)</option>
                                <option value="Evening (5PM - 9PM)">Evening (5PM - 9PM)</option>
                                <option value="Night (9PM - 11PM)">Night (9PM - 11PM)</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-6 bg-[#00AEEF] hover:bg-[#0096ce] text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-[#00AEEF]/30 transition-all transform active:scale-[0.98]"
                    >
                        Confirm via WhatsApp
                    </button>
                </form>
            </div>
        </div>
    );
}
