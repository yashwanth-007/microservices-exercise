function ProductFilterBar({
                              searchName,  setSearchName,
                              maxPrice,    setMaxPrice,
                              minStock,    setMinStock,
                              sortField,   setSortField,
                              sortOrder,   setSortOrder,
                              clearFilters,
                              isFiltered,
                              resultCount,
                              totalCount,
                          }) {
    return (
        <div style={styles.container}>
            <div style={styles.row}>

                {/* Name search */}
                <div style={styles.field}>
                    <label style={styles.label}>🔍 Search by name</label>
                    <input
                        style={styles.input}
                        type="text"
                        placeholder="e.g. Laptop"
                        value={searchName}
                        onChange={e => setSearchName(e.target.value)}
                    />
                </div>

                {/* Max price */}
                <div style={styles.field}>
                    <label style={styles.label}>💰 Max price ($)</label>
                    <input
                        style={styles.input}
                        type="number"
                        placeholder="e.g. 500"
                        value={maxPrice}
                        min="0"
                        onChange={e => setMaxPrice(e.target.value)}
                    />
                </div>

                {/* Min stock */}
                <div style={styles.field}>
                    <label style={styles.label}>📦 Min stock</label>
                    <input
                        style={styles.input}
                        type="number"
                        placeholder="e.g. 10"
                        value={minStock}
                        min="0"
                        onChange={e => setMinStock(e.target.value)}
                    />
                </div>

                {/* Sort field */}
                <div style={styles.field}>
                    <label style={styles.label}>↕ Sort by</label>
                    <select
                        style={styles.input}
                        value={sortField}
                        onChange={e => setSortField(e.target.value)}>
                        <option value="id">ID</option>
                        <option value="name">Name</option>
                        <option value="price">Price</option>
                        <option value="stock">Stock</option>
                    </select>
                </div>

                {/* Sort order */}
                <div style={styles.field}>
                    <label style={styles.label}>Order</label>
                    <select
                        style={styles.input}
                        value={sortOrder}
                        onChange={e => setSortOrder(e.target.value)}>
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
            </div>

            {/* Footer row — results count + clear */}
            <div style={styles.footer}>
                <span style={styles.count}>
                    Showing <strong>{resultCount}</strong> of{' '}
                    <strong>{totalCount}</strong> products
                </span>
                {isFiltered && (
                    <button style={styles.clearBtn} onClick={clearFilters}>
                        ✕ Clear filters
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        backgroundColor: '#f8f9fa',
        border:          '1px solid #dee2e6',
        borderRadius:    '8px',
        padding:         '1rem 1.25rem',
        marginBottom:    '1.25rem',
    },
    row: {
        display:        'flex',
        flexWrap:       'wrap',
        gap:            '1rem',
        alignItems:     'flex-end',
    },
    field: {
        display:        'flex',
        flexDirection:  'column',
        gap:            '0.3rem',
        minWidth:       '160px',
        flex:           1,
    },
    label: {
        fontSize:       '0.8rem',
        fontWeight:     'bold',
        color:          '#495057',
    },
    input: {
        padding:        '8px 10px',
        border:         '1px solid #ced4da',
        borderRadius:   '4px',
        fontSize:       '0.9rem',
        backgroundColor:'#fff',
    },
    footer: {
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'center',
        marginTop:      '0.75rem',
        paddingTop:     '0.75rem',
        borderTop:      '1px solid #dee2e6',
    },
    count: {
        fontSize:       '0.85rem',
        color:          '#6c757d',
    },
    clearBtn: {
        backgroundColor: 'transparent',
        border:          '1px solid #dc3545',
        color:           '#dc3545',
        padding:         '4px 12px',
        borderRadius:    '4px',
        cursor:          'pointer',
        fontSize:        '0.85rem',
    },
};

export default ProductFilterBar;