export default function FooterTicker() {
    return (
        <footer className="footer-ticker-wrapper bg-gray-900 overflow-hidden py-16 relative">
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '24px 24px'
            }}></div>

            <div className="container mx-auto px-4 text-center relative z-10 mb-12">
                <h3 className="text-white text-3xl font-bold mb-4 tracking-tight">Cart Laundry Service</h3>
                <p className="text-gray-400 text-lg">The Digital White Glove</p>
            </div>

            <div className="flex whitespace-nowrap overflow-hidden py-6 border-y border-gray-800 bg-gray-950/50">
                <div className="animate-marquee flex items-center space-x-8">
                    {[...Array(6)].map((_, i) => (
                        <span key={i} className="text-[#00AEEF] font-bold text-xl uppercase tracking-widest flex items-center gap-8">
                            SERVING ALL OF DUBAI
                            <span className="w-2 h-2 rounded-full bg-white opacity-50 block"></span>
                        </span>
                    ))}
                </div>
                <div className="animate-marquee flex items-center space-x-8 absolute top-0" style={{ animationDelay: '-15s' }}>
                    {[...Array(6)].map((_, i) => (
                        <span key={i + 6} className="text-[#00AEEF] font-bold text-xl uppercase tracking-widest flex items-center gap-8">
                            SERVING ALL OF DUBAI
                            <span className="w-2 h-2 rounded-full bg-white opacity-50 block"></span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="container mx-auto px-4 mt-8 flex flex-col items-center justify-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} Cart Laundry Service. All rights reserved.</p>
            </div>

            <style>{`
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
        </footer>
    );
}
