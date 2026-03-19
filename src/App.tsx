
import { useState } from 'react';
import { ShoppingBag, Search, Menu, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const bannerSlides = [
    {
        img: "/perfume1.jpg",
        category: "Exclusive Range",
        namePrefix: "Oud",
        nameSuffix: "Royal",
        suffixColor: "text-[#D4AF37]",
        categoryColor: "text-blue-300",
        notes: ["Agarwood", "Rose", "Amber"],
        tagClasses: "border-white/30 bg-blue-900/60 text-white/90",
        desc: "A deep, luxurious embrace of exotic spices and rich woods. Immerse yourself in the warmth of majestic amber.",
        mainTextColor: "text-white",
        descColor: "text-blue-100",
        btnClasses: "bg-white text-blue-950 hover:bg-[#D4AF37] hover:text-white"
    }
];

function App() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-amber-500/30">
            {/* Navigation */}
            <nav className="absolute w-full z-50 top-0">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-6 flex-1">
                        <button className="p-2 hover:bg-white/5 rounded-full transition-colors lg:hidden">
                            <Menu size={20} />
                        </button>
                    </div>

                    <div className="hidden lg:flex items-center justify-center gap-8 text-sm tracking-widest uppercase flex-[2] whitespace-nowrap">
                        <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors whitespace-nowrap">Home</a>
                        <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors whitespace-nowrap">Collections</a>
                        <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors whitespace-nowrap">Best Sellers</a>
                        <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors whitespace-nowrap">Our Story</a>
                    </div>


                    <div className="flex items-center gap-4 flex-1 justify-end">
                        <button className="p-2 text-yellow-400 hover:text-yellow-300 transition-colors">
                            <Search size={20} />
                        </button>
                        <button className="p-2 text-yellow-400 hover:text-yellow-300 transition-colors relative">
                            <ShoppingBag size={20} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
                {/* Full Background Image */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={bannerSlides[currentSlide].img}
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            src={bannerSlides[currentSlide].img}
                            alt="Hijaz Perfume"
                            className="w-full h-full object-cover object-[65%_center] md:object-center absolute inset-0"
                        />
                    </AnimatePresence>
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-10" />
                    
                    {/* Rising Bubbles - Full screen */}
                    <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
                        {Array.from({ length: 40 }).map((_, i) => {
                            const size = Math.random() * 12 + 4;
                            return (
                                <div
                                    key={i}
                                    className="bubble absolute rounded-full"
                                    style={{
                                        '--drift': `${(Math.random() - 0.5) * 120}px`,
                                        animationDelay: `${Math.random() * 8}s`,
                                        animationDuration: `${Math.random() * 4 + 4}s`,
                                        left: `${Math.random() * 100}%`,
                                        bottom: `-${size}px`,
                                        width: `${size}px`,
                                        height: `${size}px`,
                                    } as React.CSSProperties}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* Navigation Arrows */}
                {bannerSlides.length > 1 && (
                    <div className="absolute right-6 left-6 top-1/2 -translate-y-1/2 z-30 flex justify-between px-4 pointer-events-none">
                        <button onClick={prevSlide} className="pointer-events-auto w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white transition-transform duration-300 hover:scale-105 group">
                            <ChevronLeft size={28} className="group-hover:-translate-x-0.5 transition-transform" />
                        </button>
                        <button onClick={nextSlide} className="pointer-events-auto w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white transition-transform duration-300 hover:scale-105 group">
                            <ChevronRight size={28} className="group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                )}

                {/* Text Content overlay */}
                <div className={`relative z-30 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto w-full transition-colors duration-700 ${bannerSlides[currentSlide].mainTextColor}`}>
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={currentSlide}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col items-center"
                        >
                            <span className={`${bannerSlides[currentSlide].categoryColor} tracking-[0.3em] text-sm md:text-base uppercase mb-8 block font-medium`}>
                                {bannerSlides[currentSlide].category}
                            </span>
                            <motion.h2 
                                className="text-4xl md:text-6xl font-banner font-light mb-8 leading-tight tracking-wide drop-shadow-2xl cursor-default select-none"
                                whileHover={{
                                    opacity: [1, 0.3, 1],
                                    scale: [1, 1.03, 1],
                                    textShadow: [
                                        "0px 10px 25px rgba(0,0,0,0.4)", 
                                        "0px 0px 30px rgba(255,255,255,0.9)", 
                                        "0px 10px 25px rgba(0,0,0,0.4)"
                                    ]
                                }}
                                whileTap={{
                                    opacity: [1, 0.3, 1],
                                    scale: [1, 1.03, 1],
                                    textShadow: [
                                        "0px 10px 25px rgba(0,0,0,0.4)", 
                                        "0px 0px 30px rgba(255,255,255,0.9)", 
                                        "0px 10px 25px rgba(0,0,0,0.4)"
                                    ]
                                }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                            >
                                {bannerSlides[currentSlide].namePrefix} <span className={`font-signature ${bannerSlides[currentSlide].suffixColor} font-normal tracking-wide text-6xl md:text-8xl ml-2 drop-shadow-lg`}>{bannerSlides[currentSlide].nameSuffix}</span>
                            </motion.h2>
                            <div className="flex gap-4 justify-center mb-8">
                                {bannerSlides[currentSlide].notes.map((note, idx) => (
                                    <span key={idx} className={`text-xs md:text-sm tracking-[0.2em] uppercase border ${bannerSlides[currentSlide].tagClasses} px-5 py-2 rounded-full backdrop-blur-md`}>
                                        {note}
                                    </span>
                                ))}
                            </div>
                            <p className={`${bannerSlides[currentSlide].descColor} text-base md:text-lg mb-10 max-w-lg mx-auto font-light leading-relaxed drop-shadow-md`}>
                                {bannerSlides[currentSlide].desc}
                            </p>
                            <button className={`${bannerSlides[currentSlide].btnClasses} px-10 py-4 uppercase tracking-widest text-sm font-medium transition-all duration-300 flex items-center gap-3 group`}>
                                Shop Now
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Featured Products */}
            {/* Added relative and z-20 so it renders on top of the sliding image, allowing hover events to work on the transparent empty card */}
            <section className="py-32 px-6 max-w-7xl mx-auto relative z-20 mt-32">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h3 className="text-3xl font-light mb-4">Signature Scents</h3>
                        <p className="text-neutral-400 font-light">Curated selection of our most loved fragrances</p>
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-amber-500 transition-colors">
                        View All <ArrowRight size={16} />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {[
                        { name: "Sparkling Fresh", notes: "Aqua, Marine, Lemon", price: "$150", img: "/perfume.jpg" },
                        { name: "Oud Royal", notes: "Agarwood, Rose, Amber", price: "$280", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop" },
                        { name: "Musk Velvet", notes: "White Musk, Vanilla, Cedar", price: "$195", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop" },
                        { name: "Amber Whisper", notes: "Amber, Sandalwood, Patchouli", price: "$225", img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop" }
                    ].map((product, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] md:aspect-square overflow-hidden mb-6 bg-neutral-900 rounded-sm">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-neutral-950/80 to-transparent">
                                    <button className="w-full bg-white text-black py-3 uppercase tracking-widest text-xs font-medium hover:bg-amber-500 hover:text-white transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-lg font-medium mb-1 group-hover:text-amber-500 transition-colors">{product.name}</h4>
                                    <p className="text-sm text-neutral-500 font-light">{product.notes}</p>
                                </div>
                                <span className="text-amber-500">{product.price}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Brand Story */}
            <section className="py-32 bg-neutral-900 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #f59e0b 0%, transparent 50%)' }} />
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div className="aspect-square relative">
                        <img
                            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1200&auto=format&fit=crop"
                            alt="Artisan at work"
                            className="w-full h-full object-cover grayscale block mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all duration-1000"
                        />
                    </div>
                    <div className="max-w-lg">
                        <span className="text-amber-500 tracking-[0.3em] text-sm uppercase mb-4 block">The Heritage</span>
                        <h3 className="text-4xl font-light mb-8 leading-snug">The Art of Fine <br />Perfume Making</h3>
                        <p className="text-neutral-400 font-light leading-relaxed mb-8 text-lg">
                            For generations, our master perfumers have traveled the world sourcing the rarest ingredients.
                            From the deep oud forests of Southeast Asia to the rose valleys of Taif, every drop tells a story
                            of passion, patience, and perfection.
                        </p>
                        <div className="flex items-center gap-8">
                            <div>
                                <span className="block text-3xl font-light text-white mb-2">50+</span>
                                <span className="text-xs uppercase tracking-widest text-neutral-500">Years of Heritage</span>
                            </div>
                            <div className="w-px h-12 bg-white/10"></div>
                            <div>
                                <span className="block text-3xl font-light text-white mb-2">100%</span>
                                <span className="text-xs uppercase tracking-widest text-neutral-500">Natural Oils</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-neutral-950 py-20 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-light tracking-[0.2em] uppercase mb-6">Hijaz</h2>
                        <p className="text-neutral-400 max-w-sm font-light leading-relaxed">
                            Elevating the senses through the ancient art of perfumery. Discover your signature scent.
                        </p>
                    </div>
                    <div>
                        <h4 className="uppercase tracking-widest text-sm mb-6 text-white font-medium">Explore</h4>
                        <ul className="space-y-4 text-neutral-400 font-light">
                            <li><a href="#" className="hover:text-amber-500 transition-colors">All Perfumes</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Gift Sets</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Bespoke Services</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Our Boutiques</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="uppercase tracking-widest text-sm mb-6 text-white font-medium">Assistance</h4>
                        <ul className="space-y-4 text-neutral-400 font-light">
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-amber-500 transition-colors">Track Order</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 uppercase tracking-widest">
                    <p>&copy; 2026 Hijaz Perfumes. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Facebook</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
