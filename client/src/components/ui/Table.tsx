import React, { useState, useMemo, ChangeEvent } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";
import { cn } from "../../lib/helpers";

/**
 * Defines the structure for a table column.
 * @template T The data type of the table rows.
 * @property {keyof T} key The key from the data object to display in this column.
 * @property {string} label The human-readable label for the column header.
 * @property {boolean} [sortable] Whether the column can be sorted.
 */
interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
}

/**
 * Defines the props for the Table component.
 * @template T The data type of the table rows.
 * @property {TableColumn<T>[]} columns Array of column definitions.
 * @property {T[]} data Array of data objects to be displayed.
 * @property {number} [itemsPerPage] Number of items to show per page. Defaults to 10.
 * @property {string} [className] Optional Tailwind CSS classes to apply to the table container.
 */
interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  itemsPerPage?: number;
  className?: string;
}

export default function Table<T>({
  columns = [],
  data = [],
  itemsPerPage = 10,
  className,
}: TableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "ascending" | "descending";
  }>({ key: null, direction: "ascending" });

  // 1. Filtering (Search) - Memoizes the filtered data for performance
  const filteredData = useMemo(() => {
    if (!searchTerm) {
      return data;
    }
    return data.filter((item) =>
      Object.values(item as object).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  // 2. Sorting - Memoizes the sorted data
  const sortedData = useMemo(() => {
    if (!sortConfig.key) {
      return filteredData;
    }
    
    // Create a new array to avoid mutating the original data
    const sorted = [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      // Robust comparison for strings and numbers
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "ascending" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      } else if (typeof aValue === "number" && typeof bValue === "number") {
        return sortConfig.direction === "ascending" ? aValue - bValue : bValue - aValue;
      }
      // Fallback for other types or non-comparable values
      return 0;
    });

    return sorted;
  }, [filteredData, sortConfig]);

  // 3. Pagination - Memoizes the data for the current page
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const currentTableData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return sortedData.slice(start, end);
  }, [sortedData, currentPage, itemsPerPage]);

  // Handles sorting when a column header is clicked
  const handleSort = (key: keyof T, sortable?: boolean) => {
    if (!sortable) return;
    let direction: "ascending" | "descending" = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  // Renders the sort icon based on the current sort configuration
  const renderSortIcon = (key: keyof T) => {
    if (sortConfig.key !== key) {
      return null;
    }
    if (sortConfig.direction === "ascending") {
      return <ChevronUp className="h-4 w-4 ml-1" />;
    }
    return <ChevronDown className="h-4 w-4 ml-1" />;
  };

  // Early return for no columns
  if (!Array.isArray(columns) || columns.length === 0) {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        <div className="text-center text-gray-500 py-8">No columns defined for this table.</div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Search Input */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset to first page on search
          }}
          className="w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto bg-gray-800 shadow-xl rounded-xl border border-gray-700">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-700 text-left text-gray-300">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`px-6 py-3 font-semibold ${
                    column.sortable
                      ? "cursor-pointer select-none hover:bg-gray-600 transition"
                      : ""
                  }`}
                  onClick={() => handleSort(column.key, column.sortable)}
                >
                  <div className="flex items-center">
                    {column.label}
                    {renderSortIcon(column.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentTableData.length > 0 ? (
              currentTableData.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-gray-700 border-t border-gray-700 transition-colors duration-200"
                >
                  {columns.map((column, cellIdx) => {
                    const cellValue = row[column.key];
                    let content: React.ReactNode;
                    
                    // Determine the content to render for the cell
                    if (React.isValidElement(cellValue)) {
                      content = cellValue;
                    } else if (cellValue === null || cellValue === undefined) {
                      content = "";
                    } else {
                      content = String(cellValue);
                    }
                    
                    return (
                      <td key={cellIdx} className="px-6 py-3 text-gray-400">
                        {content}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center text-gray-400 mt-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 transition"
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
