import { PRICING_DATA } from "@/constants/data";
import { CheckCircle2, Clock } from "lucide-react";

interface PricingTableProps {
    onBookNow: () => void;
}

export default function PricingTable({ onBookNow }: PricingTableProps) {
    return (
        <section id="pricing" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                        Transparent Pricing
                    </h2>
                    <p className="text-lg text-gray-500">
                        No hidden fees. Just clean clothes and straightforward pricing.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Badges */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                        <div className="flex items-center justify-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-full font-medium">
                            <CheckCircle2 size={20} className="text-green-500" />
                            Free Pickup & Delivery
                        </div>
                        <div className="flex items-center justify-center gap-2 bg-blue-50 text-[#00AEEF] px-6 py-3 rounded-full font-medium">
                            <Clock size={20} className="text-[#00AEEF]" />
                            On-time Guarantee
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/50 border-b border-gray-100">
                                        <th className="py-5 px-6 font-semibold text-gray-900 text-lg">Item</th>
                                        <th className="py-5 px-6 font-semibold text-gray-900 text-lg">Pressing Only</th>
                                        <th className="py-5 px-6 font-semibold text-[#00AEEF] text-lg bg-blue-50/30">Clean & Press</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {PRICING_DATA.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6 text-gray-700 font-medium">
                                                {row.item}
                                            </td>
                                            <td className="py-4 px-6 text-gray-500">
                                                {row.press}
                                            </td>
                                            <td className="py-4 px-6 font-semibold text-gray-900 bg-blue-50/10">
                                                {row.cleanPress}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="mt-8">
                        <button
                            onClick={onBookNow}
                            className="w-full bg-[#00AEEF] hover:bg-[#0096ce] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-md transition-all transform hover:-translate-y-1 active:scale-95"
                        >
                            Schedule a Pickup
                        </button>
                    </div>
                    <div className="mt-6 text-center text-sm text-gray-400">
                        * Prices are subject to change. Minimum order value may apply.
                    </div>
                </div>
            </div>
        </section>
    );
}
