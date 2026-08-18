import PageHeader from "../components/layout/PageHeader";
import ProductCard from "../components/product/ProductCard";
import EmptyState from "../components/common/EmptyState";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlistItems } = useWishlist();
  return (
    <>
      <PageHeader title="علاقه‌مندی‌های من" subtitle="رایحه‌هایی که برای بررسی یا خرید بعدی ذخیره کرده‌اید." />
      <section className="wishlist-page py-5">
        <div className="container">
          {wishlistItems.length === 0 ? (
            <EmptyState title="لیست علاقه‌مندی‌های شما خالی است" message="با کلیک روی آیکن قلب، عطرهای مورد علاقه خود را ذخیره کنید." buttonText="مشاهده محصولات" buttonLink="/products" icon="bi-heart" />
          ) : (
            <div className="row g-4">
              {wishlistItems.map((product) => (
                <div className="col-sm-6 col-lg-3" key={product.id}><ProductCard product={product} /></div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
export default Wishlist;
