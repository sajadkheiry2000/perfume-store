import SectionTitle from "../common/SectionTitle";
import RatingStars from "../common/RatingStars";

function Testimonials({ testimonials }) {
  return (
    <section className="section-padding bg-soft">
      <div className="container">
        <SectionTitle title="نظر مشتریان" subtitle="تجربه کاربران از خرید در Scentora" />
        <div className="row g-4">
          {testimonials.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.id}>
              <div className="testimonial-card">
                <RatingStars rating={item.rating} />
                <p>«{item.comment}»</p>
                <h4>{item.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;
