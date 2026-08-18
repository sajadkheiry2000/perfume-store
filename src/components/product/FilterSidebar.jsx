import { brands } from "../../data/brands";
import { categories } from "../../data/categories";
import { scentLabels } from "../../data/scentLabels";

function FilterSidebar({ filters, onFilterChange, onPriceChange, onClearFilters }) {
  const scentFamilies = ["fresh", "sweet", "woody", "spicy", "oriental"];
  const volumes = ["30ml", "50ml", "100ml"];

  return (
    <aside className="filter-sidebar">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>فیلترها</h4>
        <button className="btn btn-sm btn-outline-dark" onClick={onClearFilters}>حذف</button>
      </div>

      <div className="filter-group">
        <h5>برند</h5>
        {brands.map((brand) => (
          <label key={brand.id} className="filter-option">
            <input type="checkbox" checked={filters.brands.includes(brand.name)} onChange={() => onFilterChange("brands", brand.name)} />
            <span>{brand.name}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>دسته‌بندی</h5>
        {categories.map((category) => (
          <label key={category.id} className="filter-option">
            <input type="checkbox" checked={filters.categories.includes(category.value)} onChange={() => onFilterChange("categories", category.value)} />
            <span>{category.title}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>جنسیت</h5>
        <label className="filter-option"><input type="checkbox" checked={filters.gender.includes("men")} onChange={() => onFilterChange("gender", "men")} /><span>مردانه</span></label>
        <label className="filter-option"><input type="checkbox" checked={filters.gender.includes("women")} onChange={() => onFilterChange("gender", "women")} /><span>زنانه</span></label>
        <label className="filter-option"><input type="checkbox" checked={filters.gender.includes("unisex")} onChange={() => onFilterChange("gender", "unisex")} /><span>یونیسکس</span></label>
      </div>

      <div className="filter-group">
        <h5>خانواده رایحه</h5>
        {scentFamilies.map((family) => (
          <label key={family} className="filter-option">
            <input type="checkbox" checked={filters.scentFamily.includes(family)} onChange={() => onFilterChange("scentFamily", family)} />
            <span>{scentLabels[family]}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>حجم</h5>
        {volumes.map((volume) => (
          <label key={volume} className="filter-option">
            <input type="checkbox" checked={filters.volumes.includes(volume)} onChange={() => onFilterChange("volumes", volume)} />
            <span>{volume}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>محدوده قیمت</h5>
        <select className="form-select" value={filters.priceRange} onChange={(event) => onPriceChange(event.target.value)}>
          <option value="all">همه قیمت‌ها</option>
          <option value="budget">زیر ۶ میلیون تومان</option>
          <option value="mid">۶ تا ۱۱ میلیون تومان</option>
          <option value="luxury">بالای ۱۱ میلیون تومان</option>
        </select>
      </div>
    </aside>
  );
}
export default FilterSidebar;
