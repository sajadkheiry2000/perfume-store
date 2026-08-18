import ProductCard from "./ProductCard";
import SectionTitle from "../common/SectionTitle";

function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null;
  return (
    <section className="related-products mt-5">
      <SectionTitle title="رایحه‌های مشابه" subtitle="محصولاتی که ممکن است با سلیقه شما هماهنگ باشند" />
      <div className="row g-4">
        {products.slice(0, 4).map((product) => (
          <div className="col-sm-6 col-lg-3" key={product.id}><ProductCard product={product} /></div>
        ))}
      </div>
    </section>
  );
}
export default RelatedProducts;
