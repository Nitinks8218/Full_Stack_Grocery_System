
import { useEffect, useState } from "react";
import type { Product } from "../../types";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "../ProductCard";
import api from "../../config/api";
import toast from "react-hot-toast";

const PopularProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/products?sort=rating")
            .then(({ data }) => {
                setProducts(data.products || []);
            })
            .catch((error: any) => {
                toast.error(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load products"
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <section className="py-16 sm:py-20">

            <div className="max-w-7xl mx-auto">

                {/* Section heading */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">

                    <div>
                        <div className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm uppercase tracking-widest">
                            <Sparkles size={17} />
                            Customer favourites
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#173B2B] mt-3">
                            Popular Products
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Handpicked favourites for your everyday needs.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 text-[#173B2B] font-semibold hover:text-orange-500 transition-colors"
                    >
                        Explore all products
                        <ArrowRight size={18} />
                    </Link>

                </div>

                {/* Loading state */}
                {loading ? (

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div
                                key={index}
                                className="rounded-2xl bg-gray-100 animate-pulse h-64"
                            />
                        ))}
                    </div>

                ) : products.length > 0 ? (

                    /* Product cards */
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-6">

                        {products.slice(0, 10).map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}

                    </div>

                ) : (

                    /* Empty state */
                    <div className="text-center py-16 bg-[#F5F5ED] rounded-2xl">
                        <p className="text-xl font-semibold text-[#173B2B]">
                            No products available yet
                        </p>

                        <p className="text-gray-500 mt-2">
                            Please check back later.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 mt-5 bg-[#173B2B] text-white px-6 py-3 rounded-xl hover:bg-orange-500 transition-colors"
                        >
                            Browse Products
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                )}

            </div>

        </section>
    );
};

export default PopularProducts;
