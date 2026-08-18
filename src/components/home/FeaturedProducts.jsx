import SectionTitle from "../common/SectionTitle";
import ProductCard from "../product/ProductCard";

function FeaturedProducts({
    title,
    subtitle,
    products,
}) {
    return (
        <section className="section-padding">
            <div className="container">
                <SectionTitle
                    title={title}
                    subtitle={subtitle}
                />

                <div className="row g-4">
                    {products.map((product) => (
                        <div
                            className="col-sm-6 col-lg-3"
                            key={product.id}
                        >
                            <ProductCard
                                product={product}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedProducts;
