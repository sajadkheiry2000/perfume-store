import { Link } from "react-router-dom";

import { formatPrice } from "../../utils/formatPrice";

function CartItem({
    item,
    onIncrease,
    onDecrease,
    onRemove,
}) {
    return (
        <div className="cart-item">
            <img
                src={item.images[0]}
                alt={item.name}
                className="cart-item-image"
            />

            <div className="cart-item-info">
                <h4>
                    <Link to={`/product/${item.id}`}>
                        {item.name}
                    </Link>
                </h4>

                <p>{item.brand}</p>

                <span className="cart-volume">
                    حجم انتخاب‌شده: {item.selectedVolume}
                </span>

                <strong>
                    {formatPrice(item.price)}
                </strong>
            </div>

            <div className="cart-quantity">
                <button
                // arrow function زمانیکه روی دکمه کلیک شد تابع اجرا شود
                    onClick={() =>
                        onIncrease(
                            item.id,
                            item.selectedVolume
                            
                        )
                    }
                >
                    +
                </button>

                <span>
                    {item.quantity.toLocaleString("fa-IR")}
                </span>

                <button
                    onClick={() =>
                        onDecrease(
                            item.id,
                            item.selectedVolume
                        )
                    }
                >
                    -
                </button>
            </div>

            <button
                className="cart-remove-btn"
                onClick={() =>
                    onRemove(
                        item.id,
                        item.selectedVolume
                    )
                }
                aria-label="حذف محصول"
            >
                <i className="bi bi-trash"></i>
            </button>
        </div>
    );
}

export default CartItem;
