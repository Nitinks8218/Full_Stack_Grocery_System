
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categoriesData } from "../../assets/assets";

const HomeCategories = () => {
    return (
        <section className="py-16 sm:py-20">

            <div className="max-w-7xl mx-auto">

                {/* Section heading */}
                <div className="flex items-end justify-between mb-10">

                    <div>
                        <span className="text-sm font-semibold tracking-widest uppercase text-orange-500">
                            Explore our collection
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#173B2B] mt-3">
                            Shop by Category
                        </h2>

                        <p className="text-gray-500 mt-3 text-sm sm:text-base">
                            Everything your kitchen needs, all in one place.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="hidden sm:flex items-center gap-2 text-[#173B2B] font-semibold hover:text-orange-500 transition-colors"
                    >
                        View all
                        <ArrowUpRight size={19} />
                    </Link>

                </div>

                {/* Category cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">

                    {categoriesData.map((cat, index) => (

                        <Link
                            key={cat.slug}
                            to={`/products?category=${cat.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="group relative overflow-hidden rounded-2xl bg-[#F5F5ED] border border-[#E9EBDD] p-4 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >

                            {/* Category image */}
                            <div className="aspect-square flex items-center justify-center mb-4">

                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                />

                            </div>

                            {/* Category name */}
                            <div className="flex items-center justify-between gap-2">

                                <h3 className="font-semibold text-[#173B2B] text-sm sm:text-base">
                                    {cat.name}
                                </h3>

                                <span className="size-8 rounded-full bg-white flex items-center justify-center text-[#173B2B] group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                    <ArrowUpRight size={16} />
                                </span>

                            </div>

                            <div className="absolute top-3 right-3 text-[10px] font-bold text-[#173B2B]/30">
                                {String(index + 1).padStart(2, "0")}
                            </div>

                        </Link>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default HomeCategories;
