/* useMemo برای محاسبه محصولات فیلترشده استفاده شده است. */
import { useMemo, useState } from "react";
/* استفاده از فیلتر خاص در صفحه اصلی */
import { useSearchParams } from "react-router-dom";

import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/layout/PageHeader";
import FilterSidebar from "../components/product/FilterSidebar";
import Pagination from "../components/product/Pagination";
import ProductCard from "../components/product/ProductCard";
import SearchBar from "../components/product/SearchBar";
import SortDropdown from "../components/product/SortDropdown";

import { products } from "../data/products";

import { filterProducts } from "../utils/filterProducts";

function Products() {
  /*اینجا مقدار gender از URL گرفته می‌شود.*/
    const [searchParams] = useSearchParams();

    const initialGender = searchParams.get("gender");
    const initialCategory = searchParams.get("category");
    const initialScent = searchParams.get("scent");
  /* اینجا یک state برای متن جستجو ساخته شده است. */
    const [searchTerm, setSearchTerm] = useState("");
    /* ردیف بندی محصولات */
    const [sortValue, setSortValue] = useState("newest");
    /* شماره صفحه فعلی */
    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState({
        brands: [],
        gender: initialGender ? [initialGender] : [],
        categories: initialCategory ? [initialCategory] : [],
        scentFamily: initialScent ? [initialScent] : [],
        volumes: [],
        priceRange: "all",
    });
    /* این تابع وقتی اجرا می‌شود که کاربر یکی از فیلترهای چندگزینه‌ای را انتخاب یا حذف کند. */
    const handleFilterChange = (filterName, value) => {
        setFilters((prevFilters) => {
            const currentValues = prevFilters[filterName];

            const updatedValues = currentValues.includes(value)
                ? currentValues.filter((item) => item !== value)
                : [...currentValues, value];

            return {
                ...prevFilters,
                [filterName]: updatedValues,
            };
        });

        setCurrentPage(1);
    };

    const handlePriceChange = (value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            priceRange: value,
        }));

        setCurrentPage(1);
    };

    const clearFilters = () => {
        setFilters({
            brands: [],
            gender: [],
            categories: [],
            scentFamily: [],
            volumes: [],
            priceRange: "all",
        });

        setSearchTerm("");
        setSortValue("newest");
        setCurrentPage(1);
    };

    const filteredProducts = useMemo(
        () =>
            filterProducts(products, {
                searchTerm,
                sortValue,
                filters,
            }),
        [searchTerm, sortValue, filters]
    );

    const productsPerPage = 12;
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const visibleProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    return (
        <>
            <PageHeader
                title="محصولات Scentora"
                subtitle="رایحه دلخواه خود را بر اساس برند، جنسیت، قیمت و خانواده بویایی پیدا کنید."
            />

            <section className="products-page py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-3">
                            <FilterSidebar
                                filters={filters}
                                onFilterChange={handleFilterChange}
                                onPriceChange={handlePriceChange}
                                onClearFilters={clearFilters}
                            />
                        </div>

                        <div className="col-lg-9">
                            <div className="products-toolbar mb-4">
                                <SearchBar
                                    value={searchTerm}
                                    onChange={(value) => {
                                        setSearchTerm(value);
                                        setCurrentPage(1);
                                    }}
                                />

                                <SortDropdown
                                    value={sortValue}
                                    onChange={setSortValue}
                                />
                            </div>

                            <div className="product-count mb-3">
                                {filteredProducts.length.toLocaleString(
                                    "fa-IR"
                                )}{" "}
                                محصول پیدا شد
                            </div>

                            {filteredProducts.length === 0 ? (
                                <EmptyState
                                    title="محصولی پیدا نشد"
                                    message="فیلترها یا عبارت جستجو را تغییر دهید."
                                    buttonText="حذف فیلترها"
                                    icon="bi-search"
                                    onButtonClick={clearFilters}
                                />
                            ) : (
                                <>
                                    <div className="row g-4">
                                        {visibleProducts.map((product) => (
                                            <div
                                                className="col-sm-6 col-lg-4"
                                                key={product.id}
                                            >
                                                <ProductCard
                                                    product={product}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={setCurrentPage}
                                    />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Products;
