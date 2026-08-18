import { formatPrice } from "../../utils/formatPrice";

import Button from "../common/Button";

function OrderSummary({
    subtotal,
    shipping = 0,
    discount = 0,
    // تابعی که بعد از کیلیک رو دکمه پایان اجرا میشود
    onOrder,
}) {
    const total = subtotal + shipping - discount;

    return (
        <div className="order-summary">
            <h3> مجموع سفارشات</h3>

            <div className="summary-row">
                <span>جمع قیمت</span>

                <strong>
                    {formatPrice(subtotal)}
                </strong>
            </div>

            <div className="summary-row">
                <span>هزینه ارسال</span>

                <strong>
                    {shipping === 0
                        ? "رایگان"
                        : formatPrice(shipping)}
                </strong>
            </div>

            <div className="summary-row">
                <span>تخفیف</span>

                <strong>
                    {formatPrice(discount)}
                </strong>
            </div>

            <hr />

            <div className="summary-row total">
                <span>مبلغ نهایی</span>

                <strong>
                    {formatPrice(total)}
                </strong>
            </div>

            <Button
                variant="gold"
                className="w-100 mt-3"
                onClick={onOrder}
            >
                ثبت سفارش
            </Button>
        </div>
    );
}

export default OrderSummary;
