import { useState, useEffect } from 'react';
import { purchaseAPI, executionAPI } from '../lib/api';
import { Link } from 'react-router-dom';

export default function BuyerDashboard() {
    const [myAgents, setMyAgents] = useState([]);
    const [executions, setExecutions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [agentsData, executionsData] = await Promise.all([
                purchaseAPI.getMyAgents(),
                executionAPI.getHistory()
            ]);
            setMyAgents(agentsData);
            setExecutions(executionsData);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900">
            <div className="container-custom py-8">
                <h1 className="font-display font-bold text-4xl mb-8">My Dashboard</h1>

                {/* My Agents */}
                <div className="mb-8">
                    <h2 className="font-display font-bold text-2xl mb-4">My Agents</h2>
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto"></div>
                        </div>
                    ) : myAgents.length === 0 ? (
                        <div className="glass rounded-2xl p-8 border border-dark-200 dark:border-dark-700 text-center">
                            <p className="text-dark-600 dark:text-dark-400 mb-4">No agents purchased yet</p>
                            <Link to="/marketplace" className="btn-primary">
                                Browse Marketplace
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myAgents.map((agent) => (
                                <div key={agent.id} className="glass rounded-2xl p-6 border border-dark-200 dark:border-dark-700">
                                    <div className="text-4xl mb-3">{agent.icon}</div>
                                    <h3 className="font-semibold text-lg mb-2">{agent.name}</h3>
                                    <p className="text-sm text-dark-600 dark:text-dark-400 mb-4">
                                        Last run: {agent.lastRunAt ? new Date(agent.lastRunAt).toLocaleDateString() : 'Never'}
                                    </p>
                                    <Link to={`/execute/${agent.id}`} className="btn-primary w-full text-sm py-2">
                                        Run Agent
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Execution History */}
                <div>
                    <h2 className="font-display font-bold text-2xl mb-4">Recent Executions</h2>
                    <div className="glass rounded-2xl border border-dark-200 dark:border-dark-700 overflow-hidden">
                        {executions.length === 0 ? (
                            <div className="p-8 text-center text-dark-600 dark:text-dark-400">
                                No executions yet
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-dark-50 dark:bg-dark-800 border-b border-dark-200 dark:border-dark-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-sm font-medium">Agent</th>
                                            <th className="px-6 py-3 text-left text-sm font-medium">Status</th>
                                            <th className="px-6 py-3 text-left text-sm font-medium">Duration</th>
                                            <th className="px-6 py-3 text-left text-sm font-medium">Date</th>
                                            <th className="px-6 py-3 text-left text-sm font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-dark-200 dark:divide-dark-700">
                                        {executions.map((execution) => (
                                            <tr key={execution.id} className="hover:bg-dark-50 dark:hover:bg-dark-800">
                                                <td className="px-6 py-4">{execution.agentName}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-sm ${execution.status === 'success'
                                                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                                                            : 'bg-red-100 dark:bg-red-900/30 text-red-600'
                                                        }`}>
                                                        {execution.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm">{execution.duration}ms</td>
                                                <td className="px-6 py-4 text-sm">
                                                    {new Date(execution.createdAt).toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button className="text-brand-600 hover:text-brand-700 text-sm">
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
