function Input({
    label,
    type = "text",
    name,
    value,
    onChange,
    placeholder = "",
    error = "",
    // لزوم پر کردن فیلد
    required = false,
}) {
    return (
        <div className="mb-3">
            {label && (
                <label
                    htmlFor={name}
                    className="form-label"
                >
                    {label}
                </label>
            )}

            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className={`form-control scentora-input ${
                  // اگر ارور بود کلاس is-invalid رو اجرا کن
                  //isinvalid کلاس بوت استرپ است
                    error ? "is-invalid" : ""
                }`}
            />

            {error && (
                <div className="invalid-feedback">
                    {error}
                </div>
            )}
        </div>
    );
}

export default Input;
