function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="mt-4" aria-label="صفحه‌بندی محصولات">
      <ul className="pagination justify-content-center">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <li className={`page-item ${page === currentPage ? "active" : ""}`} key={page}>
            <button className="page-link" onClick={() => onPageChange(page)}>{page.toLocaleString("fa-IR")}</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Pagination;
