import { useState } from "react";
import PageHeader from "../components/layout/PageHeader";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

function Contact() {
  const [formData, setFormData] = useState({ fullName: "", email: "", subject: "", message: "" });
  const [successMessage, setSuccessMessage] = useState("");
  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage("پیام شما با موفقیت ثبت شد. تیم Scentora به‌زودی پاسخ می‌دهد.");
    setFormData({ fullName: "", email: "", subject: "", message: "" });
  };
  return (
    <>
      <PageHeader title="تماس با ما" subtitle="برای پرسش درباره محصولات، سفارش‌ها یا انتخاب رایحه مناسب با ما در ارتباط باشید." />
      <section className="contact-page py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="contact-form-card">
                <h2>ارسال پیام</h2>
                {successMessage && <div className="alert alert-success">{successMessage}</div>}
                <form onSubmit={handleSubmit}>
                  <Input label="نام کامل" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="نام و نام خانوادگی" required />
                  <Input label="ایمیل" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="example@email.com" required />
                  <Input label="موضوع" name="subject" value={formData.subject} onChange={handleChange} placeholder="موضوع پیام" required />
                  <div className="mb-3"><label htmlFor="message" className="form-label">پیام</label><textarea id="message" name="message" className="form-control scentora-input" rows="5" value={formData.message} onChange={handleChange} placeholder="متن پیام خود را وارد کنید" required></textarea></div>
                  <Button type="submit" variant="gold">ارسال پیام</Button>
                </form>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="contact-info-card">
                <h2>اطلاعات تماس</h2>
                <p><i className="bi bi-geo-alt"></i> تبریز، خیابان ولیعصر، مرکز خرید لوکس سنتورا</p>
                <p><i className="bi bi-telephone"></i> 09142492656</p>
                <p><i className="bi bi-envelope"></i> scentora@gmail.com</p>
                <p><i className="bi bi-clock"></i> شنبه تا پنجشنبه، ۱۰ صبح تا ۸ شب</p>
                <div className="contact-socials mt-4"><i className="bi bi-instagram"></i><i className="bi bi-telegram"></i><i className="bi bi-whatsapp"></i></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Contact;
