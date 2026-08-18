import { useState } from "react";
import Button from "../common/Button";

function Newsletter() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!email.trim()) {
            setMessage("لطفاً ایمیل خود را وارد کنید.");

            return;
        }

        setMessage("ایمیل شما با موفقیت ثبت شد.");
        setEmail("");
    };

    return (
        <section className="newsletter-section">
            <div className="container text-center">
                <h2>عضویت در خبرنامه Scentora</h2>

                <p>
                    از جدیدترین رایحه‌ها، پیشنهادهای ویژه و کالکشن‌های لوکس
                    باخبر شوید.
                </p>

                <form
                    className="newsletter-form"
                    onSubmit={handleSubmit}
                >
                    <input
                        type="email"
                        placeholder="ایمیل خود را وارد کنید"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                    />

                    <Button
                        type="submit"
                        variant="gold"
                    >
                        عضویت
                    </Button>
                </form>

                {message && (
                    <p className="newsletter-message">
                        {message}
                    </p>
                )}
            </div>
        </section>
    );
}

export default Newsletter;
