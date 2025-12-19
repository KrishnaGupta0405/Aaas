export default function FilterSidebar({ filters, onFilterChange }) {
    const categories = [
        'Data Processing',
        'Data Collection',
        'Data Tools',
        'Dev Tools',
        'AI/ML',
        'Marketing',
        'Productivity'
    ];

    return (
        <div className="glass rounded-2xl p-6 border border-dark-200 dark:border-dark-700 sticky top-24">
            <h3 className="font-display font-bold text-lg mb-4">Filters</h3>

            {/* Category */}
            <div className="mb-6">
                <label className="block font-medium text-sm mb-2">Category</label>
                <select
                    value={filters.category}
                    onChange={(e) => onFilterChange('category', e.target.value)}
                    className="input-field py-2"
                >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* Price Range */}
            <div className="mb-6">
                <label className="block font-medium text-sm mb-2">Price Range</label>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => onFilterChange('minPrice', e.target.value)}
                        className="input-field py-2"
                    />
                    <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => onFilterChange('maxPrice', e.target.value)}
                        className="input-field py-2"
                    />
                </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
                <label className="block font-medium text-sm mb-2">Minimum Rating</label>
                <div className="space-y-2">
                    {[4, 3, 2, 1].map(rating => (
                        <button
                            key={rating}
                            onClick={() => onFilterChange('minRating', rating)}
                            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${filters.minRating === rating
                                    ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600'
                                    : 'hover:bg-dark-100 dark:hover:bg-dark-800'
                                }`}
                        >
                            {'⭐'.repeat(rating)} & up
                        </button>
                    ))}
                </div>
            </div>

            {/* Reset */}
            <button
                onClick={() => onFilterChange('reset', true)}
                className="w-full btn-secondary py-2 text-sm"
            >
                Reset Filters
            </button>
        </div>
    );
}
