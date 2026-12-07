
import AppPromoBanner from "../components/Home/AppPromoBanner";
import Features from "../components/Home/Features";
import Hero from "../components/Home/Hero";
import HomeCategories from "../components/Home/HomeCategories";
import Newsletter from "../components/Home/Newsletter";
import PopularProducts from "../components/Home/PopularProducts";

const Home = () => {
    return (
        <div className="min-h-screen max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
            <Hero />
            <Features />
            <HomeCategories />
            <PopularProducts />
            <AppPromoBanner />
            <Newsletter />
        </div>
    );
};

export default Home;
