import { useState, useMemo } from 'react';

function useProductFilter(products) {

    const [searchName,  setSearchName]  = useState('');
    const [maxPrice,    setMaxPrice]    = useState('');
    const [minStock,    setMinStock]    = useState('');
    const [sortField,   setSortField]   = useState('id');
    const [sortOrder,   setSortOrder]   = useState('asc');

    // useMemo — only recalculates when products or filter values change
    const filtered = useMemo(() => {
        let result = [...products];

        // Filter by name (case-insensitive)
        if (searchName.trim()) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchName.toLowerCase().trim())
            );
        }

        // Filter by max price
        if (maxPrice !== '' && Number(maxPrice) >= 0) {
            result = result.filter(p => p.price <= Number(maxPrice));
        }

        // Filter by minimum stock
        if (minStock !== '' && Number(minStock) >= 0) {
            result = result.filter(p => p.stock >= Number(minStock));
        }

        // Sort
        result.sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];

            // String comparison for name field
            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
                if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
                if (valA > valB) return sortOrder === 'asc' ?  1 : -1;
                return 0;
            }

            // Numeric comparison for price / stock / id
            return sortOrder === 'asc' ? valA - valB : valB - valA;
        });

        return result;
    }, [products, searchName, maxPrice, minStock, sortField, sortOrder]);

    const clearFilters = () => {
        setSearchName('');
        setMaxPrice('');
        setMinStock('');
        setSortField('id');
        setSortOrder('asc');
    };

    const isFiltered = searchName || maxPrice || minStock ||
        sortField !== 'id' || sortOrder !== 'asc';

    return {
        // filter state
        searchName, setSearchName,
        maxPrice,   setMaxPrice,
        minStock,   setMinStock,
        sortField,  setSortField,
        sortOrder,  setSortOrder,
        // results
        filtered,
        // helpers
        clearFilters,
        isFiltered,
        resultCount: filtered.length,
        totalCount:  products.length,
    };
}

export default useProductFilter;