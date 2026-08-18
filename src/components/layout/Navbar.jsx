import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

function Navbar() {
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    const { user } = useAuth();

    return (
        <nav className="navbar navbar-expand-lg scentora-navbar sticky-top">
            <div className="container">
                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    Scentora{" "}
                    <span className="brand-gold">
                        | سنتورا
                    </span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#scentoraNavbar"
                    aria-controls="scentoraNavbar"
                    aria-expanded="false"
                    aria-label="باز کردن منو"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="scentoraNavbar"
                >
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/"
                            >
                                خانه
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/products"
                            >
                                محصولات
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/about"
                            >
                                درباره ما
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/contact"
                            >
                                تماس با ما
                            </NavLink>
                        </li>
                    </ul>

                    <div className="d-flex align-items-center gap-3">
                        <Link
                            to="/wishlist"
                            className="nav-icon-link"
                            aria-label="علاقه‌مندی‌ها"
                        >
                            <i className="bi bi-heart"></i>

                            {wishlistCount > 0 && (
                                <span>
                                    {wishlistCount.toLocaleString(
                                        "fa-IR"
                                    )}
                                </span>
                            )}
                        </Link>

                        <Link
                            to="/cart"
                            className="nav-icon-link"
                            aria-label="سبد خرید"
                        >
                            <i className="bi bi-bag"></i>

                            {cartCount > 0 && (
                                <span>
                                    {cartCount.toLocaleString(
                                        "fa-IR"
                                    )}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <Link
                                to="/profile"
                                className="btn btn-gold btn-sm"
                            >
                                پروفایل
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                className="btn btn-outline-dark btn-sm"
                            >
                                ورود
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
