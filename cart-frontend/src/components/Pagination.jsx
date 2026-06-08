function Pagination({
                        currentPage,
                        totalPages,
                        totalElements,
                        pageSize,
                        sortBy,
                        startItem,
                        endItem,
                        isFirstPage,
                        isLastPage,
                        pageNumbers,
                        goToPage,
                        changePageSize,
                        changeSortBy,
                    }) {
    if (totalPages === 0) return null;

    return (
        <div style={styles.container}>

            {/* Top row — sort + page size controls */}
            <div style={styles.controls}>
                <div style={styles.controlGroup}>
                    <label style={styles.label}>Sort by:</label>
                    <select
                        style={styles.select}
                        value={sortBy}
                        onChange={e => changeSortBy(e.target.value)}>
                        <option value="id">ID</option>
                        <option value="name">Name</option>
                        <option value="price">Price</option>
                        <option value="stock">Stock</option>
                    </select>
                </div>

                <div style={styles.controlGroup}>
                    <label style={styles.label}>Per page:</label>
                    <select
                        style={styles.select}
                        value={pageSize}
                        onChange={e => changePageSize(e.target.value)}>
                        <option value={3}>3</option>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                </div>

                <span style={styles.info}>
                    {totalElements > 0
                        ? `Showing ${startItem}–${endItem} of ${totalElements} products`
                        : 'No products'}
                </span>
            </div>

            {/* Bottom row — page navigation */}
            <div style={styles.nav}>

                {/* First */}
                <button
                    style={isFirstPage ? styles.btnDisabled : styles.btn}
                    onClick={() => goToPage(0)}
                    disabled={isFirstPage}>
                    «
                </button>

                {/* Prev */}
                <button
                    style={isFirstPage ? styles.btnDisabled : styles.btn}
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={isFirstPage}>
                    ‹ Prev
                </button>

                {/* Page numbers */}
                {pageNumbers().map(page => (
                    <button
                        key={page}
                        style={page === currentPage ? styles.btnActive : styles.btn}
                        onClick={() => goToPage(page)}>
                        {page + 1}
                    </button>
                ))}

                {/* Next */}
                <button
                    style={isLastPage ? styles.btnDisabled : styles.btn}
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={isLastPage}>
                    Next ›
                </button>

                {/* Last */}
                <button
                    style={isLastPage ? styles.btnDisabled : styles.btn}
                    onClick={() => goToPage(totalPages - 1)}
                    disabled={isLastPage}>
                    »
                </button>
            </div>
        </div>
    );
}

const base = {
    padding:      '6px 12px',
    border:       '1px solid #dee2e6',
    borderRadius: '4px',
    cursor:       'pointer',
    fontSize:     '0.9rem',
    fontWeight:   'bold',
    transition:   'all 0.15s',
};

const styles = {
    container: {
        marginTop:       '1.25rem',
        borderTop:       '1px solid #dee2e6',
        paddingTop:      '1rem',
    },
    controls: {
        display:         'flex',
        alignItems:      'center',
        gap:             '1.5rem',
        marginBottom:    '0.75rem',
        flexWrap:        'wrap',
    },
    controlGroup: {
        display:         'flex',
        alignItems:      'center',
        gap:             '0.4rem',
    },
    label: {
        fontSize:        '0.85rem',
        color:           '#495057',
        fontWeight:      'bold',
    },
    select: {
        padding:         '5px 8px',
        border:          '1px solid #ced4da',
        borderRadius:    '4px',
        fontSize:        '0.85rem',
        backgroundColor: '#fff',
    },
    info: {
        fontSize:        '0.85rem',
        color:           '#6c757d',
        marginLeft:      'auto',
    },
    nav: {
        display:         'flex',
        gap:             '0.4rem',
        alignItems:      'center',
        flexWrap:        'wrap',
    },
    btn: {
        ...base,
        backgroundColor: '#fff',
        color:           '#2c3e50',
    },
    btnActive: {
        ...base,
        backgroundColor: '#3498db',
        color:           '#fff',
        borderColor:     '#3498db',
    },
    btnDisabled: {
        ...base,
        backgroundColor: '#f8f9fa',
        color:           '#adb5bd',
        cursor:          'not-allowed',
        borderColor:     '#dee2e6',
    },
};

export default Pagination;