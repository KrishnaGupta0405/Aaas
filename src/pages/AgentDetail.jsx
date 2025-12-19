import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { agentsAPI, purchaseAPI } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';

export default function AgentDetail() {
    const { id } = useParams();
    const { isAuthenticated } = useAuth();
    const [agent, setAgent] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAgent();
    }, [id]);

    const fetchAgent = async () => {
        try {
            const data = await agentsAPI.getById(id);
            setAgent(data);
        } catch (error) {
            console.error('Failed to fetch agent:', error);
        }
        setLoading(false);
    };

    const handlePurchase = async () => {
        try {
            await purchaseAPI.purchase(id);
            alert('Purchase successful!');
        } catch (error) {
            alert('Purchase failed: ' + error.message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    if (!agent) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Agent not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900">
            <div className="container-custom py-8">
                {/* Header */}
                <div className="glass rounded-2xl p-8 border border-dark-200 dark:border-dark-700 mb-8">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-start gap-6">
                            <div className="text-6xl">{agent.icon}</div>
                            <div>
                                <h1 className="font-display font-bold text-4xl mb-2">{agent.name}</h1>
                                <p className="text-dark-600 dark:text-dark-400 mb-2">by {agent.creatorName}</p>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1">
                                        <span className="text-yellow-500">⭐</span>
                                        <span className="font-medium">{agent.rating}</span>
                                        <span className="text-dark-500 text-sm">({agent.reviewCount} reviews)</span>
                                    </div>
                                    <span className="text-dark-500">•</span>
                                    <span className="text-dark-500">{agent.runs?.toLocaleString()} runs</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold mb-2">
                                {agent.price === 0 ? (
                                    <span className="text-green-600">Free</span>
                                ) : (
                                    <span>${agent.price}</span>
                                )}
                            </div>
                            <span className="text-sm text-dark-500">{agent.pricingModel}</span>
                        </div>
                    </div>

                    <p className="text-lg mb-6">{agent.description}</p>

                    <div className="flex gap-4">
                        <Link to={`/execute/${agent.id}`} className="btn-primary">
                            Try Demo
                        </Link>
                        {agent.price > 0 && (
                            <button onClick={handlePurchase} className="btn-secondary">
                                Purchase ${agent.price}
                            </button>
                        )}
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-6 border-b border-dark-200 dark:border-dark-700">
                    <div className="flex gap-8">
                        {['overview', 'demo', 'reviews', 'docs'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-3 px-2 font-medium capitalize transition-colors ${activeTab === tab
                                        ? 'text-brand-600 border-b-2 border-brand-600'
                                        : 'text-dark-600 dark:text-dark-400 hover:text-brand-600'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="glass rounded-2xl p-8 border border-dark-200 dark:border-dark-700">
                    {activeTab === 'overview' && (
                        <div>
                            <h2 className="font-display font-bold text-2xl mb-4">Overview</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="font-semibold mb-2">Inputs</h3>
                                    <ul className="space-y-1 text-dark-600 dark:text-dark-400">
                                        {agent.inputSchema?.properties && Object.entries(agent.inputSchema.properties).map(([key, value]) => (
                                            <li key={key}>• {key} ({value.type})</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">Outputs</h3>
                                    <ul className="space-y-1 text-dark-600 dark:text-dark-400">
                                        {agent.outputSchema?.properties && Object.entries(agent.outputSchema.properties).map(([key, value]) => (
                                            <li key={key}>• {key} ({value.type})</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'demo' && (
                        <div>
                            <h2 className="font-display font-bold text-2xl mb-4">Try Demo</h2>
                            <Link to={`/execute/${agent.id}`} className="btn-primary">
                                Open Execution Panel
                            </Link>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div>
                            <h2 className="font-display font-bold text-2xl mb-4">Reviews</h2>
                            <p className="text-dark-600 dark:text-dark-400">No reviews yet</p>
                        </div>
                    )}

                    {activeTab === 'docs' && (
                        <div>
                            <h2 className="font-display font-bold text-2xl mb-4">Documentation</h2>
                            <p className="text-dark-600 dark:text-dark-400">Documentation coming soon</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
