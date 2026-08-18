import { Link } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";

function SeasonalScents() {
  return (
    <section className="section-padding seasonal-section">
      <div className="container">
        <SectionTitle title="رایحه‌های فصلی" subtitle="انتخاب عطر بر اساس حس‌وحال فصل" />
        <div className="row g-4">
          <div className="col-md-6">
            <Link to="/products?scent=fresh" className="season-card summer-card">
              <span>تابستانی</span><h3>خنک، شفاف و انرژی‌بخش</h3><p>مناسب روزهای گرم، سفر و استفاده روزانه.</p>
            </Link>
          </div>
          <div className="col-md-6">
            <Link to="/products?scent=woody" className="season-card winter-card">
              <span>زمستانی</span><h3>گرم، چوبی و عمیق</h3><p>مناسب شب‌های سرد، مهمانی و استایل رسمی.</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default SeasonalScents;
