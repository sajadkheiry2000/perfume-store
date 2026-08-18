function RatingStars({
    rating = 0,
    reviewsCount,
}) {
  //گرد کردن امتیاز
    const fullStars = Math.round(rating);

    return (
        <div className="rating-stars d-flex align-items-center gap-1">
            <div>
                {[1, 2, 3, 4, 5].map((star) => (
                    <i
                        key={star}
                        className={
                            star <= fullStars
                                ? "bi bi-star-fill text-warning"
                                : "bi bi-star text-warning"
                        }
                    ></i>
                ))}
            </div>

            <span className="small text-muted">
                {rating.toLocaleString("fa-IR")}

                {reviewsCount !== undefined &&
                    ` (${reviewsCount.toLocaleString("fa-IR")} نظر)`}
            </span>
        </div>
    );
}

export default RatingStars;
