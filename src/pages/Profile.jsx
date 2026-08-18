import { Link } from "react-router-dom";

import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/layout/PageHeader";
/* اطلاعات مربوط به کاربر رو میگیره  */
import { useAuth } from "../context/AuthContext";
/* اطلاعات سبد خرید رو میگیره  */
import { useCart } from "../context/CartContext";
/* اطلاعات علاقه مندی ها */
import { useWishlist } from "../context/WishlistContext";

function Profile() {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();

    if (!user) {
        return (
            <>
                <PageHeader
                    title="پروفایل کاربری"
                    subtitle="برای مشاهده اطلاعات حساب خود وارد شوید."
                />

                <section className="container py-5">
                    <EmptyState
                        title="شما وارد حساب کاربری نشده‌اید"
                        message="برای مشاهده پروفایل، ابتدا وارد حساب خود شوید."
                        buttonText="ورود به حساب"
                        buttonLink="/login"
                        icon="bi-person"
                    />
                </section>
            </>
        );
    }

    return (
        <>
            <PageHeader
                title="پروفایل کاربری"
                subtitle="اطلاعات حساب و فعالیت‌های شما در Scentora"
            />

            <section className="profile-page py-5">
                <div className="container">
                    <div className="profile-card">
                        <h2>
                            خوش آمدید، {user.fullName}
                        </h2>

                        <p>
                            <strong>ایمیل:</strong> {user.email}
                        </p>

                        {user.phone && (
                            <p>
                                <strong>شماره موبایل:</strong> {user.phone}
                            </p>
                        )}

                        <div className="row g-3 my-4">
                            <div className="col-md-4">
                                <div className="profile-stat">
                                    <span>
                                        {cartCount.toLocaleString("fa-IR")}
                                    </span>

                                    <p>محصول در سبد خرید</p>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="profile-stat">
                                    <span>
                                        {wishlistCount.toLocaleString("fa-IR")}
                                    </span>

                                    <p>محصول علاقه‌مندی</p>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="profile-stat">
                                    <span>۰</span>

                                    <p>سفارش تکمیل‌شده</p>
                                </div>
                            </div>
                        </div>

                        <div className="mock-orders">
                            <h3>سفارش‌های نمایشی</h3>

                            <p className="text-muted">
                                هنوز سفارشی ثبت نشده است. این بخش برای
                                شبیه‌سازی پروفایل فروشگاهی طراحی شده است.
                            </p>
                        </div>

                        <div className="d-flex gap-3 mt-4 flex-wrap">
                            <Link
                                to="/products"
                                className="btn btn-gold"
                            >
                                ادامه خرید
                            </Link>

                            <Button
                                variant="outline"
                                onClick={logout}
                            >
                                خروج از حساب
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Profile;
