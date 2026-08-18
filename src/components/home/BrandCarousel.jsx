import SectionTitle from "../common/SectionTitle";

function BrandCarousel({
    brands,
}) {
    return (
        <section className="brand-section py-5">
            <div className="container">
                <SectionTitle
                    title="برندهای منتخب"
                    subtitle="از معروف‌ترین خانه‌های عطر جهان"
                />

                <div className="brand-scroll">
                    {brands.map((brand) => (
                        <div
                            className="brand-card"
                            key={brand.id}
                        >
                            <h4>{brand.name}</h4>

                            <p>{brand.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BrandCarousel;
