import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import { asset } from "../utils/asset";

function About() {
    return (
        <>
            <PageHeader
                title="درباره Scentora"
                subtitle="جایی برای کشف رایحه‌هایی که شخصیت شما را کامل می‌کنند."
            />

            <section className="about-page py-5">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <img
                                src={asset("images/banners/about.png")}
                                alt="درباره فروشگاه سنتورا"
                                className="img-fluid rounded about-image"
                            />
                        </div>

                        <div className="col-lg-6">
                            <SectionTitle
                                title="داستان برند ما"
                                subtitle="Scentora با هدف ساخت تجربه‌ای لوکس، ساده و احساسی در خرید عطر شکل گرفته است."
                                align="start"
                            />

                            <p>
                                ما باور داریم عطر فقط یک محصول نیست؛ عطر
                                بخشی از هویت، خاطره و احساسات هر فرد است.
                                در Scentora تلاش می‌کنیم مجموعه‌ای منتخب
                                از رایحه‌های ماندگار، خاص و مناسب سبک‌های
                                مختلف زندگی ارائه دهیم.
                            </p>

                            <p>
                                این فروشگاه با تمرکز بر طراحی لوکس،
                                دسته‌بندی دقیق و تجربه کاربری ساده ساخته
                                شده تا انتخاب عطر برای کاربران راحت‌تر،
                                زیباتر و لذت‌بخش‌تر باشد.
                            </p>
                        </div>
                    </div>

                    <div className="row g-4 mt-5">
                        <div className="col-md-4">
                            <div className="about-feature-card">
                                <i className="bi bi-gem"></i>

                                <h3>حس لوکس</h3>

                                <p>
                                    طراحی مینیمال و ظریف برای تجربه‌ای
                                    شبیه فروشگاه‌های پریمیوم.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="about-feature-card">
                                <i className="bi bi-patch-check"></i>

                                <h3>انتخاب دقیق</h3>

                                <p>
                                    دسته‌بندی محصولات بر اساس برند،
                                    جنسیت، رایحه و کاربرد.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="about-feature-card">
                                <i className="bi bi-heart"></i>

                                <h3>تجربه احساسی</h3>

                                <p>
                                    تمرکز روی داستان رایحه‌ها و ارتباط
                                    احساسی کاربر با محصول.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default About;
