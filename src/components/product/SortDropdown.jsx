function SortDropdown({ value, onChange }) {
  return (
    <div className="sort-dropdown mb-4">
      <label htmlFor="sortProducts" className="form-label">مرتب‌سازی</label>
      <select id="sortProducts" className="form-select" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="newest">جدیدترین</option>
        <option value="price-low">ارزان‌ترین</option>
        <option value="price-high">گران‌ترین</option>
        <option value="rating">بیشترین امتیاز</option>
        <option value="popular">پرفروش‌ترین</option>
      </select>
    </div>
  );
}
export default SortDropdown;
