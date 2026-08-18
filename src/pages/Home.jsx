import HeroSection from "../components/home/HeroSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import BrandCarousel from "../components/home/BrandCarousel";
import GenderCollections from "../components/home/GenderCollections";
import SeasonalScents from "../components/home/SeasonalScents";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import { products } from "../data/products";
import { brands } from "../data/brands";
import { testimonials } from "../data/testimonials";

function Home() {
  const featuredProducts = products.filter((product) => product.category.includes("لوکس")).slice(0, 4);
  const newArrivals = products.filter((product) => product.category.includes("جدیدترین‌ها")).slice(0, 4);
  const bestSellers = products.filter((product) => product.category.includes("پرفروش‌ها")).slice(0, 4);
  return (
    <>
      <HeroSection />
      <FeaturedProducts title="عطرهای ویژه" subtitle="انتخاب‌هایی خاص برای سلیقه‌های خاص" products={featuredProducts} />
      <FeaturedProducts title="جدیدترین رایحه‌ها" subtitle="تازه‌ترین عطرهای اضافه‌شده به کالکشن سنتورا" products={newArrivals} />
      <FeaturedProducts title="پرفروش‌ترین‌ها" subtitle="محبوب‌ترین انتخاب‌های مشتریان Scentora" products={bestSellers} />
      <BrandCarousel brands={brands} />
      <GenderCollections />
      <SeasonalScents />
      <Testimonials testimonials={testimonials} />
      <Newsletter />
    </>
  );
}
export default Home;
