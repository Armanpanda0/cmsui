// Datatable.jsx
import React, { useState, useMemo, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Datatable.css'; // UNCOMMENT THIS LINE

const Datatable = ({ columns, data, innerColumns }) => {
    const [filterText, setFilterText] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    const [itemsPerPage, setItemsPerPage] = useState(8);

    const handleSort = (column) => {
        let direction = 'asc';
        if (sortConfig.key === column && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key: column, direction });
    };

    const sortedData = useMemo(() => {
        let sortableData = [...data];
        if (sortConfig.key) {
            sortableData.sort((a, b) => {
                const aVal = sortConfig.key(a);
                const bVal = sortConfig.key(b);
                if (aVal < bVal) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (aVal > bVal) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableData;
    }, [data, sortConfig]);

    const filteredData = useMemo(() => {
        return sortedData.filter(item =>
            columns.some(column => {
                const value = column.selector(item);
                return value ? value.toString().toLowerCase().includes(filterText.toLowerCase()) : false;
            })
        );
    }, [filterText, sortedData, columns]);

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return filteredData.slice(start, end);
    }, [filteredData, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [filterText]);

    const renderPagination = () => {
        const pages = [];
        const pageRangeDisplayed = 2;
        const visiblePages = 5;

        const addPageButton = (pageNumber) => {
            pages.push(
                <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`btn btn-sm ${currentPage === pageNumber ? 'btn-active-page-no' : 'btn-outline-secondary'} mx-1`}
                >
                    {pageNumber}
                </button>
            );
        };

        if (totalPages > 0) addPageButton(1);
        if (currentPage > visiblePages) {
            pages.push(<span key="start-ellipsis" className="mx-1">...</span>);
        }
        for (let i = Math.max(currentPage - pageRangeDisplayed, 2); 
             i <= Math.min(currentPage + pageRangeDisplayed, totalPages - 1); 
             i++) {
            addPageButton(i);
        }
        if (currentPage < totalPages - visiblePages + 1) {
            pages.push(<span key="end-ellipsis" className="mx-1">...</span>);
        }
        if (totalPages > 1) addPageButton(totalPages);

        const startEntry = (currentPage - 1) * itemsPerPage + 1;
        const endEntry = Math.min(currentPage * itemsPerPage, filteredData.length);
        const entriesInfo = `Showing ${startEntry} to ${endEntry} of ${filteredData.length} entries`;

        return (
            <div className="d-flex justify-content-between align-items-center my-3 flex-wrap">
                <div className="text-muted small entries-info">{entriesInfo}</div>
                <div className="pagination-buttons">
                    <button
                        onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                        className="btn btn-sm btn-outline-secondary mx-1"
                        disabled={currentPage === 1}
                    >
                        Prev
                    </button>
                    {pages}
                    <button
                        onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                        className="btn btn-sm btn-outline-secondary mx-1"
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="datatable-container">
            <div className="d-flex justify-content-between mb-3 flex-wrap">
                <div className="d-flex align-items-center">
                    <label htmlFor="entries-per-page" className="me-2 text-white">Show:</label>
                    <select
                        id="entries-per-page"
                        className="form-select form-select-sm"
                        value={itemsPerPage}
                        onChange={handleItemsPerPageChange}
                    >
                        {[8, 10, 20, 30, 40, 50, 100].map(num => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select>
                </div>

                <div className="d-flex">
                    <div className="search-wrapper">
                        <i className="fas fa-search search-icon"></i>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="form-control form-control-sm search-bar"
                            value={filterText}
                            onChange={e => setFilterText(e.target.value)}
                        />
                        {filterText && (
                            <button 
                                className="clear-search"
                                onClick={() => setFilterText('')}
                            >
                                ×
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered table-hover">
                    <thead>
                        <tr>
                            {columns.map(column => (
                                <th
                                    key={column.name}
                                    onClick={() => handleSort(column.selector)}
                                    className={`sortable-column ${sortConfig.key === column.selector ? sortConfig.direction : ''}`}
                                    style={{ width: column.width }}
                                >
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span>{column.name}</span>
                                        {sortConfig.key === column.selector && (
                                            <span className="sort-icon-container">
                                                <i className={`fas fa-sort${sortConfig.direction === 'asc' ? '-up' : '-down'}`}></i>
                                            </span>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {columns.map((column, colIndex) => (
                                        <td key={colIndex}>
                                            {column.selector(row)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-4">
                                    <div className="empty-state">
                                        <i className="fas fa-inbox fa-2x mb-2"></i>
                                        <p>No records to display</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {filteredData.length > 0 && renderPagination()}
        </div>
    );
};

export default Datatable;