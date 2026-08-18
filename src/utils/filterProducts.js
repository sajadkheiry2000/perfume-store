export function filterProducts(products, options) {
  const { searchTerm, sortValue, filters } = options;
  let result = [...products];

  if (searchTerm.trim()) {
    const search = searchTerm.trim().toLowerCase();
    result = result.filter((product) => {
      return (
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        
        product.topNotes.toLowerCase().includes(search) ||
        product.heartNotes.toLowerCase().includes(search) ||
        product.baseNotes.toLowerCase().includes(search)
      );
    });
  }

  if (filters.brands.length > 0) {
    result = result.filter((product) => filters.brands.includes(product.brand));
  }

  if (filters.gender.length > 0) {
    result = result.filter((product) => filters.gender.includes(product.gender));
  }

  if (filters.categories.length > 0) {
    result = result.filter((product) => product.category.some((item) => filters.categories.includes(item)));
  }

  if (filters.scentFamily.length > 0) {
    result = result.filter((product) =>
      product.scentFamily.some((family) => filters.scentFamily.includes(family))
    );
  }

  if (filters.volumes.length > 0) {
    result = result.filter((product) => product.volumeOptions.some((volume) => filters.volumes.includes(volume)));
  }

  if (filters.priceRange !== "all") {
    result = result.filter((product) => {
      if (filters.priceRange === "budget") return product.price < 6000000;
      if (filters.priceRange === "mid") return product.price >= 6000000 && product.price < 11000000;
      if (filters.priceRange === "luxury") return product.price >= 11000000;
      return true;
    });
  }

  switch (sortValue) {
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "popular":
      result.sort((a, b) => b.reviewsCount - a.reviewsCount);
      break;
    case "newest":
    default:
      result.sort((a, b) => b.id - a.id);
      break;
  }

  return result;
}
