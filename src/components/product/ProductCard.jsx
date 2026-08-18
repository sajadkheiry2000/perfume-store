import { Link } from "react-router-dom";

import Button from "../common/Button";
import RatingStars from "../common/RatingStars";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

import { formatPrice } from "../../utils/formatPrice";

function ProductCard({
    product,
    showActions = true,
}) {
    const { addToCart } = useCart();

    const {
        toggleWishlist,
        isInWishlist,
    } = useWishlist();

    const liked = isInWishlist(product.id);

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.images[0]}
                        alt={product.name}
                        className="product-image"
                    />
                </Link>

                <button
                    className={`wishlist-btn ${liked ? "active" : ""}`}
                    onClick={() => toggleWishlist(product)}
                    aria-label="افزودن به علاقه‌مندی‌ها"
                >
                    <i
                        className={
                            liked
                                ? "bi bi-heart-fill"
                                : "bi bi-heart"
                        }
                    ></i>
                </button>

                <span className="product-badge">
                    {product.category[0]}
                </span>
            </div>

            <div className="product-card-body ">
                <p className="product-brand">
                    {product.brand}
                </p>

                <h3 className="product-title">
                    <Link to={`/product/${product.id}`}>
                        {product.name}
                    </Link>
                </h3>

                <RatingStars
                    rating={product.rating}
                    reviewsCount={product.reviewsCount}
                />

                <p className="product-price">
                    {formatPrice(product.price)}
                </p>

                {showActions && (
                    <Button
                        variant="gold"
                        className="w-100"
                        onClick={() => addToCart(product)}
                        disabled={product.stockStatus !== "in-stock"}
                    >
                        {product.stockStatus === "in-stock"
                            ? "افزودن به سبد خرید"
                            : "ناموجود"}
                    </Button>
                )}
            </div>
        </div>
    );
}

export default ProductCard;
