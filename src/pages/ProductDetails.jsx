import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import ProductGallery from "../components/product/ProductGallery";
import RatingStars from "../components/common/RatingStars";
import Button from "../components/common/Button";
import FragrancePyramid from "../components/product/FragrancePyramid";
import RelatedProducts from "../components/product/RelatedProducts";
import { products } from "../data/products";
import { formatPrice } from "../utils/formatPrice";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const [selectedVolume, setSelectedVolume] = useState(product?.volumeOptions?.[1] || "50ml");
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <section className="container py-5 text-center">
        <h1>محصول مورد نظر پیدا نشد</h1>
        <p className="text-muted">ممکن است آدرس محصول اشتباه باشد یا این محصول حذف شده باشد.</p>
        <Link to="/products" className="btn btn-gold mt-3">بازگشت به محصولات</Link>
      </section>
    );
  }

  const relatedProducts = products.filter((item) => item.id !== product.id && (item.brand === product.brand || item.gender === product.gender));
  const liked = isInWishlist(product.id);
  const handleAddToCart = () => addToCart({ ...product, selectedVolume });

  return (
    <section className="product-details-page py-5">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-6"><ProductGallery images={product.images} productName={product.name} /></div>
          <div className="col-lg-6">
            <span className="product-detail-brand">{product.brand}</span>
            <h1 className="product-detail-title">{product.name}</h1>
            <RatingStars rating={product.rating} reviewsCount={product.reviewsCount} />
            <p className="product-detail-price">{formatPrice(product.price)}</p>
            <p className="product-detail-description">{product.description}</p>
            <div className="volume-options my-4">
              <h5>انتخاب حجم</h5>
              <div className="d-flex gap-2 flex-wrap">
                {product.volumeOptions.map((volume) => (
                  <button key={volume} className={`volume-btn ${selectedVolume === volume ? "active" : ""}`} onClick={() => setSelectedVolume(volume)}>{volume}</button>
                ))}
              </div>
            </div>
            <div className="stock-status mb-4">وضعیت موجودی: <strong>{product.stockStatus === "in-stock" ? "موجود" : "ناموجود"}</strong></div>
            <div className="d-flex gap-3 flex-wrap">
              <Button variant="gold" onClick={handleAddToCart} disabled={product.stockStatus !== "in-stock"}>افزودن به سبد خرید</Button>
              <Button variant="outline" onClick={() => toggleWishlist(product)}>{liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}</Button>
            </div>
          </div>
        </div>
        <div className="mt-5"><FragrancePyramid topNotes={product.topNotes} heartNotes={product.heartNotes} baseNotes={product.baseNotes} /></div>
        <RelatedProducts products={relatedProducts} />
      </div>
    </section>
  );
}
export default ProductDetails;
