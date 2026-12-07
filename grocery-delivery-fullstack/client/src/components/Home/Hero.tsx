
import {
    ArrowRight,
    Leaf,
    ShieldCheck,
    Truck,
    Clock,
    ShoppingBasket,
} from "lucide-react";
import { Link } from "react-router-dom";
import { heroSectionData } from "../../assets/assets";

const Hero = () => {
    return (
        <section className="relative overflow-hidden rounded-3xl bg-[#173B2B] min-h-[480px] lg:min-h-[520px]">

            {/* Background image */}
            <img
                src={heroSectionData.hero_image}
                alt="Fresh fruits and vegetables"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#102D20] via-[#173B2B]/90 to-transparent" />

            {/* Hero content */}
            <div className="relative z-10 flex items-center min-h-[480px] lg:min-h-[520px] px-6 sm:px-10 lg:px-16 py-16">

                <div className="max-w-2xl">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 mb-6">
                        <Leaf className="w-4 h-4 text-orange-400" />
                        <span className="text-sm font-semibold text-orange-300">
                            FRESH • LOCAL • EVERYDAY
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl text-white leading-tight mb-6">
                        Fresh groceries,
                        <br />
                        <span className="text-orange-400">
                            delivered to
                        </span>
                        <br />
                        your doorstep.
                    </h1>

                    {/* Description */}
                    <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
                        Shop fresh fruits, vegetables and everyday essentials.
                        Quality products for your home, all in one place.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-4 rounded-xl shadow-lg"
                        >
                            Shop Groceries
                            <ArrowRight size={19} />
                        </Link>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-4 rounded-xl"
                        >
                            Explore Products
                        </Link>

                    </div>

                    {/* Trust points */}
                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-white/90 text-sm">

                        <span className="flex items-center gap-2">
                            <Truck size={17} className="text-orange-400" />
                            Convenient delivery
                        </span>

                        <span className="flex items-center gap-2">
                            <ShieldCheck size={17} className="text-orange-400" />
                            Secure checkout
                        </span>

                        <span className="flex items-center gap-2">
                            <ShoppingBasket size={17} className="text-orange-400" />
                            Daily essentials
                        </span>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
