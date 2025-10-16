import React, { useState } from "react";
import Pagination from "./pagination";
import "./products.css";

const PaginationTest = () => {
  const dummyData = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
  }));
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const start = (currentPage - 1) * itemsPerPage;
  const visible = dummyData.slice(start, start + itemsPerPage);

  return (
    <div className="app-shell">
      <h1>Pagination</h1>

      <ul className="products">
        {visible.map((item) => (
          <li key={item.id} className="product-card">
            <div className="product-avatar">{item.id}</div>
            <div>
              <div className="product-name">{item.name}</div>
              <div className="product-meta">ID #{item.id}</div>
            </div>
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(dummyData.length / itemsPerPage)}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default PaginationTest;
