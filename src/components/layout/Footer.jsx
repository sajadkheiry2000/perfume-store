import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="scentora-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h4>Scentora | سنتورا</h4>
            <p>فروشگاه آنلاین عطر و ادکلن لوکس با مجموعه‌ای از رایحه‌های خاص، ماندگار و مناسب هر سلیقه.</p>
          </div>
          <div className="col-md-2">
            <h5>دسترسی سریع</h5>
            <ul>
              <li><Link to="/">خانه</Link></li>
              <li><Link to="/products">محصولات</Link></li>
              <li><Link to="/about">درباره ما</Link></li>
              <li><Link to="/contact">تماس با ما</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>دسته‌بندی‌ها</h5>
            <ul>
              <li><Link to="/products?gender=men">عطر مردانه</Link></li>
              <li><Link to="/products?gender=women">عطر زنانه</Link></li>
              <li><Link to="/products?gender=unisex">عطر یونیسکس</Link></li>
              <li><Link to="/products?category=لوکس">عطرهای لوکس</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>ارتباط با ما</h5>
            <p>ایمیل: scentora@gmail.com</p>
            <p>تلفن: 09142492656</p>
            <div className="footer-socials">
              <i className="bi bi-instagram"></i>
              <i className="bi bi-telegram"></i>
              <i className="bi bi-whatsapp"></i>
            </div>
          </div>
        </div>
        <div className="footer-bottom text-center mt-4">
          <p>© تمامی حقوق برای Scentora محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
