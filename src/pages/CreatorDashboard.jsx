import { useState, useEffect } from 'react';
import { creatorAPI } from '../lib/api';
import { Link } from 'react-router-dom';

export default function CreatorDashboard() {
    const [agents, setAgents] = useState([]);
    const [stats, setStats] = useState({ revenue: 0, runs: 0, rating: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [agentsData, revenueData] = await Promise.all([
                creatorAPI.getMyAgents(),
                creatorAPI.getRevenue()
            ]);
            setAgents(agentsData);
            setStats(revenueData.stats || { revenue: 0, runs: 0, rating: 0 });
        } catch (error) {
            console.error('Failed to fetch data:', error);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900">
            <div className="container-custom py-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="font-display font-bold text-4xl">Creator Dashboard</h1>
                    <Link to="/dashboard/creator/new" className="btn-primary">
                        + New Agent
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    {[
                        { label: 'Total Revenue', value: `$${stats.revenue}`, icon: '💰' },
                        { label: 'Total Runs', value: stats.runs?.toLocaleString(), icon: '🚀' },
                        { label: 'Avg Rating', value: stats.rating?.toFixed(1), icon: '⭐' },
                        { label: 'Active Agents', value: agents.length, icon: '⚙️' }
                    ].map((stat, index) => (
                        <div key={index} className="glass rounded-2xl p-6 border border-dark-200 dark:border-dark-700">
                            <div className="text-3xl mb-2">{stat.icon}</div>
                            <div className="text-2xl font-bold mb-1">{stat.value}</div>
                            <div className="text-sm text-dark-600 dark:text-dark-400">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Agents List */}
                <div className="glass rounded-2xl border border-dark-200 dark:border-dark-700">
                    <div className="px-6 py-4 border-b border-dark-200 dark:border-dark-700">
                        <h2 className="font-display font-bold text-xl">Your Agents</h2>
                    </div>
                    <div className="p-6">
                        {loading ? (
                            <div className="text-center py-8">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto"></div>
                            </div>
                        ) : agents.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-dark-600 dark:text-dark-400 mb-4">No agents yet</p>
                                <Link to="/dashboard/creator/new" className="btn-primary">
                                    Create Your First Agent
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {agents.map((agent) => (
                                    <div key={agent.id} className="flex items-center justify-between p-4 border border-dark-200 dark:border-dark-700 rounded-xl hover:border-brand-500 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="text-3xl">{agent.icon}</div>
                                            <div>
                                                <h3 className="font-semibold">{agent.name}</h3>
                                                <p className="text-sm text-dark-600 dark:text-dark-400">
                                                    {agent.runs} runs • ${agent.revenue} earned
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-3 py-1 rounded-full text-sm ${agent.status === 'active'
                                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                                                    : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600'
                                                }`}>
                                                {agent.status}
                                            </span>
                                            <Link to={`/agent/${agent.id}`} className="btn-secondary text-sm py-2 px-4">
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
