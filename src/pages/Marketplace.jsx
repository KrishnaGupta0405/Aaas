import { useState, useEffect } from 'react';
import { agentsAPI } from '../lib/api';
import AgentCard from '../components/marketplace/AgentCard';
import FilterSidebar from '../components/marketplace/FilterSidebar';
import SearchBar from '../components/marketplace/SearchBar';

export default function Marketplace() {
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: '',
        minPrice: '',
        maxPrice: '',
        minRating: 0,
        sortBy: 'popular'
    });

    useEffect(() => {
        fetchAgents();
    }, [filters]);

    const fetchAgents = async () => {
        setLoading(true);
        try {
            const data = await agentsAPI.getAll(filters);
            setAgents(data);
        } catch (error) {
            console.error('Failed to fetch agents:', error);
        }
        setLoading(false);
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900">
            <div className="container-custom py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="font-display font-bold text-4xl mb-4">Marketplace</h1>
                    <p className="text-dark-600 dark:text-dark-400">
                        Discover automation agents built by creators worldwide
                    </p>
                </div>

                {/* Search */}
                <div className="mb-8">
                    <SearchBar
                        value={filters.search}
                        onChange={(value) => handleFilterChange('search', value)}
                    />
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <FilterSidebar
                            filters={filters}
                            onFilterChange={handleFilterChange}
                        />
                    </div>

                    {/* Agents Grid */}
                    <div className="lg:col-span-3">
                        {/* Sort */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-dark-600 dark:text-dark-400">
                                Showing {agents.length} agents
                            </p>
                            <select
                                value={filters.sortBy}
                                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                className="input-field py-2 px-4 w-auto"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="rating">Highest Rated</option>
                                <option value="newest">Newest</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                            </select>
                        </div>

                        {/* Grid */}
                        {loading ? (
                            <div className="text-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto"></div>
                                <p className="mt-4 text-dark-600 dark:text-dark-400">Loading agents...</p>
                            </div>
                        ) : agents.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-dark-600 dark:text-dark-400">No agents found</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {agents.map((agent) => (
                                    <AgentCard key={agent.id} agent={agent} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
