import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormWrapper from "../components/auth/AuthFormWrapper";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { isValidEmail } from "../utils/validation";

function Login() {
    const navigate = useNavigate();
    /* get login function from useauth() object*/
    const { login } = useAuth();
    /* مقدار اولیه فرم دیتا است که خالیه اول مقدار دوم ست فرم دیتا که با مقادیر پرش میکنه  */
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    /* ست کردن مقادیر جدید اینپوت های پسورد و اسم  */
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
        /* اجازه ریلود شدن صفحه رو میگیره  */
        event.preventDefault();
        /* فاصله های اضافه را حذف میکند تا ببیند ایا اینپوت خالی است یا خیر */
        if (!formData.email.trim() || !formData.password.trim()) {
            return setError("لطفاً ایمیل و رمز عبور را وارد کنید.");
        }

        if (!isValidEmail(formData.email)) {
            return setError("فرمت ایمیل صحیح نیست.");
        }

        login({
            fullName: "کاربر سنتورا",
            email: formData.email,
        });

        navigate("/profile");
    };

    return (
        <AuthFormWrapper
            title="ورود به حساب کاربری"
            subtitle="برای مشاهده پروفایل و مدیریت خریدهای خود وارد شوید."
        >
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <Input
                    label="ایمیل"
                    type="email"
                    name="email"
                    /*خواندن مقدار از state */
                    value={formData.email}
                    /*اگر چیزی تایپ شد اجرا شود */
                    onChange={handleChange}
                    placeholder="example@email.com"
                />

                <Input
                    label="رمز عبور"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="رمز عبور خود را وارد کنید"
                />

                <Button
                    type="submit"
                    variant="gold"
                    className="w-100"
                >
                    ورود
                </Button>
            </form>

            <p className="text-center mt-3">
                حساب کاربری ندارید؟{" "}
                <Link to="/register">
                    ثبت‌نام کنید
                </Link>
            </p>
        </AuthFormWrapper>
    );
}

export default Login;
