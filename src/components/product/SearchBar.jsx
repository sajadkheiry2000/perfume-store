function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar mb-4">
      <label htmlFor="productSearch" className="form-label">جستجوی عطر</label>
      <div className="input-group">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input id="productSearch" type="text" className="form-control" placeholder="نام عطر، برند یا رایحه را جستجو کنید..." value={value} onChange={(event) => onChange(event.target.value)} />
      </div>
    </div>
  );
}
export default SearchBar;
