import { Link } from "react-router-dom";

import SectionTitle from "../common/SectionTitle";

function GenderCollections() {
    const items = [
        {
            title: "عطرهای مردانه",
            text: "رایحه‌هایی جدی، کاریزماتیک و ماندگار",
            link: "/products?gender=men",
            icon: "bi-person-standing",
        },
        {
            title: "عطرهای زنانه",
            text: "رایحه‌هایی لطیف، احساسی و لوکس",
            link: "/products?gender=women",
            icon: "bi-flower2",
        },
        {
            title: "عطرهای یونیسکس",
            text: "انتخاب‌هایی مدرن و بدون مرز",
            link: "/products?gender=unisex",
            icon: "bi-stars",
        },
    ];

    return (
        <section className="section-padding bg-soft">
            <div className="container">
                <SectionTitle
                    title="کالکشن‌های جنسیتی"
                    subtitle="برای هر سبک، یک رایحه اختصاصی"
                />
                {/* grid bootstrap => row g-4*/}
                <div className="row g-4">
                    {items.map((item) => (
                        <div
                          // boostrap . means it takes 4 pice of 12 pice of high
                            className="col-md-4"
                            key={item.title}
                        >
                            <Link
                                to={item.link}
                                className="collection-card"
                            >
                                <i className={`bi ${item.icon}`}></i>

                                <h3>{item.title}</h3>

                                <p>{item.text}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default GenderCollections;
