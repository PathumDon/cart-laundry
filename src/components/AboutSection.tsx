interface AboutSectionProps {
    onBookNow: () => void;
}

export default function AboutSection({ onBookNow }: AboutSectionProps) {
    return (
        <section id="about" className="py-16 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-md md:max-w-4xl">

                <div className="flex flex-col md:flex-row items-center gap-10">

                    <div className="flex-1 space-y-6 text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            About "Cart": <br className="hidden md:block" />
                            Modern Care for a <br className="hidden md:block" />
                            Modern City.
                        </h2>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            Dubai moves fast, and so do we. Whether you're staying in the vibrant Dubai Marina or the serene neighborhoods of Mirdif, our digital white glove service brings world-class laundry care straight to your doorstep.
                        </p>

                        <div className="pt-4 flex justify-center md:justify-start">
                            <button
                                onClick={onBookNow}
                                className="w-full md:w-auto bg-[#00AEEF] hover:bg-[#0096ce] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-md transition-all transform hover:-translate-y-1 active:scale-95"
                            >
                                Schedule a Pickup
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 w-full relative">
                        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                            {/* Team placeholder resembling the staff photo */}
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?q=80&w=1200&auto=format&fit=crop')" }}
                            ></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
