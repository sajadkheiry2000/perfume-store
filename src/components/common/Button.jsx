function Button({
  // اطلاعات نوشته شده روی دکمه
    children,
    type = "button",
    variant = "gold",
    onClick,
    className = "",
    disabled = false,
}) {
    const buttonClass = `btn scentora-btn scentora-btn-${variant} ${className}`;

    return (
        <button
            type={type}
            className={buttonClass}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
         /* children نمایش اطلاعات نوشته شده بروی دکمه  */
    );
}

export default Button;
