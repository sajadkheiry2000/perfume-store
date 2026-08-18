import { useState } from "react";

import CartItem from "../components/cart/CartItem";
import OrderSummary from "../components/cart/OrderSummary";
import EmptyState from "../components/common/EmptyState";
import Modal from "../components/common/Modal";
import PageHeader from "../components/layout/PageHeader";

import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        cartTotal,
        clearCart,
    } = useCart();

    const [showModal, setShowModal] = useState(false);

    const shipping =
        cartTotal > 5000000 || cartTotal === 0
            ? 0
            : 250000;

    const discount =
        cartTotal > 10000000
            ? 500000
            : 0;

    const handleOrder = () => {
        setShowModal(true);
        clearCart();
    };

    return (
        <>
            <PageHeader
                title="سبد خرید"
                subtitle="محصولات انتخاب‌شده خود را بررسی و مدیریت کنید."
            />

            <section className="cart-page py-5">
                <div className="container">
                    {cartItems.length === 0 ? (
                        <EmptyState
                            title="سبد خرید شما خالی است"
                            message="برای انتخاب رایحه محبوب خود به صفحه محصولات بروید."
                            buttonText="مشاهده محصولات"
                            buttonLink="/products"
                            icon="bi-bag"
                        />
                    ) : (
                        <div className="row g-4">
                            <div className="col-lg-8">
                                <div className="cart-list">
                                    {cartItems.map((item) => (
                                        <CartItem
                                            key={`${item.id}-${item.selectedVolume}`}
                                            item={item}
                                            onIncrease={increaseQuantity}
                                            onDecrease={decreaseQuantity}
                                            onRemove={removeFromCart}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="col-lg-4">
                                <OrderSummary
                                    subtotal={cartTotal}
                                    shipping={shipping}
                                    discount={discount}
                                    onOrder={handleOrder}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <Modal
                show={showModal}
                title="سفارش نمایشی ثبت شد"
                message="این پروژه بک‌اند ندارد، اما فرایند ثبت سفارش برای نمایش تجربه کاربری شبیه‌سازی شد."
                onClose={() => setShowModal(false)}
            />
        </>
    );
}

export default Cart;
