import React from "react";
import "./pagination.css";

const Pagination = ({ currentPage, totalPages = 10, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination-container">
      <div className="pagination" role="navigation" aria-label="Pagination">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          Previous
        </button>

        {pages.map((pageNo) => (
          <button
            key={pageNo}
            className={pageNo === currentPage ? "active" : ""}
            aria-current={pageNo === currentPage ? "page" : undefined}
            onClick={() => onPageChange(pageNo)}
          >
            {pageNo}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
