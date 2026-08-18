
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormWrapper from "../components/auth/AuthFormWrapper";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
/*برای نگهداری اطلاعات مشترک برنامه */
import { useAuth } from "../context/AuthContext";

import {
    isPasswordConfirmed,
    isValidEmail,
} from "../utils/validation";

function Register() {
    const navigate = useNavigate();
    /* از تابه یوز فقط ریجیستر را میگیریم */
    const { register } = useAuth();
    /* ساخت استیت */
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    /* این تابع زمانی که داخل اینپوت چیزی نوشته شود اجزا میشود  */
    const handleChange = (event) => {
        setFormData({
          /* مقدار های قبلی را کپی کن و نگهدار .... */
            ...formData,
            /* فیلدی که تغیر میکند را به روز رسانی کن  */
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
      /* جلوی رفرش شدن را میگیرد */
        event.preventDefault();

        if (
            !formData.fullName.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim() ||
            !formData.password.trim() ||
            !formData.confirmPassword.trim()
        ) {
            return setError("لطفاً همه فیلدها را کامل کنید.");
        }

        if (!isValidEmail(formData.email)) {
            return setError("فرمت ایمیل صحیح نیست.");
        }

        if (
            !isPasswordConfirmed(
                formData.password,
                formData.confirmPassword
            )
        ) {
            return setError("رمز عبور و تکرار آن یکسان نیستند.");
        }

        register({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
        });

        navigate("/profile");
    };

    return (
        <AuthFormWrapper
            title="ثبت‌نام در Scentora"
            subtitle="حساب کاربری خود را بسازید و تجربه خرید شخصی‌سازی‌شده داشته باشید."
        >
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <Input
                    label="نام کامل"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="نام و نام خانوادگی"
                />

                <Input
                    label="ایمیل"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                />

                <Input
                    label="شماره موبایل"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="09123456789"
                />

                <Input
                    label="رمز عبور"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="رمز عبور"
                />

                <Input
                    label="تکرار رمز عبور"
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="تکرار رمز عبور"
                />

                <Button
                    type="submit"
                    variant="gold"
                    className="w-100"
                >
                    ثبت‌نام
                </Button>
            </form>

            <p className="text-center mt-3">
                قبلاً ثبت‌نام کرده‌اید؟{" "}
                <Link to="/login">
                    وارد شوید
                </Link>
            </p>
        </AuthFormWrapper>
    );
}

export default Register;
