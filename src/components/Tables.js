import React, { useState } from 'react';

/**
 * Tables Component
 * Contains static table, sortable table, and paginated table
 * All elements have id and data-testid attributes
 */
const Tables = () => {
  // Static table data
  const staticData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager' }
  ];

  // Sortable table data
  const [sortableData, setSortableData] = useState([
    { id: 1, product: 'Laptop', price: 999, quantity: 5 },
    { id: 2, product: 'Mouse', price: 25, quantity: 50 },
    { id: 3, product: 'Keyboard', price: 75, quantity: 30 },
    { id: 4, product: 'Monitor', price: 299, quantity: 15 },
    { id: 5, product: 'Headphones', price: 149, quantity: 25 }
  ]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Paginated table data
  const allRecords = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    user: `User ${i + 1}`,
    status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Inactive' : 'Pending'
  }));
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Sorting function
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sorted = [...sortableData].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setSortableData(sorted);
  };

  // Pagination logic
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = allRecords.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(allRecords.length / recordsPerPage);

  return (
    <div className="section" id="tables" data-testid="tables-section">
      <h2>Tables</h2>

      {/* Static Table */}
      <div className="table-container">
        <h3>Static Table</h3>
        <table id="static-table" data-testid="static-table">
          <thead>
            <tr>
              <th data-testid="static-header-id">ID</th>
              <th data-testid="static-header-name">Name</th>
              <th data-testid="static-header-email">Email</th>
              <th data-testid="static-header-role">Role</th>
            </tr>
          </thead>
          <tbody id="static-table-body" data-testid="static-table-body">
            {staticData.map((row) => (
              <tr key={row.id} data-testid={`static-row-${row.id}`}>
                <td data-testid={`static-cell-id-${row.id}`}>{row.id}</td>
                <td data-testid={`static-cell-name-${row.id}`}>{row.name}</td>
                <td data-testid={`static-cell-email-${row.id}`}>{row.email}</td>
                <td data-testid={`static-cell-role-${row.id}`}>{row.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Sortable Table */}
      <div className="table-container">
        <h3>Sortable Table</h3>
        <table id="sortable-table" data-testid="sortable-table">
          <thead>
            <tr>
              <th 
                onClick={() => handleSort('id')}
                data-testid="sortable-header-id"
                style={{ cursor: 'pointer' }}
              >
                ID {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('product')}
                data-testid="sortable-header-product"
                style={{ cursor: 'pointer' }}
              >
                Product {sortConfig.key === 'product' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('price')}
                data-testid="sortable-header-price"
                style={{ cursor: 'pointer' }}
              >
                Price {sortConfig.key === 'price' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                onClick={() => handleSort('quantity')}
                data-testid="sortable-header-quantity"
                style={{ cursor: 'pointer' }}
              >
                Quantity {sortConfig.key === 'quantity' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
            </tr>
          </thead>
          <tbody id="sortable-table-body" data-testid="sortable-table-body">
            {sortableData.map((row) => (
              <tr key={row.id} data-testid={`sortable-row-${row.id}`}>
                <td data-testid={`sortable-cell-id-${row.id}`}>{row.id}</td>
                <td data-testid={`sortable-cell-product-${row.id}`}>{row.product}</td>
                <td data-testid={`sortable-cell-price-${row.id}`}>${row.price}</td>
                <td data-testid={`sortable-cell-quantity-${row.id}`}>{row.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginated Table */}
      <div className="table-container">
        <h3>Paginated Table</h3>
        <table id="paginated-table" data-testid="paginated-table">
          <thead>
            <tr>
              <th data-testid="paginated-header-id">ID</th>
              <th data-testid="paginated-header-user">User</th>
              <th data-testid="paginated-header-status">Status</th>
            </tr>
          </thead>
          <tbody id="paginated-table-body" data-testid="paginated-table-body">
            {currentRecords.map((row) => (
              <tr key={row.id} data-testid={`paginated-row-${row.id}`}>
                <td data-testid={`paginated-cell-id-${row.id}`}>{row.id}</td>
                <td data-testid={`paginated-cell-user-${row.id}`}>{row.user}</td>
                <td data-testid={`paginated-cell-status-${row.id}`}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination Controls */}
        <div className="pagination" id="pagination-controls" data-testid="pagination-controls">
          <button
            id="first-page"
            data-testid="first-page"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
          >
            First
          </button>
          <button
            id="prev-page"
            data-testid="prev-page"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span id="page-info" data-testid="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            id="next-page"
            data-testid="next-page"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
          <button
            id="last-page"
            data-testid="last-page"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tables;
