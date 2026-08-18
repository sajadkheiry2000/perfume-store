import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container text-center">
        <span className="not-found-code">۴۰۴</span>
        <h1>این رایحه پیدا نشد!</h1>
        <p className="text-muted">صفحه‌ای که به دنبال آن هستید وجود ندارد یا آدرس آن اشتباه وارد شده است.</p>
        <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
          <Link to="/" className="btn btn-gold">بازگشت به صفحه اصلی</Link>
          <Link to="/products" className="btn btn-outline-dark">مشاهده محصولات</Link>
        </div>
      </div>
    </section>
  );
}
export default NotFound;
