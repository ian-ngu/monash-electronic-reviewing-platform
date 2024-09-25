import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="mb-4 mt-4 flex justify-center">
      <nav>
        <ul className="inline-flex items-center -space-x-px">
          {/* Previous Page Button */}
          <li>
            <button
              className={`ml-0 rounded-l-lg border border-gray-300 bg-white px-3 py-2 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 ${
                currentPage === 1 && "cursor-not-allowed opacity-50"
              }`}
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>

          {/* Page Numbers */}
          {pages.map((page) => (
            <li key={page}>
              <button
                className={`border border-gray-300 px-3 py-2 leading-tight hover:bg-gray-100 hover:text-gray-700 ${
                  page === currentPage
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-500"
                }`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            </li>
          ))}

          {/* Next Page Button */}
          <li>
            <button
              className={`rounded-r-lg border border-gray-300 bg-white px-3 py-2 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 ${
                (totalPages < 1 || currentPage === totalPages) &&
                "cursor-not-allowed opacity-50"
              }`}
              onClick={() => onPageChange(currentPage + 1)}
              disabled={totalPages < 1 || currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;
