import { Link } from "react-router-dom";
import { asset } from "../../utils/asset";

function HeroSection() {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="row align-items-center gy-4">
                    <div className="col-lg-6">
                        <span className="hero-label">
                            Luxury Fragrance Store
                        </span>

                        <h1>
                            رایحه‌ای که شخصیت شما را <span>امضا می‌کند</span>
                        </h1>

                        <p>
                            مجموعه‌ای منتخب از عطرهای لوکس، ماندگار و خاص
                            برای لحظه‌هایی که می‌خواهید فراموش نشوید.
                        </p>

                        <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start">
                            <Link
                                to="/products"
                                className="btn btn-gold"
                            >
                                مشاهده محصولات
                            </Link>

                            <Link
                                to="/products?category=لوکس"
                                className="btn btn-outline-light"
                            >
                                کالکشن لوکس
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="hero-image-box">
                            <img
                                src={asset("images/banners/ChatGPT 1.png")}
                                alt="عطر لوکس سنتورا"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
