import { Link } from "react-router-dom";

function EmptyState({
    title,
    message,
    buttonText,
    buttonLink = "/products",
    icon = "bi-bag-heart",
    onButtonClick,
}) {
    return (

        <div className="empty-state text-center py-5">
            <i className={`bi ${icon} empty-state-icon`}></i>

            <h3 className="mt-3">
                {title}
            </h3>

            <p className="text-muted">
                {message}
            </p>
            {/* اگر تکست دکمه داد شد و  وضعیت کلیک که چه تابعی اجرا بشه داده شد این اجرا میشه */}
            {buttonText && onButtonClick && (
                <button
                    onClick={onButtonClick}
                    className="btn btn-gold mt-3"
                >
                    {buttonText}
                </button>
            )}
            {/* اگر تکست و توضیح دکمه نوشته شد ولی وضعیت دکمه مشخص نشد چکار کند بصورت پیش فرض بجای تابع لینک رفتن به صفحه محصولات اجرا میشه */}
            {buttonText && !onButtonClick && (
                <Link
                    to={buttonLink}
                    className="btn btn-gold mt-3"
                >
                    {buttonText}
                </Link>
            )}
        </div>
    );
}

export default EmptyState;
